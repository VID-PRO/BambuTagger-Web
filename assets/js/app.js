(function () {
  'use strict';

  const PRODUCTS = Array.isArray(window.BAMBUTAGGER_PRODUCTS) ? window.BAMBUTAGGER_PRODUCTS : [];
  const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
  const CATEGORIES = [
    { key: 'all', label: 'Alle' },
    { key: 'display', label: 'Displays & Bedienung' },
    { key: 'rfid', label: 'RFID & Spulen' },
    { key: 'infra', label: 'Bridges & Server' }
  ];
  const BOARD_LABELS = {
    wt32: 'WT32-SC01 Plus',
    pandatouch: 'Panda Touch',
    '8048s043': 'Sunton ESP32-8048S043',
    '8048s070': 'Sunton ESP32-8048S070'
  };
  const OUTPUT_LABELS = {
    brotherql: 'Brother QL',
    label: 'Label Printer'
  };

  const catalogState = { filter: 'all', query: '' };
  const lightboxState = { items: [], index: 0, opener: null };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const main = $('#main');
  const header = $('#siteHeader');
  const lightbox = $('#lightbox');

  const escapeHtml = (value) =>
    String(value == null ? '' : value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');

  const ICONS = {
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14m-5-5 5 5-5 5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    chevron: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 5 7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>',
    github: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .8a11.2 11.2 0 0 0-3.54 21.83c.56.1.77-.24.77-.54v-2.1c-3.12.68-3.78-1.33-3.78-1.33-.5-1.3-1.24-1.65-1.24-1.65-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.21 3.25.93.1-.72.39-1.21.7-1.49-2.49-.28-5.1-1.24-5.1-5.52 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.08 1.15a10.7 10.7 0 0 1 5.6 0c2.14-1.45 3.08-1.15 3.08-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.29-2.62 5.23-5.12 5.5.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.78.54A11.2 11.2 0 0 0 12 .8Z" fill="currentColor"/></svg>',
    pdf: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M5 20h14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    download: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    check: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 6.8" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    search: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    chip: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="7" width="10" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M10 3v4m4-4v4m-4 10v4m4-4v4M3 10h4m-4 4h4m10-4h4m-4 4h4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    book: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5v-16Zm0 14A2.5 2.5 0 0 1 7.5 17H19" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    external: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 5h5v5m0-5-8 8m8-8-9-1.5M19 14v4a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    code: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m8 7-5 5 5 5m8-10 5 5-5 5M13.5 4l-3 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    usb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v14m0 0-3-3m3 3 3-3M8 8l4-3 4 3M5 18h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    browser: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>'
  };

  const repoUrl = (product) => `https://github.com/VID-PRO/${product.repo}`;
  const releasesUrl = (product) => `${repoUrl(product)}/releases`;
  const pdfUrl = (product, file) => `https://github.com/VID-PRO/${product.repo}/raw/main/${encodeURIComponent(file)}`;

  function icon(name) {
    return ICONS[name] || '';
  }

  function productStats() {
    const pdfs = PRODUCTS.reduce((sum, p) => sum + p.pdfs.length, 0);
    const flashable = PRODUCTS.filter((p) => p.firmware.length > 0).length;
    const variants = PRODUCTS.reduce((sum, p) => sum + p.firmware.length, 0);
    return { pdfs, flashable, variants };
  }

  /* ---------------------------------------------------------------------
   * Routing
   * ------------------------------------------------------------------- */
  function parseRoute() {
    const raw = location.hash.replace(/^#\/?/, '');
    if (raw.startsWith('produkt/')) {
      return { name: 'product', slug: decodeURIComponent(raw.slice(8)) };
    }
    if (raw === 'produkte') return { name: 'home', section: 'produkte' };
    if (raw === 'flasher') return { name: 'home', section: 'flasher' };
    if (raw === 'impressum') return { name: 'legal', section: 'impressum' };
    if (raw === 'haftungsausschluss') return { name: 'legal', section: 'haftungsausschluss' };
    return { name: 'home' };
  }

  function setActiveNav(route) {
    let active = null;
    if (route.name === 'home') active = route.section === 'produkte' ? 'produkte' : route.section === 'flasher' ? 'flasher' : 'home';
    else if (route.name === 'product') active = 'produkte';
    $$('.main-nav [data-nav]').forEach((link) => {
      link.classList.toggle('is-active', link.dataset.nav === active);
    });
  }

  function handleRoute() {
    const route = parseRoute();
    closeMobileNav();
    setActiveNav(route);
    if (route.name === 'product') {
      renderProduct(route.slug);
    } else if (route.name === 'legal') {
      renderLegal(route.section);
    } else {
      renderHome(route.section);
    }
  }

  /* ---------------------------------------------------------------------
   * Home
   * ------------------------------------------------------------------- */
  function renderHome(scrollSection) {
    document.title = 'BambuTagger – Produkte & Browser-Flasher';
    const stats = productStats();
    main.innerHTML = `
      <div class="page-enter">
        <section class="home-hero" aria-labelledby="heroTitle">
          <div class="hero-copy">
            <span class="eyebrow">BambuTagger Ökosystem</span>
            <h1 class="hero-title" id="heroTitle">Smarte Werkzeuge für deinen <span class="accent">Druckalltag.</span></h1>
            <p class="hero-lead">Von der Regal-Anzeige über RFID-Tools bis zur MQTT-Bridge: Entdecke alle BambuTagger-Projekte, lies die Dokumentation als PDF, sieh dir echte Screenshots an – und flashe die passende Firmware direkt im Browser.</p>
            <div class="hero-actions">
              <a class="btn btn-primary btn-lg" href="#/produkte">Produkte entdecken ${icon('arrow')}</a>
              <a class="btn btn-secondary btn-lg" href="#/flasher">${icon('bolt')} Browser-Flasher</a>
            </div>
            <div class="hero-tags" aria-label="Eigenschaften">
              <span class="hero-tag">${icon('code')} Open Source</span>
              <span class="hero-tag">${icon('chip')} ESP32 / ESP32-S3</span>
              <span class="hero-tag">${icon('check')} Bambuddy-ready</span>
              <span class="hero-tag">${icon('bolt')} GitHub OTA</span>
            </div>
          </div>

          <div class="hero-stage" aria-hidden="true">
            <div class="stage-badge">
              <img src="assets/logo/bambutagger.png" alt="">
              <span><strong>BambuTagger</strong><small>Produkte &amp; Flasher</small></span>
            </div>
            <figure class="stage-card stage-a">
              <img src="assets/screenshots/console/overview.png" alt="">
            </figure>
            <figure class="stage-card stage-b">
              <img src="assets/screenshots/shelfbuddy/display-shelf.png" alt="">
            </figure>
            <figure class="stage-card stage-c">
              <img src="assets/screenshots/knomi/preview-states.png" alt="">
            </figure>
          </div>
        </section>

        <section class="proof-strip" aria-label="Zahlen & Fakten">
          <div class="proof-tile">
            <span class="proof-value">${PRODUCTS.length}</span>
            <span class="proof-label">Projekte</span>
            <span class="proof-sub">Vom Touchdisplay bis zur Server-Portierung</span>
          </div>
          <div class="proof-tile">
            <span class="proof-value">${stats.pdfs}</span>
            <span class="proof-label">PDF-Dokumente</span>
            <span class="proof-sub">Auf Deutsch &amp; Englisch, direkt auf GitHub</span>
          </div>
          <div class="proof-tile">
            <span class="proof-value">${stats.flashable}</span>
            <span class="proof-label">Browser-Flasher</span>
            <span class="proof-sub">Firmware per USB direkt im Browser schreiben</span>
          </div>
          <div class="proof-tile">
            <span class="proof-value">${stats.variants}</span>
            <span class="proof-label">Firmware-Varianten</span>
            <span class="proof-sub">Passend für Board, Display und Hardware</span>
          </div>
        </section>

        <section class="section" id="produkte" aria-labelledby="productsTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">Produkte</span>
              <h2 class="section-title" id="productsTitle">Alle BambuTagger-Projekte</h2>
              <p class="section-lead">Jedes Projekt mit eigener Produktseite, Screenshots, technischen Daten, PDF-Dokumentation und – wo verfügbar – einem Browser-Flasher für die passende Hardware.</p>
            </div>
          </div>

          <div class="catalog-toolbar">
            <div class="search-box">
              ${icon('search')}
              <input id="productSearch" type="search" placeholder="Produkte durchsuchen …" aria-label="Produkte durchsuchen" autocomplete="off">
            </div>
            <div class="filter-pills" id="filterPills" role="group" aria-label="Kategorien">
              ${CATEGORIES.map((cat) => {
                const count = cat.key === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat.key).length;
                return `<button class="filter-pill${catalogState.filter === cat.key ? ' is-active' : ''}" type="button" data-filter="${cat.key}">${cat.label} <span aria-hidden="true">· ${count}</span></button>`;
              }).join('')}
            </div>
          </div>

          <div class="product-grid" id="productGrid"></div>
        </section>

        <section class="section" id="flasher" aria-labelledby="flasherTitle">
          <div class="flasher-banner">
            <div class="flasher-copy">
              <span class="eyebrow">Browser-Flasher</span>
              <h2 id="flasherTitle">Firmware direkt im Browser flashen</h2>
              <p>Kein esptool, kein PlatformIO: Schließe dein Board per USB an und schreibe die Firmware mit Chrome oder Edge direkt aus dieser Seite. Die Firmware wird lokal von dieser Website geladen, der Flashvorgang läuft sicher über Web Serial.</p>
              <div class="hero-actions">
                <a class="btn btn-primary" href="#/produkte">Flashbare Produkte ansehen ${icon('arrow')}</a>
                <a class="btn btn-ghost" href="https://github.com/VID-PRO" target="_blank" rel="noopener">${icon('github')} Alle Repositories</a>
              </div>
              <span class="browser-note">${icon('browser')} Funktioniert in Google Chrome und Microsoft Edge · HTTPS oder localhost erforderlich</span>
            </div>
            <div class="flasher-steps">
              <div class="step-card">
                <span class="step-num">1</span>
                <h3>Produkt wählen</h3>
                <p>Öffne die Produktseite und wähle dort die Hardware-Variante passend zu deinem Board.</p>
              </div>
              <div class="step-card">
                <span class="step-num">2</span>
                <h3>USB verbinden</h3>
                <p>Schließe das Board per USB-C an den Computer an und öffne die Produktseite in Chrome oder Edge.</p>
              </div>
              <div class="step-card">
                <span class="step-num">3</span>
                <h3>Port wählen &amp; flashen</h3>
                <p>Klicke auf „Verbinden &amp; flashen“, wähle den seriellen Port und warte, bis das Gerät neu startet.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    initCatalog();
    window.scrollTo(0, 0);
    if (scrollSection) {
      window.setTimeout(() => {
        const target = document.getElementById(scrollSection);
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }

  function initCatalog() {
    const search = $('#productSearch');
    if (search) {
      search.value = catalogState.query;
      search.addEventListener('input', () => {
        catalogState.query = search.value;
        renderCatalog();
      });
    }
    const pills = $('#filterPills');
    if (pills) {
      pills.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-filter]');
        if (!btn) return;
        catalogState.filter = btn.dataset.filter;
        $$('.filter-pill', pills).forEach((pill) => {
          pill.classList.toggle('is-active', pill.dataset.filter === catalogState.filter);
        });
        renderCatalog();
      });
    }
    renderCatalog();
  }

  function matchesQuery(product, query) {
    if (!query) return true;
    const haystack = [
      product.name,
      product.fullName,
      product.tagline,
      product.short,
      product.description,
      product.categoryLabel,
      product.chips.join(' '),
      product.specs.map((row) => row.join(' ')).join(' ')
    ].join(' ').toLowerCase();
    return query.toLowerCase().split(/\s+/).filter(Boolean).every((part) => haystack.includes(part));
  }

  function renderCatalog() {
    const grid = $('#productGrid');
    if (!grid) return;
    const visible = PRODUCTS.filter((p) => {
      if (catalogState.filter !== 'all' && p.category !== catalogState.filter) return false;
      return matchesQuery(p, catalogState.query.trim());
    });
    if (!visible.length) {
      grid.innerHTML = `<div class="empty-state"><strong>Keine Produkte gefunden</strong>Probiere einen anderen Suchbegriff oder setze den Kategorie-Filter zurück.</div>`;
      return;
    }
    grid.innerHTML = visible.map(renderProductCard).join('');
  }

  function renderProductCard(product) {
    const firstPdf = product.pdfs[0];
    const flashBadge = product.firmware.length
      ? `<span class="badge badge-flash">${icon('bolt')} Web-Flash</span>`
      : `<span class="badge badge-neutral">Kein Release</span>`;
    return `
      <article class="product-card">
        <a class="card-media" href="#/produkt/${product.slug}" aria-label="${escapeHtml(product.name)} öffnen">
          <img loading="lazy" src="${escapeHtml(product.hero)}" alt="${escapeHtml(product.name)}: ${escapeHtml(product.tagline)}">
          <span class="media-badges">
            <span class="badge badge-neutral">${escapeHtml(product.categoryLabel)}</span>
            ${flashBadge}
          </span>
        </a>
        <div class="card-body">
          <div class="card-meta">
            <span>${escapeHtml(product.fullName)}</span>
            <span>${escapeHtml(product.version)}</span>
          </div>
          <h3 class="card-title"><a href="#/produkt/${product.slug}">${escapeHtml(product.name)}</a></h3>
          <p class="card-tagline">${escapeHtml(product.tagline)}</p>
          <p class="card-desc">${escapeHtml(product.short)}</p>
          <div class="chip-row">
            ${product.chips.slice(0, 4).map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}
          </div>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" href="#/produkt/${product.slug}">Details ${icon('arrow')}</a>
            <a class="icon-btn" href="${repoUrl(product)}" target="_blank" rel="noopener" title="GitHub-Repository" aria-label="GitHub-Repository von ${escapeHtml(product.fullName)}">${icon('github')}</a>
            <a class="icon-btn" href="${pdfUrl(product, firstPdf[1])}" target="_blank" rel="noopener" title="PDF-Dokumentation (${escapeHtml(firstPdf[0])})" aria-label="PDF-Dokumentation von ${escapeHtml(product.fullName)}">${icon('pdf')}</a>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------------------------------------------------------------------
   * Product detail
   * ------------------------------------------------------------------- */
  function renderProduct(slug) {
    const product = BY_SLUG.get(slug);
    if (!product) {
      renderNotFound();
      return;
    }
    document.title = `${product.name} – BambuTagger`;
    const pdfButtons = product.pdfs.map(([lang, file]) =>
      `<a class="btn btn-ghost" href="${pdfUrl(product, file)}" target="_blank" rel="noopener">${icon('pdf')} PDF ${escapeHtml(lang)}</a>`
    ).join('');

    main.innerHTML = `
      <div class="page-enter">
        <nav class="breadcrumb" aria-label="Brotkrumen">
          <a href="#/">Start</a>${icon('chevron')}
          <a href="#/produkte">Produkte</a>${icon('chevron')}
          <span aria-current="page">${escapeHtml(product.name)}</span>
        </nav>

        <section class="detail-hero" aria-labelledby="productTitle">
          <div class="detail-copy">
            <div class="detail-badges">
              <span class="badge badge-accent">${escapeHtml(product.categoryLabel)}</span>
              ${product.firmware.length ? `<span class="badge badge-flash">${icon('bolt')} Web-Flash</span>` : ''}
              <span class="badge badge-neutral">${escapeHtml(product.version)}</span>
              <span class="badge badge-neutral">${escapeHtml(product.license)}</span>
            </div>
            <h1 class="detail-title" id="productTitle">${escapeHtml(product.name)}</h1>
            <div class="detail-fullname">${escapeHtml(product.fullName)}</div>
            <p class="detail-lead">${escapeHtml(product.tagline)}</p>
            <p class="detail-desc">${escapeHtml(product.description)}</p>
            <div class="chip-row">
              ${product.chips.map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}
            </div>
            <div class="detail-actions">
              ${product.firmware.length ? `<button class="btn btn-primary" type="button" data-scroll-to="flash-panel">${icon('bolt')} Im Browser flashen</button>` : ''}
              <a class="btn btn-secondary" href="${repoUrl(product)}" target="_blank" rel="noopener">${icon('github')} GitHub-Repository</a>
              ${pdfButtons}
            </div>
          </div>

          <div class="detail-visual">
            <div class="screenshot-frame">
              <img src="${escapeHtml(product.hero)}" alt="${escapeHtml(product.name)} – ${escapeHtml(product.tagline)}">
            </div>
            <div class="frame-caption">
              <span><strong>${escapeHtml(product.fullName)}</strong> · Screenshot</span>
              <span>${escapeHtml(product.chips[0] || '')} · ${escapeHtml(product.version)}</span>
            </div>
          </div>
        </section>

        <section class="detail-sections">
          <div class="panel">
            <div class="panel-head">
              <div>
                <span class="eyebrow">Highlights</span>
                <h2 class="panel-title">Was das Projekt kann</h2>
              </div>
            </div>
            <ul class="highlights-list">
              ${product.highlights.map((item) => `<li><span class="check">${icon('check')}</span><span>${escapeHtml(item)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="panel">
            <div class="panel-head">
              <div>
                <span class="eyebrow">Technik</span>
                <h2 class="panel-title">Technische Daten</h2>
              </div>
            </div>
            <div class="spec-list">
              ${product.specs.map(([key, value]) => `<div class="spec-row"><span class="k">${escapeHtml(key)}</span><span class="v">${escapeHtml(value)}</span></div>`).join('')}
            </div>
          </div>
        </section>

        <section class="section" id="galerie" aria-labelledby="galleryTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">Einblicke</span>
              <h2 class="section-title" id="galleryTitle">Screenshots &amp; Hardware</h2>
              <p class="section-lead">${product.gallery.length} Aufnahmen aus Web-UI, Display und Hardware. Klicke ein Bild an, um es groß anzuzeigen.</p>
            </div>
          </div>
          <div class="gallery-grid" id="galleryGrid">
            ${product.gallery.map(([src, caption], index) => `
              <button class="gallery-item" type="button" data-gallery-index="${index}" aria-label="${escapeHtml(caption)} – Bild ${index + 1} von ${product.gallery.length}">
                <span class="thumb"><img loading="lazy" src="${escapeHtml(src)}" alt="${escapeHtml(caption)}"></span>
                <span class="gallery-caption">${escapeHtml(caption)}</span>
              </button>
            `).join('')}
          </div>
        </section>

        ${renderFlasherSection(product)}

        <section class="section" aria-labelledby="relatedTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">Weiter entdecken</span>
              <h2 class="section-title" id="relatedTitle">Weitere BambuTagger-Projekte</h2>
            </div>
          </div>
          <div class="related-grid">
            ${relatedProducts(product).map((item) => `
              <a class="related-card" href="#/produkt/${item.slug}">
                <img loading="lazy" src="${escapeHtml(item.hero)}" alt="">
                <span class="rc-copy">
                  <strong>${escapeHtml(item.name)}</strong>
                  <small>${escapeHtml(item.tagline)}</small>
                  <span>${escapeHtml(item.short)}</span>
                </span>
              </a>
            `).join('')}
          </div>
        </section>
      </div>
    `;

    initDetailEvents(product);
    window.scrollTo(0, 0);
  }

  function relatedProducts(product) {
    const same = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category);
    const rest = PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category);
    return [...same, ...rest].slice(0, 3);
  }

  function renderFlasherSection(product) {
    if (!product.firmware.length) {
      return `
        <section class="flash-card no-release" id="flash-panel" aria-labelledby="flashTitle">
          <div class="flash-header">
            <div>
              <span class="eyebrow">Browser-Flasher</span>
              <h2 class="flash-title" id="flashTitle">Noch kein Firmware-Release</h2>
              <p class="flash-text">${escapeHtml(product.flashNote)}</p>
            </div>
            <div class="flash-meta-pills">
              <span class="badge badge-neutral">${escapeHtml(product.version)}</span>
              <span class="badge badge-neutral">Quellcode</span>
            </div>
          </div>
          <div class="download-row">
            <a class="btn btn-secondary" href="${repoUrl(product)}#readme" target="_blank" rel="noopener">${icon('book')} README &amp; Simulator</a>
            <a class="btn btn-ghost" href="${releasesUrl(product)}" target="_blank" rel="noopener">${icon('external')} Releases auf GitHub</a>
          </div>
          <div class="flash-docs">
            ${product.pdfs.map(([lang, file]) => `
              <a class="doc-link" href="${pdfUrl(product, file)}" target="_blank" rel="noopener">
                <span class="doc-icon">${icon('pdf')}</span>
                <span><strong>${escapeHtml(product.fullName)}.pdf</strong><small>PDF-Dokumentation · ${escapeHtml(lang)}</small></span>
              </a>
            `).join('')}
          </div>
        </section>
      `;
    }

    const variants = product.firmware;
    const first = variants[0];
    const everyBoard = variants.every((v) => v.board);
    const everyOutput = variants.every((v) => v.output);
    let selectHtml = '';

    if (everyBoard && everyOutput) {
      const boards = [...new Set(variants.map((v) => v.board))];
      const outputs = [...new Set(variants.map((v) => v.output))];
      selectHtml = `
        <div class="select-grid">
          <div class="select-field">
            <label for="flashBoard">Board</label>
            <select id="flashBoard">
              ${boards.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(BOARD_LABELS[b] || b)}</option>`).join('')}
            </select>
          </div>
          <div class="select-field">
            <label for="flashOutput">Etikettendrucker</label>
            <select id="flashOutput">
              ${outputs.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(OUTPUT_LABELS[o] || o)}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    } else if (variants.length > 1) {
      selectHtml = `
        <div class="select-field">
          <label for="flashVariant">Hardware-Variante</label>
          <select id="flashVariant">
            ${variants.map((v) => `<option value="${escapeHtml(v.key)}">${escapeHtml(v.label)}</option>`).join('')}
          </select>
        </div>
      `;
    }

    const variantBlocks = variants.map((variant, index) => `
      <div class="variant-flash${index === 0 ? ' is-active' : ''}" data-flash-key="${escapeHtml(variant.key)}">
        <esp-web-install-button manifest="${escapeHtml(variant.manifest)}">
          <button slot="activate" class="btn btn-primary btn-lg" type="button">${icon('bolt')} Verbinden &amp; flashen</button>
          <span slot="unsupported" class="flash-fallback">Dein Browser unterstützt Web Serial nicht. Nutze Google Chrome oder Microsoft Edge auf einem Desktop-PC.</span>
          <span slot="not-allowed" class="flash-fallback">Der Browser-Flasher benötigt eine sichere Verbindung (HTTPS oder localhost). Öffne diese Seite über GitHub Pages oder lokal.</span>
        </esp-web-install-button>
      </div>
    `).join('');

    return `
      <section class="flash-card" id="flash-panel" aria-labelledby="flashTitle">
        <div class="flash-header">
          <div>
            <span class="eyebrow">Browser-Flasher</span>
            <h2 class="flash-title" id="flashTitle">Direkt im Browser flashen</h2>
            <p class="flash-text">Schließe das Board per USB an und schreibe die Firmware mit Chrome oder Edge direkt aus dieser Seite – ganz ohne esptool oder PlatformIO. Die Firmware wird lokal von dieser Website geladen.</p>
            <div class="flash-meta-pills">
              <span class="badge badge-accent">${icon('bolt')} Web Serial</span>
              <span class="badge badge-neutral">v${escapeHtml(first.version)}</span>
              <span class="badge badge-neutral">${variants.length} Variante${variants.length === 1 ? '' : 'n'}</span>
            </div>
          </div>
        </div>

        <div class="flash-body">
          <div class="flash-controls">
            ${selectHtml}
            <div class="flash-variant-info" id="flashVariantInfo"></div>
            <div class="download-row">
              <a class="btn btn-secondary btn-sm" id="flashDownload" href="${escapeHtml(first.file)}" download>${icon('download')} Firmware .bin herunterladen</a>
              <a class="btn btn-ghost btn-sm" href="${releasesUrl(product)}" target="_blank" rel="noopener">${icon('external')} Alle Releases</a>
            </div>
            <p class="flash-note"><strong>Hinweis:</strong> ${escapeHtml(product.flashNote)} Beim Flashen wird der bisherige Speicher des Geräts überschrieben.</p>
          </div>

          <div class="flash-action-box">
            ${variantBlocks}
            <p class="flash-note"><strong>So geht's:</strong> Board per USB verbinden, auf „Verbinden &amp; flashen“ klicken, im Browser den passenden seriellen Port auswählen und warten, bis der Vorgang abgeschlossen ist. Danach startet das Gerät automatisch neu.</p>
          </div>
        </div>

        <div class="flash-docs">
          ${product.pdfs.map(([lang, file]) => `
            <a class="doc-link" href="${pdfUrl(product, file)}" target="_blank" rel="noopener">
              <span class="doc-icon">${icon('pdf')}</span>
              <span><strong>${escapeHtml(file)}</strong><small>PDF-Dokumentation · ${escapeHtml(lang)}</small></span>
            </a>
          `).join('')}
        </div>
      </section>
    `;
  }

  function initDetailEvents(product) {
    const scrollBtn = $('[data-scroll-to]');
    if (scrollBtn) {
      scrollBtn.addEventListener('click', () => {
        const panel = document.getElementById(scrollBtn.dataset.scrollTo);
        if (panel) panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }

    const grid = $('#galleryGrid');
    if (grid) {
      grid.addEventListener('click', (event) => {
        const item = event.target.closest('[data-gallery-index]');
        if (!item) return;
        openLightbox(product.gallery, Number(item.dataset.galleryIndex), item);
      });
    }

    if (product.firmware.length) {
      initFlashSelector(product);
    }
  }

  function initFlashSelector(product) {
    const variants = product.firmware;
    const boardSelect = document.getElementById('flashBoard');
    const outputSelect = document.getElementById('flashOutput');
    const variantSelect = document.getElementById('flashVariant');
    const info = document.getElementById('flashVariantInfo');
    const download = document.getElementById('flashDownload');

    function activeVariant() {
      if (boardSelect && outputSelect) {
        return variants.find((v) => v.board === boardSelect.value && v.output === outputSelect.value) || variants[0];
      }
      if (variantSelect) {
        return variants.find((v) => v.key === variantSelect.value) || variants[0];
      }
      return variants[0];
    }

    function update() {
      const variant = activeVariant();
      $$('.variant-flash').forEach((block) => {
        block.classList.toggle('is-active', block.dataset.flashKey === variant.key);
      });
      if (info) {
        info.innerHTML = `
          <span class="chip">${escapeHtml(variant.label)}</span>
          <span class="chip">${escapeHtml(variant.chip)}</span>
          <span>Firmware <strong>v${escapeHtml(variant.version)}</strong></span>
        `;
      }
      if (download) {
        download.href = variant.file;
        download.setAttribute('download', variant.file.split('/').pop());
      }
    }

    [boardSelect, outputSelect, variantSelect].forEach((select) => {
      if (select) select.addEventListener('change', update);
    });
    update();
  }

  function renderNotFound() {
    document.title = 'Produkt nicht gefunden – BambuTagger';
    main.innerHTML = `
      <div class="page-enter" style="padding:70px 0">
        <div class="empty-state">
          <strong>Produkt nicht gefunden</strong>
          Dieses BambuTagger-Projekt gibt es nicht oder der Link ist veraltet.
          <div class="hero-actions" style="justify-content:center;margin-top:18px">
            <a class="btn btn-primary" href="#/produkte">Alle Produkte ansehen</a>
          </div>
        </div>
      </div>
    `;
    window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------------
   * Legal pages
   * ------------------------------------------------------------------- */
  function renderLegal(section) {
    const isDisclaimer = section === 'haftungsausschluss';
    document.title = `${isDisclaimer ? 'Haftungsausschluss' : 'Impressum'} – BambuTagger`;
    main.innerHTML = `
      <div class="page-enter legal-page">
        <nav class="breadcrumb" aria-label="Brotkrumen">
          <a href="#/">Start</a>${icon('chevron')}
          <span aria-current="page">${isDisclaimer ? 'Haftungsausschluss' : 'Impressum'}</span>
        </nav>

        <header class="legal-hero">
          <span class="eyebrow">Rechtliches</span>
          <h1 class="detail-title">Impressum &amp; Haftungsausschluss</h1>
          <p class="detail-desc">Anbieterkennzeichnung und rechtliche Hinweise für das unabhängige Community-Projekt BambuTagger.</p>
        </header>

        <div class="legal-grid">
          <section class="panel legal-card" id="impressum" aria-labelledby="impressumTitle">
            <div class="panel-head">
              <div>
                <span class="eyebrow">Angaben gemäß § 5 DDG</span>
                <h2 class="panel-title" id="impressumTitle">Impressum</h2>
              </div>
            </div>
            <div class="legal-address">
              <strong>BambuTagger</strong>
              Björn Blöhdorn<br>
              Noordiek 11<br>
              24248 Mönkeberg<br>
              Deutschland
            </div>
            <div class="legal-contact">
              <span>E-Mail: <a href="mailto:info@banbutagger.de">info@banbutagger.de</a></span>
              <span>Telefon: <a href="tel:+4943116072888">(0431) 16072888</a></span>
            </div>
            <p class="legal-responsible">Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Björn Blöhdorn, Noordiek 11, 24248 Mönkeberg.</p>
          </section>

          <section class="panel legal-card" id="haftungsausschluss" aria-labelledby="disclaimerTitle">
            <div class="panel-head">
              <div>
                <span class="eyebrow">Rechtliche Hinweise</span>
                <h2 class="panel-title" id="disclaimerTitle">Haftungsausschluss</h2>
              </div>
            </div>
            <div class="legal-prose">
              <div>
                <h3>Haftung für Inhalte</h3>
                <p>Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird jedoch keine Gewähr übernommen. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen werden wir diese Inhalte unverzüglich entfernen.</p>
              </div>
              <div>
                <h3>Haftung für Links</h3>
                <p>Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren dabei nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links unverzüglich entfernen.</p>
              </div>
              <div>
                <h3>Urheberrecht</h3>
                <p>Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte unverzüglich entfernen.</p>
              </div>
              <div>
                <h3>Software, Firmware und Anleitungen</h3>
                <p>Die auf dieser Website vorgestellten Projekte, Software- und Firmware-Versionen, Flash-Dateien und Anleitungen werden ohne Gewähr für Funktion, Stabilität oder Eignung für einen bestimmten Zweck bereitgestellt. Die Nutzung erfolgt auf eigene Gefahr. Insbesondere für Schäden an Geräten, Druckern, Hardware, Speichermedien, Daten oder daraus resultierende Folge- und Vermögensschäden wird – soweit gesetzlich zulässig – keine Haftung übernommen. Vor dem Flashen oder Installieren sollte stets geprüft werden, ob die Firmware zur vorhandenen Hardware passt.</p>
              </div>
              <div>
                <h3>Unabhängigkeit und Marken Dritter</h3>
                <p>BambuTagger ist ein unabhängiges Community-Projekt und steht in keiner Verbindung zu Bambu Lab, Bambuddy oder den Herstellern genannter Hardware. Genannte Marken, Produktnamen, Logos und Screenshots Dritter sind Eigentum der jeweiligen Rechteinhaber und werden ausschließlich zur Beschreibung und Zuordnung der Projekte verwendet.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    `;

    window.scrollTo(0, 0);
    if (isDisclaimer) {
      window.setTimeout(() => {
        const target = document.getElementById('haftungsausschluss');
        if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 40);
    }
  }

  /* ---------------------------------------------------------------------
   * Lightbox
   * ------------------------------------------------------------------- */
  function openLightbox(items, index, opener) {
    lightboxState.items = items || [];
    lightboxState.index = Math.max(0, Math.min(index || 0, lightboxState.items.length - 1));
    lightboxState.opener = opener || document.activeElement;
    updateLightbox();
    lightbox.hidden = false;
    document.body.classList.add('lightbox-open');
    $('#lightboxClose').focus();
  }

  function closeLightbox() {
    lightbox.hidden = true;
    document.body.classList.remove('lightbox-open');
    if (lightboxState.opener && typeof lightboxState.opener.focus === 'function') {
      lightboxState.opener.focus();
    }
  }

  function stepLightbox(delta) {
    const count = lightboxState.items.length;
    if (!count) return;
    lightboxState.index = (lightboxState.index + delta + count) % count;
    updateLightbox();
  }

  function updateLightbox() {
    const items = lightboxState.items;
    if (!items.length) return;
    const [src, caption] = items[lightboxState.index];
    const image = $('#lightboxImage');
    image.src = src;
    image.alt = caption || '';
    $('#lightboxCaption').textContent = caption || '';
    $('#lightboxCount').textContent = `${lightboxState.index + 1} / ${items.length}`;
    const showNav = items.length > 1;
    $('#lightboxPrev').hidden = !showNav;
    $('#lightboxNext').hidden = !showNav;
  }

  function initLightbox() {
    $('#lightboxClose').addEventListener('click', closeLightbox);
    $('#lightboxPrev').addEventListener('click', () => stepLightbox(-1));
    $('#lightboxNext').addEventListener('click', () => stepLightbox(1));
    lightbox.addEventListener('click', (event) => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', (event) => {
      if (lightbox.hidden) return;
      if (event.key === 'Escape') closeLightbox();
      else if (event.key === 'ArrowLeft') stepLightbox(-1);
      else if (event.key === 'ArrowRight') stepLightbox(1);
    });
  }

  /* ---------------------------------------------------------------------
   * Navigation / Chrome
   * ------------------------------------------------------------------- */
  function closeMobileNav() {
    const nav = $('#mainNav');
    const toggle = $('#menuToggle');
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Menü öffnen');
  }

  function initChrome() {
    const toggle = $('#menuToggle');
    const nav = $('#mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = !nav.classList.contains('is-open');
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? 'Menü schließen' : 'Menü öffnen');
      });
      nav.addEventListener('click', (event) => {
        if (event.target.closest('a')) closeMobileNav();
      });
      document.addEventListener('click', (event) => {
        if (!nav.classList.contains('is-open')) return;
        if (nav.contains(event.target) || toggle.contains(event.target)) return;
        closeMobileNav();
      });
    }
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    initChrome();
    initLightbox();
    window.addEventListener('hashchange', handleRoute);
    if (!location.hash) {
      history.replaceState(null, '', '#/');
    }
    handleRoute();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
