(function () {
  'use strict';

  const PRODUCTS = Array.isArray(window.BAMBUTAGGER_PRODUCTS) ? window.BAMBUTAGGER_PRODUCTS : [];
  const EN_PRODUCTS = window.BAMBUTAGGER_EN_PRODUCTS || {};
  const I18N = window.BAMBUTAGGER_I18N || { de: {}, en: {} };
  const BY_SLUG = new Map(PRODUCTS.map((p) => [p.slug, p]));
  const CATEGORY_KEYS = ['all', 'display', 'rfid', 'infra'];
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

  let lang = loadLanguage();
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

  function loadLanguage() {
    try {
      const saved = window.localStorage.getItem('bt_lang');
      if (saved === 'de' || saved === 'en') return saved;
    } catch (error) {
      /* localStorage can be blocked in private contexts */
    }
    return 'de';
  }

  function saveLanguage(value) {
    try {
      window.localStorage.setItem('bt_lang', value);
    } catch (error) {
      /* ignore */
    }
  }

  function lookup(path) {
    const read = (dict) => path.split('.').reduce((obj, key) => (obj == null ? undefined : obj[key]), dict);
    let value = read(I18N[lang]);
    if (value === undefined) value = read(I18N.de);
    return value;
  }

  function t(path, vars) {
    const value = lookup(path);
    if (typeof value !== 'string') return value == null ? path : value;
    if (!vars) return value;
    return value.replace(/\{(\w+)\}/g, (_, key) => (vars[key] == null ? `{${key}}` : vars[key]));
  }

  function categoryLabel(key) {
    return t(`categories.${key}`);
  }

  function productText(product, field) {
    if (lang === 'en') {
      const translation = EN_PRODUCTS[product.slug];
      if (translation && translation[field] !== undefined) return translation[field];
    }
    return product[field];
  }

  function normalizeImagePath(src) {
    return String(src || '').split('?')[0];
  }

  function productGallery(product) {
    const translation = lang === 'en' ? EN_PRODUCTS[product.slug] : null;
    const heroPath = normalizeImagePath(product.hero);
    return product.gallery
      .map(([src, caption], index) => ({
        src,
        caption: translation && translation.gallery && translation.gallery[index] ? translation.gallery[index] : caption
      }))
      .filter((item) => normalizeImagePath(item.src) !== heroPath);
  }

  function pdfLanguageLabel(code) {
    if (code === 'Deutsch') return t('common.german');
    if (code === 'English') return t('common.english');
    return code;
  }

  function pdfForLanguage(product) {
    const wanted = lang === 'en' ? 'English' : 'Deutsch';
    return product.pdfs.find(([code]) => code === wanted) || product.pdfs[0];
  }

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
    browser: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.7"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
    model: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12 4 7.5M12 12v9" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>'
  };

  const repoUrl = (product) => `https://github.com/VID-PRO/${product.repo}`;
  const releasesUrl = (product) => `${repoUrl(product)}/releases`;
  const pdfUrl = (product, file) => `https://github.com/VID-PRO/${product.repo}/raw/main/${encodeURIComponent(file)}`;
  const modelUrl = (product, file) => `https://github.com/VID-PRO/${product.repo}/raw/main/3DPrints/${encodeURIComponent(file)}`;

  function icon(name) {
    return ICONS[name] || '';
  }

  function productStats() {
    const variants = PRODUCTS.reduce((sum, p) => sum + p.firmware.length, 0);
    return { variants };
  }

  /* ---------------------------------------------------------------------
   * Static language bindings
   * ------------------------------------------------------------------- */
  function applyStaticTranslations() {
    document.documentElement.lang = lang;
    const meta = $('#metaDescription');
    if (meta) meta.setAttribute('content', t('metaDescription'));
    $$('[data-i18n]').forEach((el) => {
      const value = t(el.dataset.i18n);
      if (typeof value === 'string') el.textContent = value;
    });
    const toggle = $('#menuToggle');
    if (toggle) {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-label', expanded ? t('nav.menuClose') : t('nav.menuOpen'));
    }
    const langSwitch = $('#langSwitch');
    if (langSwitch) {
      langSwitch.setAttribute('aria-label', t('nav.language'));
      $$('[data-lang]', langSwitch).forEach((btn) => {
        const active = btn.dataset.lang === lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
  }

  function changeLanguage(nextLang) {
    if (nextLang !== 'de' && nextLang !== 'en') return;
    if (nextLang === lang) return;
    const scrollY = window.scrollY;
    lang = nextLang;
    saveLanguage(lang);
    applyStaticTranslations();
    handleRoute();
    window.setTimeout(() => window.scrollTo(0, scrollY), 80);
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
    document.title = t('home.pageTitle');
    const stats = productStats();
    const proof = t('home.proof');
    const proofValues = [PRODUCTS.length, stats.variants];
    const tags = t('home.tags');
    const steps = t('home.steps');

    main.innerHTML = `
      <div class="page-enter">
        <section class="home-hero" aria-labelledby="heroTitle">
          <div class="hero-copy">
            <span class="eyebrow">${escapeHtml(t('home.heroEyebrow'))}</span>
            <h1 class="hero-title" id="heroTitle">${t('home.heroTitle')}</h1>
            <p class="hero-lead">${escapeHtml(t('home.heroLead'))}</p>
            <div class="hero-actions">
              <a class="btn btn-primary btn-lg" href="#/produkte">${escapeHtml(t('home.exploreProducts'))} ${icon('arrow')}</a>
              <a class="btn btn-secondary btn-lg" href="#/flasher">${icon('bolt')} ${escapeHtml(t('home.browserFlasher'))}</a>
            </div>
            <div class="hero-tags" aria-label="Features">
              <span class="hero-tag">${icon('code')} ${escapeHtml(tags[0])}</span>
              <span class="hero-tag">${icon('chip')} ${escapeHtml(tags[1])}</span>
              <span class="hero-tag">${icon('check')} ${escapeHtml(tags[2])}</span>
              <span class="hero-tag">${icon('bolt')} ${escapeHtml(tags[3])}</span>
            </div>
          </div>

          <div class="hero-stage" aria-hidden="true">
            <div class="stage-badge">
              <img src="assets/logo/bambutagger.png" alt="">
              <span><strong>BambuTagger</strong><small>${escapeHtml(t('home.stageBadge'))}</small></span>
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

        <section class="proof-strip" aria-label="Facts">
          ${proof.map((item, index) => `
            <div class="proof-tile">
              <span class="proof-value">${proofValues[index]}</span>
              <span class="proof-label">${escapeHtml(item.label)}</span>
              <span class="proof-sub">${escapeHtml(item.sub)}</span>
            </div>
          `).join('')}
        </section>

        <section class="section" id="produkte" aria-labelledby="productsTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">${escapeHtml(t('home.productsEyebrow'))}</span>
              <h2 class="section-title" id="productsTitle">${escapeHtml(t('home.productsTitle'))}</h2>
              <p class="section-lead">${escapeHtml(t('home.productsLead'))}</p>
            </div>
          </div>

          <div class="catalog-toolbar">
            <div class="search-box">
              ${icon('search')}
              <input id="productSearch" type="search" placeholder="${escapeHtml(t('home.searchPlaceholder'))}" aria-label="${escapeHtml(t('home.searchAria'))}" autocomplete="off">
            </div>
            <div class="filter-pills" id="filterPills" role="group" aria-label="${escapeHtml(t('home.filterAria'))}">
              ${CATEGORY_KEYS.map((key) => {
                const count = key === 'all' ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === key).length;
                return `<button class="filter-pill${catalogState.filter === key ? ' is-active' : ''}" type="button" data-filter="${key}">${escapeHtml(categoryLabel(key))} <span aria-hidden="true">· ${count}</span></button>`;
              }).join('')}
            </div>
          </div>

          <div class="product-grid" id="productGrid"></div>
        </section>

        <section class="section" id="flasher" aria-labelledby="flasherTitle">
          <div class="flasher-banner">
            <div class="flasher-copy">
              <span class="eyebrow">${escapeHtml(t('home.flasherEyebrow'))}</span>
              <h2 id="flasherTitle">${escapeHtml(t('home.flasherTitle'))}</h2>
              <p>${escapeHtml(t('home.flasherText'))}</p>
              <div class="hero-actions">
                <a class="btn btn-primary" href="#/produkte">${escapeHtml(t('home.flasherProducts'))} ${icon('arrow')}</a>
                <a class="btn btn-ghost" href="https://github.com/VID-PRO" target="_blank" rel="noopener">${icon('github')} ${escapeHtml(t('home.allRepos'))}</a>
              </div>
              <span class="browser-note">${icon('browser')} ${escapeHtml(t('home.browserNote'))}</span>
            </div>
            <div class="flasher-steps">
              ${steps.map((step, index) => `
                <div class="step-card">
                  <span class="step-num">${index + 1}</span>
                  <h3>${escapeHtml(step.title)}</h3>
                  <p>${escapeHtml(step.text)}</p>
                </div>
              `).join('')}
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
    const chips = productText(product, 'chips') || [];
    const specs = productText(product, 'specs') || [];
    const haystack = [
      product.name,
      product.fullName,
      productText(product, 'tagline'),
      productText(product, 'short'),
      productText(product, 'description'),
      categoryLabel(product.category),
      chips.join(' '),
      specs.map((row) => row.join(' ')).join(' ')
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
      grid.innerHTML = `<div class="empty-state"><strong>${escapeHtml(t('home.emptyTitle'))}</strong>${escapeHtml(t('home.emptyText'))}</div>`;
      return;
    }
    grid.innerHTML = visible.map(renderProductCard).join('');
  }

  function renderProductCard(product) {
    const firstPdf = pdfForLanguage(product);
    const gallery = productGallery(product);
    const chips = productText(product, 'chips') || [];
    const flashBadge = product.firmware.length
      ? `<span class="badge badge-flash">${icon('bolt')} ${escapeHtml(t('common.webFlash'))}</span>`
      : `<span class="badge badge-neutral">${escapeHtml(t('common.noRelease'))}</span>`;
    return `
      <article class="product-card">
        <a class="card-media" href="#/produkt/${product.slug}" aria-label="${escapeHtml(product.name)} ${escapeHtml(t('common.open'))}">
          <img loading="lazy" class="${product.heroFit === 'contain' ? 'is-contain' : ''}" src="${escapeHtml(product.hero)}" alt="${escapeHtml(product.name)}: ${escapeHtml(productText(product, 'tagline'))}">
          <span class="media-badges">
            <span class="badge badge-neutral">${escapeHtml(categoryLabel(product.category))}</span>
            ${flashBadge}
          </span>
        </a>
        <div class="card-body">
          <div class="card-meta">
            <span>${escapeHtml(product.fullName)}</span>
            <span>${escapeHtml(product.version)}</span>
          </div>
          <h3 class="card-title"><a href="#/produkt/${product.slug}">${escapeHtml(product.name)}</a></h3>
          <p class="card-tagline">${escapeHtml(productText(product, 'tagline'))}</p>
          <p class="card-desc">${escapeHtml(productText(product, 'short'))}</p>
          <div class="chip-row">
            ${chips.slice(0, 4).map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}
          </div>
          <div class="card-actions">
            <a class="btn btn-primary btn-sm" href="#/produkt/${product.slug}">${escapeHtml(t('common.details'))} ${icon('arrow')}</a>
            <a class="icon-btn" href="${repoUrl(product)}" target="_blank" rel="noopener" title="${escapeHtml(t('common.githubTitle'))}" aria-label="${escapeHtml(t('common.githubRepo'))} ${escapeHtml(product.fullName)}">${icon('github')}</a>
            <a class="icon-btn" href="${pdfUrl(product, firstPdf[1])}" target="_blank" rel="noopener" title="${escapeHtml(t('common.pdfTitle'))} (${escapeHtml(pdfLanguageLabel(firstPdf[0]))})" aria-label="${escapeHtml(t('common.pdfDocumentation'))} ${escapeHtml(product.fullName)}">${icon('pdf')}</a>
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
    const gallery = productGallery(product);
    const chips = productText(product, 'chips') || [];
    const highlights = productText(product, 'highlights') || [];
    const specs = productText(product, 'specs') || [];
    const pdfButtons = product.pdfs.map(([code, file]) =>
      `<a class="btn btn-ghost btn-sm" href="${pdfUrl(product, file)}" target="_blank" rel="noopener">${icon('pdf')} PDF ${escapeHtml(pdfLanguageLabel(code))}</a>`
    ).join('');
    const models = Array.isArray(product.models) ? product.models : [];
    const modelButtons = models.map((model) =>
      `<a class="btn btn-ghost btn-sm" href="${modelUrl(product, model.file)}" target="_blank" rel="noopener" download title="${escapeHtml(model.file)}">${icon('model')} 3MF ${escapeHtml(model.label)}</a>`
    ).join('');
    const galleryAriaLabel = escapeHtml(gallery[0] ? gallery[0].caption : product.name);

    main.innerHTML = `
      <div class="page-enter">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t('product.breadcrumbHome'))}</a>${icon('chevron')}
          <a href="#/produkte">${escapeHtml(t('product.breadcrumbProducts'))}</a>${icon('chevron')}
          <span aria-current="page">${escapeHtml(product.name)}</span>
        </nav>

        <section class="detail-hero" aria-labelledby="productTitle">
          <div class="detail-copy">
            <div class="detail-badges">
              <span class="badge badge-accent">${escapeHtml(categoryLabel(product.category))}</span>
              ${product.firmware.length ? `<span class="badge badge-flash">${icon('bolt')} ${escapeHtml(t('common.webFlash'))}</span>` : ''}
              <span class="badge badge-neutral">${escapeHtml(product.version)}</span>
              <span class="badge badge-neutral">${escapeHtml(product.license)}</span>
            </div>
            <h1 class="detail-title" id="productTitle">${escapeHtml(product.name)}</h1>
            <div class="detail-fullname">${escapeHtml(product.fullName)}</div>
            <p class="detail-lead">${escapeHtml(productText(product, 'tagline'))}</p>
            <p class="detail-desc">${escapeHtml(productText(product, 'description'))}</p>
            <div class="chip-row">
              ${chips.map((chip) => `<span class="chip">${escapeHtml(chip)}</span>`).join('')}
            </div>
            <div class="detail-actions">
              ${product.firmware.length ? `<button class="btn btn-primary" type="button" data-scroll-to="flash-panel">${icon('bolt')} ${escapeHtml(t('common.browserFlash'))}</button>` : ''}
              <a class="btn btn-secondary" href="${repoUrl(product)}" target="_blank" rel="noopener">${icon('github')} ${escapeHtml(t('common.githubRepo'))}</a>
            </div>
            <div class="detail-pdf-row">
              ${pdfButtons}
            </div>
            ${models.length ? `<div class="detail-model-row" aria-label="${escapeHtml(t('common.modelDownloads'))}">${modelButtons}</div>` : ''}
          </div>

          <div class="detail-visual">
            <div class="screenshot-frame">
              <img class="${product.heroFit === 'contain' ? 'is-contain' : ''}" src="${escapeHtml(product.hero)}" alt="${escapeHtml(product.name)} – ${escapeHtml(productText(product, 'tagline'))}">
            </div>
            <div class="frame-caption">
              <span><strong>${escapeHtml(product.fullName)}</strong> · ${escapeHtml(t('common.screenshot'))}</span>
              <span>${escapeHtml(chips[0] || '')} · ${escapeHtml(product.version)}</span>
            </div>
          </div>
        </section>

        <section class="detail-sections">
          <div class="panel">
            <div class="panel-head">
              <div>
                <span class="eyebrow">${escapeHtml(t('product.highlightsEyebrow'))}</span>
                <h2 class="panel-title">${escapeHtml(t('product.highlightsTitle'))}</h2>
              </div>
            </div>
            <ul class="highlights-list">
              ${highlights.map((item) => `<li><span class="check">${icon('check')}</span><span>${escapeHtml(item)}</span></li>`).join('')}
            </ul>
          </div>
          <div class="panel">
            <div class="panel-head">
              <div>
                <span class="eyebrow">${escapeHtml(t('product.techEyebrow'))}</span>
                <h2 class="panel-title">${escapeHtml(t('product.techTitle'))}</h2>
              </div>
            </div>
            <div class="spec-list">
              ${specs.map(([key, value]) => `<div class="spec-row"><span class="k">${escapeHtml(key)}</span><span class="v">${escapeHtml(value)}</span></div>`).join('')}
            </div>
          </div>
        </section>

        <section class="section" id="galerie" aria-labelledby="galleryTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">${escapeHtml(t('product.galleryEyebrow'))}</span>
              <h2 class="section-title" id="galleryTitle">${escapeHtml(t('product.galleryTitle'))}</h2>
              <p class="section-lead">${escapeHtml(t('product.galleryLead', { count: gallery.length }))}</p>
            </div>
          </div>
          <div class="gallery-grid" id="galleryGrid">
            ${gallery.map((item, index) => `
              <button class="gallery-item" type="button" data-gallery-index="${index}" aria-label="${escapeHtml(t('product.galleryAria', { caption: item.caption, index: index + 1, count: gallery.length }))}">
                <span class="thumb"><img loading="lazy" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}"></span>
                <span class="gallery-caption">${escapeHtml(item.caption)}</span>
              </button>
            `).join('')}
          </div>
        </section>

        ${renderFlasherSection(product)}

        <section class="section" aria-labelledby="relatedTitle">
          <div class="section-head">
            <div>
              <span class="eyebrow">${escapeHtml(t('product.relatedEyebrow'))}</span>
              <h2 class="section-title" id="relatedTitle">${escapeHtml(t('product.relatedTitle'))}</h2>
            </div>
          </div>
          <div class="related-grid">
            ${relatedProducts(product).map((item) => `
              <a class="related-card" href="#/produkt/${item.slug}">
                <img loading="lazy" class="${item.heroFit === 'contain' ? 'is-contain' : ''}" src="${escapeHtml(item.hero)}" alt="">
                <span class="rc-copy">
                  <strong>${escapeHtml(item.name)}</strong>
                  <small>${escapeHtml(productText(item, 'tagline'))}</small>
                  <span>${escapeHtml(productText(item, 'short'))}</span>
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
    const flashNote = productText(product, 'flashNote');
    const variantsLabel = (count) => `${count} ${count === 1 ? t('common.variantOne') : t('common.variantMany')}`;
    if (!product.firmware.length) {
      return `
        <section class="flash-card no-release" id="flash-panel" aria-labelledby="flashTitle">
          <div class="flash-header">
            <div>
              <span class="eyebrow">${escapeHtml(t('flasher.eyebrow'))}</span>
              <h2 class="flash-title" id="flashTitle">${escapeHtml(t('common.noFirmwareTitle'))}</h2>
              <p class="flash-text">${escapeHtml(flashNote)}</p>
            </div>
            <div class="flash-meta-pills">
              <span class="badge badge-neutral">${escapeHtml(product.version)}</span>
              <span class="badge badge-neutral">${escapeHtml(t('common.code'))}</span>
            </div>
          </div>
          <div class="download-row">
            <a class="btn btn-secondary" href="${repoUrl(product)}#readme" target="_blank" rel="noopener">${icon('book')} ${escapeHtml(t('common.readmeSimulator'))}</a>
            <a class="btn btn-ghost" href="${releasesUrl(product)}" target="_blank" rel="noopener">${icon('external')} ${escapeHtml(t('common.releasesOnGithub'))}</a>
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
            <label for="flashBoard">${escapeHtml(t('flasher.boardLabel'))}</label>
            <select id="flashBoard">
              ${boards.map((b) => `<option value="${escapeHtml(b)}">${escapeHtml(BOARD_LABELS[b] || b)}</option>`).join('')}
            </select>
          </div>
          <div class="select-field">
            <label for="flashOutput">${escapeHtml(t('flasher.outputLabel'))}</label>
            <select id="flashOutput">
              ${outputs.map((o) => `<option value="${escapeHtml(o)}">${escapeHtml(OUTPUT_LABELS[o] || o)}</option>`).join('')}
            </select>
          </div>
        </div>
      `;
    } else if (variants.length > 1) {
      selectHtml = `
        <div class="select-field">
          <label for="flashVariant">${escapeHtml(t('flasher.variantLabel'))}</label>
          <select id="flashVariant">
            ${variants.map((v) => `<option value="${escapeHtml(v.key)}">${escapeHtml(v.label)}</option>`).join('')}
          </select>
        </div>
      `;
    }

    const variantBlocks = variants.map((variant, index) => `
      <div class="variant-flash${index === 0 ? ' is-active' : ''}" data-flash-key="${escapeHtml(variant.key)}">
        <esp-web-install-button manifest="${escapeHtml(variant.manifest)}?v=2">
          <button slot="activate" class="btn btn-primary btn-lg" type="button">${icon('bolt')} ${escapeHtml(t('flasher.connectFlash', { product: product.name }))}</button>
          <span slot="unsupported" class="flash-fallback">${escapeHtml(t('flasher.unsupported'))}</span>
          <span slot="not-allowed" class="flash-fallback">${escapeHtml(t('flasher.notAllowed'))}</span>
        </esp-web-install-button>
      </div>
    `).join('');

    return `
      <section class="flash-card" id="flash-panel" aria-labelledby="flashTitle">
        <div class="flash-header">
          <div>
            <span class="eyebrow">${escapeHtml(t('flasher.eyebrow'))}</span>
            <h2 class="flash-title" id="flashTitle">${escapeHtml(t('flasher.title'))}</h2>
            <p class="flash-text">${escapeHtml(t('flasher.text'))}</p>
            <div class="flash-meta-pills">
              <span class="badge badge-accent">${icon('bolt')} ${escapeHtml(t('common.webSerial'))}</span>
              <span class="badge badge-neutral">v${escapeHtml(first.version)}</span>
              <span class="badge badge-neutral">${escapeHtml(variantsLabel(variants.length))}</span>
            </div>
          </div>
        </div>

        <div class="flash-body">
          <div class="flash-controls">
            ${selectHtml}
            <div class="flash-variant-info" id="flashVariantInfo"></div>
            <div class="download-row">
              <a class="btn btn-secondary btn-sm" id="flashDownload" href="${escapeHtml(first.file)}" download>${icon('download')} ${escapeHtml(t('common.firmwareDownload'))}</a>
              <a class="btn btn-ghost btn-sm" href="${releasesUrl(product)}" target="_blank" rel="noopener">${icon('external')} ${escapeHtml(t('common.allReleases'))}</a>
            </div>
            <p class="flash-note"><strong>${escapeHtml(t('flasher.notePrefix'))}</strong> ${escapeHtml(flashNote)} ${escapeHtml(t('flasher.noteSuffix'))}</p>
          </div>

          <div class="flash-action-box">
            ${variantBlocks}
            <p class="flash-note"><strong>${escapeHtml(t('flasher.howPrefix'))}</strong> ${escapeHtml(t('flasher.howText'))}</p>
          </div>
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

    const gallery = productGallery(product);
    const grid = $('#galleryGrid');
    if (grid) {
      grid.addEventListener('click', (event) => {
        const item = event.target.closest('[data-gallery-index]');
        if (!item) return;
        openLightbox(gallery, Number(item.dataset.galleryIndex), item);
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
          <span>${escapeHtml(t('common.firmwareVersion'))} <strong>v${escapeHtml(variant.version)}</strong></span>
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
    document.title = t('product.notFoundTitle');
    main.innerHTML = `
      <div class="page-enter" style="padding:70px 0">
        <div class="empty-state">
          <strong>${escapeHtml(t('product.notFoundHeading'))}</strong>
          ${escapeHtml(t('product.notFoundText'))}
          <div class="hero-actions" style="justify-content:center;margin-top:18px">
            <a class="btn btn-primary" href="#/produkte">${escapeHtml(t('product.notFoundButton'))}</a>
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
    const breadcrumbTitle = isDisclaimer ? t('footer.disclaimer') : t('footer.imprint');
    const sections = t('legal.sections') || [];
    const translationNote = t('legal.translationNote');
    document.title = `${breadcrumbTitle} – BambuTagger`;
    main.innerHTML = `
      <div class="page-enter legal-page">
        <nav class="breadcrumb" aria-label="Breadcrumb">
          <a href="#/">${escapeHtml(t('product.breadcrumbHome'))}</a>${icon('chevron')}
          <span aria-current="page">${escapeHtml(breadcrumbTitle)}</span>
        </nav>

        <header class="legal-hero">
          <span class="eyebrow">${escapeHtml(t('legal.eyebrow'))}</span>
          <h1 class="detail-title">${escapeHtml(t('legal.title'))}</h1>
          <p class="detail-desc">${escapeHtml(t('legal.lead'))}</p>
        </header>

        <div class="legal-grid">
          <section class="panel legal-card" id="impressum" aria-labelledby="impressumTitle">
            <div class="panel-head">
              <div>
                <span class="eyebrow">${escapeHtml(t('legal.imprintEyebrow'))}</span>
                <h2 class="panel-title" id="impressumTitle">${escapeHtml(t('legal.imprintTitle'))}</h2>
              </div>
            </div>
            <div class="legal-address">
              <strong>BambuTagger</strong>
              Björn Blöhdorn<br>
              Noordiek 11<br>
              24248 Mönkeberg<br>
              ${escapeHtml(t('legal.country'))}
            </div>
            <div class="legal-contact">
              <span>${escapeHtml(t('legal.email'))}: <a href="mailto:info@bambutagger.de">info@bambutagger.de</a></span>
              <span>${escapeHtml(t('legal.phone'))}: <a href="tel:+4943116072888">(0431) 16072888</a></span>
            </div>
            <p class="legal-responsible">${escapeHtml(t('legal.responsible'))}</p>
            ${translationNote ? `<p class="legal-responsible">${escapeHtml(translationNote)}</p>` : ''}
          </section>

          <section class="panel legal-card" id="haftungsausschluss" aria-labelledby="disclaimerTitle">
            <div class="panel-head">
              <div>
                <span class="eyebrow">${escapeHtml(t('legal.disclaimerEyebrow'))}</span>
                <h2 class="panel-title" id="disclaimerTitle">${escapeHtml(t('legal.disclaimerTitle'))}</h2>
              </div>
            </div>
            <div class="legal-prose">
              ${sections.map((item) => `
                <div>
                  <h3>${escapeHtml(item.title)}</h3>
                  <p>${escapeHtml(item.text)}</p>
                </div>
              `).join('')}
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
    const item = items[lightboxState.index];
    const image = $('#lightboxImage');
    image.src = item.src;
    image.alt = item.caption || '';
    $('#lightboxCaption').textContent = item.caption || '';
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
    toggle.setAttribute('aria-label', t('nav.menuOpen'));
  }

  function initChrome() {
    const toggle = $('#menuToggle');
    const nav = $('#mainNav');
    if (toggle && nav) {
      toggle.addEventListener('click', () => {
        const open = !nav.classList.contains('is-open');
        nav.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', open ? t('nav.menuClose') : t('nav.menuOpen'));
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
    const langSwitch = $('#langSwitch');
    if (langSwitch) {
      langSwitch.addEventListener('click', (event) => {
        const btn = event.target.closest('[data-lang]');
        if (!btn) return;
        changeLanguage(btn.dataset.lang);
      });
    }
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function init() {
    applyStaticTranslations();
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
