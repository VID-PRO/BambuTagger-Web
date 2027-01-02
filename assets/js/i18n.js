/* Translations for the BambuTagger website (German / English). */
window.BAMBUTAGGER_I18N = {
  de: {
    metaDescription: 'BambuTagger Produkte: Displays, RFID-Tools, Bridges und Firmware für Bambu Lab & Bambuddy – mit Dokumentation, GitHub-Repository und Browser-Flasher.',
    brandSub: 'Das smarte BambuLab Ökosystem',
    loading: 'Produkte werden geladen …',
    nav: {
      home: 'Start',
      products: 'Produkte',
      flasher: 'Browser-Flasher',
      menuOpen: 'Menü öffnen',
      menuClose: 'Menü schließen',
      language: 'Sprache wechseln'
    },
    categories: {
      all: 'Alle',
      display: 'Displays & Bedienung',
      rfid: 'RFID & Spulen',
      infra: 'Bridges & Server'
    },
    common: {
      webFlash: 'Web-Flash',
      noRelease: 'Kein Release',
      details: 'Details',
      open: 'öffnen',
      githubRepo: 'GitHub-Repository',
      githubTitle: 'GitHub-Repository',
      pdfDocumentation: 'PDF-Dokumentation',
      pdfTitle: 'PDF-Dokumentation',
      screenshot: 'Screenshot',
      german: 'Deutsch',
      english: 'English',
      browserFlash: 'Im Browser flashen',
      code: 'Quellcode',
      webSerial: 'Web Serial',
      variantOne: 'Variante',
      variantMany: 'Varianten',
      noFirmwareTitle: 'Noch kein Firmware-Release',
      readmeSimulator: 'README & Simulator',
      releasesOnGithub: 'Releases auf GitHub',
      firmwareDownload: 'Firmware .bin herunterladen',
      allReleases: 'Alle Releases',
      firmwareVersion: 'Firmware',
      pdfDocLanguage: 'PDF-Dokumentation · {lang}',
      pdfDocShort: 'PDF-Dokumentation',
      modelDownloads: '3D-Druckdateien'
    },
    home: {
      pageTitle: 'BambuTagger – Produkte & Browser-Flasher',
      heroEyebrow: 'BambuTagger Ökosystem',
      heroTitle: 'Smarte Werkzeuge für deinen <span class="accent">Druckalltag.</span>',
      heroLead: 'Von der Regal-Anzeige über RFID-Tools bis zur MQTT-Bridge: Entdecke alle BambuTagger-Projekte, lies die Dokumentation als PDF, sieh dir echte Screenshots an – und flashe die passende Firmware direkt im Browser.',
      exploreProducts: 'Produkte entdecken',
      browserFlasher: 'Browser-Flasher',
      tags: ['Open Source', 'ESP32 / ESP32-S3', 'Bambuddy-ready', 'GitHub OTA'],
      stageBadge: 'Produkte & Flasher',
      proof: [
        { label: 'Projekte', sub: 'Von Displays über RFID bis zu Bridges' },
        { label: 'Firmware-Varianten', sub: 'Passend für Board, Display und Hardware' }
      ],
      productsEyebrow: 'Produkte',
      productsTitle: 'Alle BambuTagger-Projekte',
      productsLead: 'Jedes Projekt mit eigener Produktseite, Screenshots, technischen Daten, PDF-Dokumentation und – wo verfügbar – einem Browser-Flasher für die passende Hardware.',
      searchPlaceholder: 'Produkte durchsuchen …',
      searchAria: 'Produkte durchsuchen',
      filterAria: 'Kategorien',
      emptyTitle: 'Keine Produkte gefunden',
      emptyText: 'Probiere einen anderen Suchbegriff oder setze den Kategorie-Filter zurück.',
      flasherEyebrow: 'Browser-Flasher',
      flasherTitle: 'Firmware direkt im Browser flashen',
      flasherText: 'Kein esptool, kein PlatformIO: Schließe dein Board per USB an und schreibe die Firmware mit Chrome oder Edge direkt aus dieser Seite. Die Firmware wird lokal von dieser Website geladen, der Flashvorgang läuft sicher über Web Serial.',
      flasherProducts: 'Flashbare Produkte ansehen',
      allRepos: 'Alle Repositories',
      browserNote: 'Funktioniert in Google Chrome und Microsoft Edge · HTTPS oder localhost erforderlich',
      steps: [
        { title: 'Produkt wählen', text: 'Öffne die Produktseite und wähle dort die Hardware-Variante passend zu deinem Board.' },
        { title: 'USB verbinden', text: 'Schließe das Board per USB-C an den Computer an und öffne die Produktseite in Chrome oder Edge.' },
        { title: 'Port wählen & flashen', text: 'Klicke auf „Verbinden & flashen“, wähle den seriellen Port und warte, bis das Gerät neu startet.' }
      ]
    },
    product: {
      breadcrumbHome: 'Start',
      breadcrumbProducts: 'Produkte',
      highlightsEyebrow: 'Highlights',
      highlightsTitle: 'Was das Projekt kann',
      techEyebrow: 'Technik',
      techTitle: 'Technische Daten',
      galleryEyebrow: 'Einblicke',
      galleryTitle: 'Screenshots & Hardware',
      galleryLead: '{count} Aufnahmen aus Web-UI, Display und Hardware. Klicke ein Bild an, um es groß anzuzeigen.',
      galleryAria: '{caption} – Bild {index} von {count}',
      relatedEyebrow: 'Weiter entdecken',
      relatedTitle: 'Weitere BambuTagger-Projekte',
      notFoundTitle: 'Produkt nicht gefunden – BambuTagger',
      notFoundHeading: 'Produkt nicht gefunden',
      notFoundText: 'Dieses BambuTagger-Projekt gibt es nicht oder der Link ist veraltet.',
      notFoundButton: 'Alle Produkte ansehen'
    },
    flasher: {
      eyebrow: 'Browser-Flasher',
      title: 'Direkt im Browser flashen',
      text: 'Schließe das Board per USB an und schreibe die Firmware mit Chrome oder Edge direkt aus dieser Seite – ganz ohne esptool oder PlatformIO. Die Firmware wird lokal von dieser Website geladen.',
      boardLabel: 'Board',
      outputLabel: 'Etikettendrucker',
      variantLabel: 'Hardware-Variante',
      connectFlash: '{product} flashen',
      unsupported: 'Dein Browser unterstützt Web Serial nicht. Nutze Google Chrome oder Microsoft Edge auf einem Desktop-PC.',
      notAllowed: 'Der Browser-Flasher benötigt eine sichere Verbindung (HTTPS oder localhost). Öffne diese Seite über GitHub Pages oder lokal.',
      notePrefix: 'Hinweis:',
      noteSuffix: 'Beim Flashen wird der bisherige Speicher des Geräts überschrieben.',
      howPrefix: 'So geht\'s:',
      howText: 'Board per USB verbinden, auf „Verbinden & flashen“ klicken, im Browser den passenden seriellen Port auswählen und warten, bis der Vorgang abgeschlossen ist. Danach startet das Gerät automatisch neu.'
    },
    legal: {
      eyebrow: 'Rechtliches',
      title: 'Impressum & Haftungsausschluss',
      lead: 'Anbieterkennzeichnung und rechtliche Hinweise für das unabhängige Community-Projekt BambuTagger.',
      imprintEyebrow: 'Angaben gemäß § 5 DDG',
      imprintTitle: 'Impressum',
      country: 'Deutschland',
      email: 'E-Mail',
      phone: 'Telefon',
      responsible: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV: Björn Blöhdorn, Noordiek 11, 24248 Mönkeberg.',
      disclaimerEyebrow: 'Rechtliche Hinweise',
      disclaimerTitle: 'Haftungsausschluss',
      translationNote: '',
      sections: [
        {
          title: 'Haftung für Inhalte',
          text: 'Die Inhalte dieser Website wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte wird jedoch keine Gewähr übernommen. Als Diensteanbieter sind wir für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Wir sind jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen oder nach Umständen zu forschen, die auf eine rechtswidrige Tätigkeit hinweisen. Verpflichtungen zur Entfernung oder Sperrung der Nutzung von Informationen nach den allgemeinen Gesetzen bleiben hiervon unberührt. Eine diesbezügliche Haftung ist erst ab dem Zeitpunkt der Kenntnis einer konkreten Rechtsverletzung möglich. Bei Bekanntwerden entsprechender Rechtsverletzungen werden wir diese Inhalte unverzüglich entfernen.'
        },
        {
          title: 'Haftung für Links',
          text: 'Diese Website enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich. Die verlinkten Seiten wurden zum Zeitpunkt der Verlinkung auf mögliche Rechtsverstöße überprüft; rechtswidrige Inhalte waren dabei nicht erkennbar. Eine permanente inhaltliche Kontrolle der verlinkten Seiten ist ohne konkrete Anhaltspunkte einer Rechtsverletzung nicht zumutbar. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Links unverzüglich entfernen.'
        },
        {
          title: 'Urheberrecht',
          text: 'Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechts bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers. Downloads und Kopien dieser Seite sind nur für den privaten, nicht kommerziellen Gebrauch gestattet. Soweit die Inhalte auf dieser Seite nicht vom Betreiber erstellt wurden, werden die Urheberrechte Dritter beachtet. Insbesondere werden Inhalte Dritter als solche gekennzeichnet. Sollten Sie trotzdem auf eine Urheberrechtsverletzung aufmerksam werden, bitten wir um einen entsprechenden Hinweis. Bei Bekanntwerden von Rechtsverletzungen werden wir derartige Inhalte unverzüglich entfernen.'
        },
        {
          title: 'Software, Firmware und Anleitungen',
          text: 'Die auf dieser Website vorgestellten Projekte, Software- und Firmware-Versionen, Flash-Dateien und Anleitungen werden ohne Gewähr für Funktion, Stabilität oder Eignung für einen bestimmten Zweck bereitgestellt. Die Nutzung erfolgt auf eigene Gefahr. Insbesondere für Schäden an Geräten, Druckern, Hardware, Speichermedien, Daten oder daraus resultierende Folge- und Vermögensschäden wird – soweit gesetzlich zulässig – keine Haftung übernommen. Vor dem Flashen oder Installieren sollte stets geprüft werden, ob die Firmware zur vorhandenen Hardware passt.'
        },
        {
          title: 'Unabhängigkeit und Marken Dritter',
          text: 'BambuTagger ist ein unabhängiges Community-Projekt und steht in keiner Verbindung zu Bambu Lab, Bambuddy oder den Herstellern genannter Hardware. Genannte Marken, Produktnamen, Logos und Screenshots Dritter sind Eigentum der jeweiligen Rechteinhaber und werden ausschließlich zur Beschreibung und Zuordnung der Projekte verwendet.'
        }
      ]
    },
    footer: {
      tagline: 'Open-Source-Werkzeuge rund um Bambu Lab & Bambuddy.',
      imprint: 'Impressum',
      disclaimer: 'Haftungsausschluss',
      note: 'Unabhängiges Community-Projekt – nicht mit Bambu Lab, Bambuddy oder den genannten Hardware-Herstellern verbunden. Firmware und Dokumentationen stehen unter den Lizenzen der jeweiligen Projekte.'
    }
  },

  en: {
    metaDescription: 'BambuTagger products: displays, RFID tools, bridges and firmware for Bambu Lab & Bambuddy – with documentation, GitHub repositories and a browser flasher.',
    brandSub: 'The smart BambuLab ecosystem',
    loading: 'Loading products …',
    nav: {
      home: 'Home',
      products: 'Products',
      flasher: 'Browser-Flasher',
      menuOpen: 'Open menu',
      menuClose: 'Close menu',
      language: 'Switch language'
    },
    categories: {
      all: 'All',
      display: 'Displays & Control',
      rfid: 'RFID & Spools',
      infra: 'Bridges & Server'
    },
    common: {
      webFlash: 'Web flash',
      noRelease: 'No release',
      details: 'Details',
      open: 'open',
      githubRepo: 'GitHub repository',
      githubTitle: 'GitHub repository',
      pdfDocumentation: 'PDF documentation',
      pdfTitle: 'PDF documentation',
      screenshot: 'Screenshot',
      german: 'German',
      english: 'English',
      browserFlash: 'Flash in browser',
      code: 'Source code',
      webSerial: 'Web Serial',
      variantOne: 'variant',
      variantMany: 'variants',
      noFirmwareTitle: 'No firmware release yet',
      readmeSimulator: 'README & simulator',
      releasesOnGithub: 'Releases on GitHub',
      firmwareDownload: 'Download firmware .bin',
      allReleases: 'All releases',
      firmwareVersion: 'Firmware',
      pdfDocLanguage: 'PDF documentation · {lang}',
      pdfDocShort: 'PDF documentation',
      modelDownloads: '3D print files'
    },
    home: {
      pageTitle: 'BambuTagger – Products & Browser Flasher',
      heroEyebrow: 'BambuTagger ecosystem',
      heroTitle: 'Smart tools for your <span class="accent">3D printing workflow.</span>',
      heroLead: 'From shelf displays and RFID tools to MQTT bridges: explore all BambuTagger projects, read the documentation as PDF, browse real screenshots – and flash the matching firmware right in your browser.',
      exploreProducts: 'Explore products',
      browserFlasher: 'Browser flasher',
      tags: ['Open Source', 'ESP32 / ESP32-S3', 'Bambuddy-ready', 'GitHub OTA'],
      stageBadge: 'Products & Flasher',
      proof: [
        { label: 'Projects', sub: 'From displays and RFID to bridges' },
        { label: 'Firmware variants', sub: 'Matching board, display and hardware' }
      ],
      productsEyebrow: 'Products',
      productsTitle: 'All BambuTagger projects',
      productsLead: 'Every project with its own product page, screenshots, technical specs, PDF documentation and – where available – a browser flasher for the matching hardware.',
      searchPlaceholder: 'Search products …',
      searchAria: 'Search products',
      filterAria: 'Categories',
      emptyTitle: 'No products found',
      emptyText: 'Try another search term or reset the category filter.',
      flasherEyebrow: 'Browser flasher',
      flasherTitle: 'Flash firmware directly in your browser',
      flasherText: 'No esptool, no PlatformIO: connect your board via USB and write the firmware with Chrome or Edge directly from this page. The firmware is loaded locally from this website and flashing runs securely over Web Serial.',
      flasherProducts: 'View flashable products',
      allRepos: 'All repositories',
      browserNote: 'Works in Google Chrome and Microsoft Edge · HTTPS or localhost required',
      steps: [
        { title: 'Choose a product', text: 'Open the product page and select the hardware variant that matches your board.' },
        { title: 'Connect USB', text: 'Connect the board to your computer via USB-C and open the product page in Chrome or Edge.' },
        { title: 'Select port & flash', text: 'Click “Connect & flash”, choose the serial port and wait until the device restarts.' }
      ]
    },
    product: {
      breadcrumbHome: 'Home',
      breadcrumbProducts: 'Products',
      highlightsEyebrow: 'Highlights',
      highlightsTitle: 'What this project can do',
      techEyebrow: 'Tech specs',
      techTitle: 'Technical data',
      galleryEyebrow: 'Insights',
      galleryTitle: 'Screenshots & hardware',
      galleryLead: '{count} images from the web UI, display and hardware. Click an image to view it full size.',
      galleryAria: '{caption} – image {index} of {count}',
      relatedEyebrow: 'Explore more',
      relatedTitle: 'More BambuTagger projects',
      notFoundTitle: 'Product not found – BambuTagger',
      notFoundHeading: 'Product not found',
      notFoundText: 'This BambuTagger project does not exist or the link is outdated.',
      notFoundButton: 'View all products'
    },
    flasher: {
      eyebrow: 'Browser flasher',
      title: 'Flash directly in your browser',
      text: 'Connect the board via USB and write the firmware with Chrome or Edge directly from this page – no esptool or PlatformIO required. The firmware is loaded locally from this website.',
      boardLabel: 'Board',
      outputLabel: 'Label printer',
      variantLabel: 'Hardware variant',
      connectFlash: 'Flash {product}',
      unsupported: 'Your browser does not support Web Serial. Use Google Chrome or Microsoft Edge on a desktop computer.',
      notAllowed: 'The browser flasher requires a secure connection (HTTPS or localhost). Open this page via GitHub Pages or locally.',
      notePrefix: 'Note:',
      noteSuffix: 'Flashing overwrites the device\'s existing memory.',
      howPrefix: 'How it works:',
      howText: 'Connect the board via USB, click “Connect & flash”, choose the matching serial port in your browser and wait until the process finishes. The device will restart automatically afterwards.'
    },
    legal: {
      eyebrow: 'Legal',
      title: 'Imprint & Disclaimer',
      lead: 'Provider identification and legal information for the independent community project BambuTagger.',
      imprintEyebrow: 'Information pursuant to § 5 DDG',
      imprintTitle: 'Imprint',
      country: 'Germany',
      email: 'Email',
      phone: 'Phone',
      responsible: 'Responsible for content pursuant to § 18 (2) MStV: Björn Blöhdorn, Noordiek 11, 24248 Mönkeberg.',
      disclaimerEyebrow: 'Legal information',
      disclaimerTitle: 'Disclaimer',
      translationNote: 'This English translation is provided for convenience only. The German version is legally binding.',
      sections: [
        {
          title: 'Liability for content',
          text: 'The contents of this website have been created with the greatest possible care. However, no guarantee is given for the accuracy, completeness or timeliness of the content. As a service provider, we are responsible for our own content on these pages in accordance with general law. However, we are not obliged to monitor transmitted or stored third-party information or to investigate circumstances that indicate unlawful activity. Obligations to remove or block the use of information in accordance with general law remain unaffected. Liability in this respect is only possible from the point in time at which we become aware of a specific infringement. Upon notification of corresponding infringements, we will remove this content immediately.'
        },
        {
          title: 'Liability for links',
          text: 'This website contains links to external third-party websites over whose content we have no influence. Therefore, we cannot accept any liability for this third-party content. The respective provider or operator of the linked pages is always responsible for their content. The linked pages were checked for possible legal violations at the time of linking; no unlawful content was identifiable at that time. Permanent monitoring of the linked pages is not reasonable without concrete evidence of an infringement. Upon notification of infringements, we will remove such links immediately.'
        },
        {
          title: 'Copyright',
          text: 'The content and works created by the site operators on these pages are subject to German copyright law. Reproduction, editing, distribution and any kind of exploitation outside the limits of copyright law require the written consent of the respective author or creator. Downloads and copies of this website are only permitted for private, non-commercial use. Insofar as the content on this site was not created by the operator, the copyrights of third parties are respected. In particular, third-party content is marked as such. Should you nevertheless become aware of a copyright infringement, please send us a corresponding notice. Upon notification of infringements, we will remove such content immediately.'
        },
        {
          title: 'Software, firmware and guides',
          text: 'The projects, software and firmware versions, flash files and guides presented on this website are provided without any guarantee of functionality, stability or suitability for a particular purpose. Use is at your own risk. To the extent permitted by law, no liability is accepted for damage to devices, printers, hardware, storage media, data or resulting consequential and financial losses. Before flashing or installing, always verify that the firmware matches your hardware.'
        },
        {
          title: 'Independence and third-party trademarks',
          text: 'BambuTagger is an independent community project and is not affiliated with Bambu Lab, Bambuddy or the manufacturers of the hardware mentioned. Third-party brands, product names, logos and screenshots are the property of their respective owners and are used solely to describe and identify the projects.'
        }
      ]
    },
    footer: {
      tagline: 'Open-source tools for Bambu Lab & Bambuddy.',
      imprint: 'Imprint',
      disclaimer: 'Disclaimer',
      note: 'Independent community project – not affiliated with Bambu Lab, Bambuddy or the hardware manufacturers mentioned. Firmware and documentation are subject to the licences of their respective projects.'
    }
  }
};

/* English product copy, keyed by product slug. */
window.BAMBUTAGGER_EN_PRODUCTS = {
  'traybuddy': {
    tagline: 'Multi-spool NFC tag reader for Bambu Lab printers',
    short: 'Four RC522 readers, live AMS sync over MQTT and a local readout on the 240×240 TFT.',
    description: 'TrayBuddy connects four NFC readers to your Bambu Lab printer and keeps the AMS slots in sync in real time. Spool tags are read locally, matched with the printer via MQTT and displayed both on the small TFT and in the embedded web interface.',
    highlights: [
      '4× RC522 on a shared SPI bus with automatic detection of Bambu Lab, SpoolEase, TigerTag, OpenTag3D and OpenSpool',
      'Live AMS sync over MQTT including BMCU support and ams_filament_setting commands',
      '240×240 TFT with boot splash, AMS tray view, OTA progress and BME280 climate readings',
      '4× WS2812 LEDs whose colours are taken from the AMS trays',
      'Embedded React web interface with demo mode, Wi-Fi setup and GitHub OTA'
    ],
    specs: [
      ['Microcontroller', 'ESP32 Dev Module'],
      ['RFID', '4× RC522 (SPI, 13.56 MHz)'],
      ['Display', '1.3″ 240×240 ST7789VW'],
      ['Sensor', 'BME280 (temperature & humidity)'],
      ['Lighting', '4× WS2812'],
      ['Connectivity', '2.4 GHz Wi-Fi, MQTT/TLS, captive portal'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32', '4× RFID', 'TFT', 'MQTT', 'Web UI'],
    gallery: [
      'Web UI · Overview with NFC slots, AMS trays and climate',
      'Web UI · Printer & MQTT configuration',
      'Web UI · Network & device name',
      'Web UI · Firmware, OTA & factory reset',
      '240×240 TFT · compact view',
      '240×240 TFT · slot grid',
      '240×240 TFT · AMS trays',
      '240×240 TFT · OTA progress',
      'Hardware · TFT module',
      'Hardware · assembly'
    ],
    flashNote: 'Connect the ESP32 board via USB-C and put it into bootloader mode if needed. The firmware is written as a factory image at address 0x0.'
  },
  'viewbuddy': {
    tagline: 'Multi-printer touch dashboard for Bambu Lab',
    short: 'Up to four printers on a single 800×480 touch display – with live MQTT, previews and camera.',
    description: 'ViewBuddy turns a Sunton ESP32-8048S043 into a standalone dashboard for up to four Bambu Lab printers. It shows progress, temperatures, remaining time, preview thumbnails and camera stills directly on the device and in the embedded web interface.',
    highlights: [
      'Up to 4 printers on one screen – grid overview and full-screen detail view',
      'Direct MQTT connection on the local network: nozzle temperature, bed, chamber, progress, layer, remaining time and speed',
      'Print preview via FTPS and camera stills alternating every 5 seconds',
      'Modern React/Vite web interface with demo mode and remote connection',
      'GitHub OTA directly from the web interface or touchscreen'
    ],
    specs: [
      ['Board', 'Sunton ESP32-8048S043 (ESP32-S3)'],
      ['Display', '4.3″ 800×480 RGB, GT911 touch'],
      ['Printers', 'Bambu Lab, up to 4 devices'],
      ['Connection', 'MQTT/TLS on the local network, FTPS'],
      ['Storage', 'NVS for persistent configuration'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', '800×480', 'MQTT', 'Camera', 'Touch'],
    gallery: [
      'Web UI · Overview with printer cards, progress and temperatures',
      'Web UI · Printer configuration',
      'Web UI · Network',
      'Web UI · Guide',
      'Web UI · Firmware & OTA',
      'Display · Status view',
      'Display · Printer settings',
      'Display · Detailed status',
      'Display · Wi-Fi settings',
      'Hardware · Sunton ESP32-8048S043'
    ],
    flashNote: 'This firmware is built for the Sunton ESP32-8048S043 with its 800×480 display and GT911 touch controller.'
  },
  'drybuddy': {
    tagline: 'Filament dryer controller for M5Stack Basic',
    short: 'Turns an M5Stack Basic into a dryer controller with heater, fan, climate sensor, web UI and MQTT.',
    description: 'DryBuddy turns an M5Stack Basic into a local controller for DIY filament dryers and drying boxes. It reads temperature and humidity on the Grove port, switches the heater and fan, shows the status on the 2.0″ display and provides a web UI with MQTT/Home Assistant integration and GitHub OTA.',
    highlights: [
      'Eight freely configurable drying presets with editable name, target temperature and duration',
      'Climate sensor on the Grove port: BME280, SHT31/35, SHT40/41/45, SHT21/Si7021, AHT20/AHT21',
      '2.0″ display with drying status, progress, remaining time, Wi-Fi icon, error messages and screensaver',
      'BambuTagger-style web UI with live control, presets, MQTT and GitHub OTA including progress on the display',
      'Optional MQTT broker with Home Assistant Discovery for sensors, heater, fan and status'
    ],
    specs: [
      ['Controller', 'M5Stack Basic / Core (ESP32-D0WDQ6, 4 MB flash)'],
      ['Display', '2.0″ 320×240 TFT (ILI9342C)'],
      ['Sensor', 'I²C on Grove port A (BME280, SHT3x, SHT4x, SHT21/Si7021, AHT20/21)'],
      ['Outputs', 'Heater GPIO26, fan GPIO16 (relay/SSR/MOSFET)'],
      ['Safety', 'Over-temperature cutoff at 75 °C, sensor timeout, latched error, fan cooldown'],
      ['Connectivity', '2.4 GHz Wi-Fi, MQTT, Home Assistant Discovery, ArduinoOTA, GitHub OTA'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'M5Stack', 'Dryer', 'MQTT', 'Web UI'],
    gallery: [
      'Web UI · Overview with status, temperature/humidity, heater/fan and drying progress',
      'Web UI · Profiles with eight editable drying presets',
      '2.0″ display · drying status with profile, progress, remaining time and Wi-Fi icon'
    ],
    flashNote: 'This firmware is built for the M5Stack Basic / Core (ESP32) and is written as a factory image at address 0x0. Not suitable for M5Stack Core2 or CoreS3.'
  },
  'linkbuddy': {
    tagline: 'MQTT, camera and FTPS bridge for Bambu Lab',
    short: 'Lifts the 3-connection limit and shares MQTT, camera and FTPS with up to ten clients.',
    description: 'The LinkBuddy establishes a single MQTT/TLS connection to the printer and makes it available to local clients on ports 1883 and 8883. It also proxies camera streams and FTPS and advertises itself as a Bambu printer via SSDP and mDNS.',
    highlights: [
      'MQTT multiplexer for up to 10 local clients on port 1883 (plain) and 8883 (TLS)',
      'TLS termination with a generated Bambu-style certificate chain',
      'Camera broadcast and FTPS proxy on port 990',
      'SSDP and mDNS discovery as a Bambu printer, including Bambu Studio compatibility',
      'Onboard WS2812 status LED and embedded React web interface with OTA'
    ],
    specs: [
      ['Board', 'Seeed Studio XIAO ESP32-S3 (8 MB flash, 8 MB PSRAM)'],
      ['Connectivity', '2.4 GHz Wi-Fi + BambuTagger-LinkBuddy fallback AP'],
      ['Ports', '1883 MQTT, 8883 MQTT/TLS, 990 FTPS, Web UI'],
      ['Clients', 'Up to 10 local MQTT clients'],
      ['Status LED', 'WS2812 on GPIO48'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'MQTT', 'TLS', 'Camera', 'FTPS'],
    gallery: [
      'Web UI · Overview with clients, ports and status',
      'Web UI · Printer configuration',
      'Web UI · Network',
      'Web UI · Guide including certificate trust',
      'Web UI · Firmware & OTA',
      'Mockup · 3D-printed enclosure'
    ],
    flashNote: 'This firmware is built for the Seeed Studio XIAO ESP32-S3. Other ESP32-S3 boards need matching flash/PSRAM and a WS2812 on GPIO48.'
  },
  'facebuddy': {
    tagline: 'Modern firmware for the BIGTREETECH Panda Knomi',
    short: 'Round 240×240 display with six themes, 16 animated reactions and custom GIFs.',
    description: 'BambuTagger-FaceBuddy replaces the BIGTREETECH Panda Knomi firmware with a modern interface configured entirely in the browser. Six colour themes, animated vector reactions and custom GIFs make every print state visible.',
    highlights: [
      '6 vector themes, custom accent colour, clock, temperatures, job name, brightness and 180° rotation',
      '16 reaction slots for every print state – built-in animations or custom GIFs',
      'Print preview and live camera image alternating inside the progress ring',
      'Local MQTT/TLS connection to the printer, including HMS error messages and AMS data',
      'Live preview in the browser, demo mode, Wi-Fi scan and GitHub OTA'
    ],
    specs: [
      ['Hardware', 'BIGTREETECH Panda Knomi (ESP32-WROVER)'],
      ['Display', 'Round 240×240 display'],
      ['Memory', '16 MB flash, 8 MB PSRAM'],
      ['Connectivity', '2.4 GHz Wi-Fi, MQTT/TLS, captive portal'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'Round display', 'MQTT', 'GIFs', 'Web UI'],
    gallery: [
      'Web UI · Overview with live preview of the round display',
      'Web UI · Preview states',
      'Web UI · Design & colour themes',
      'Web UI · Reaction slots',
      'Web UI · Reaction studio for custom GIFs',
      'Web UI · Printer & MQTT',
      'Web UI · Network',
      'Web UI · Firmware & OTA',
      'Display · Printing',
      'Display · Paused',
      'Display · Heating nozzle',
      'Display · Idle',
      'Display · Finished',
      'Display · Error',
      'Display · Setup (hotspot)',
      'Display · Firmware update',
    ],
    flashNote: 'For the initial installation, put the Panda Knomi into download mode (hold BOOT while connecting USB-C). An OTA image for the ESP8266 MiniTV is also available in the GitHub release.'
  },
  'labelbuddy': {
    tagline: 'Brother QL-600 and Bluetooth label printer bridge',
    short: 'An M5Stack Atom Lite or ESP32-S3 SuperMini turns network label printers into a QL-600-compatible BambuTagger printer.',
    description: 'LabelBuddy runs on an M5Stack Atom Lite or ESP32-S3 SuperMini and emulates a Brother QL-600 on the network. BambuTagger and Bambuddy send their labels via TCP 9100 to the device, which forwards them to a Clabel CT221B via Bluetooth LE (both boards) or a Bixolon SPP-R200II via Bluetooth Classic (Atom Lite only).',
    highlights: [
      'Brother QL-600 emulation on TCP port 9100 with raster parser and 32-byte status block',
      'Clabel CT221B (BLE/TSPL) on Atom Lite and ESP32-S3 SuperMini; Bixolon SPP-R200II (SPP/ESC-POS) on the Atom Lite only',
      'Media widths from 12 to 62 mm as well as DK-11201 and DK-11209',
      'Automatic 90° correction, fit modes and safety margin in the web interface',
      'GitHub OTA, status LED, captive portal and full web interface in the LinkBuddy style'
    ],
    specs: [
      ['Hardware', 'M5Stack Atom Lite (ESP32-PICO-D4) or ESP32-S3 SuperMini (4 MB flash)'],
      ['Network', '2.4 GHz Wi-Fi, TCP 9100, captive portal'],
      ['Bluetooth', 'BLE (NimBLE); Bluetooth Classic SPP additionally on Atom Lite only'],
      ['Target devices', 'Clabel CT221B; Bixolon SPP-R200II only with Atom Lite'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'ESP32-S3', 'TCP 9100', 'BLE', 'OTA'],
    gallery: [
      'Web UI · Overview with bridge status and counters',
      'Web UI · Bluetooth printer, label and alignment',
      'Web UI · Virtual Brother QL-600',
      'Web UI · Network',
      'Web UI · Guide',
      'Web UI · Firmware & OTA',
      'Mockup · 3D-printed enclosure'
    ],
    flashNote: 'Choose M5Stack Atom Lite for CT221B (BLE) and Bixolon SPP-R200II (Bluetooth Classic), or ESP32-S3 SuperMini for CT221B (BLE). After flashing, the device opens the Wi-Fi network BambuTagger-LabelBuddy (password 987654321).'
  },
  'shelfbuddy': {
    tagline: 'Shelf occupancy display for Bambuddy storage locations',
    short: 'WT32-SC01 Plus display with spool swatches, RFID assignment, WLED feedback and climate sensor.',
    description: 'ShelfBuddy shows the occupancy of your Bambuddy storage locations as a clear shelf grid. A tap or RFID scan finds spools, automatically assigns new spools to the first free slot and highlights the matching shelf via WLED. An optional I²C climate sensor shows temperature and humidity on the display and publishes them via Home Assistant MQTT discovery.',
    highlights: [
      'One display per shelf with configurable start shelf, swipe gestures and page indicator',
      'Spool swatches with fill level and material, plus a printer icon for spools currently used in a printer',
      'RC522 RFID scan: find spools, automatically assign them to the first free slot and highlight via WLED',
      'Optional I²C climate sensor (SHT31/SHT35, SHT40/41/45, SHT21/Si7021, AHT20/AHT21, BME280) with Home Assistant MQTT discovery',
      'GitHub OTA, setup AP, touchscreen settings and a comprehensive web interface'
    ],
    specs: [
      ['Hardware', 'WT32-SC01 Plus (ESP32-S3, 16 MB flash, 2 MB PSRAM)'],
      ['Display', '3.5″ 320×480 ST7796S, FT6336U touch'],
      ['RFID', 'RC522 on the 8-pin I/O connector'],
      ['Climate', 'I²C on the DEBUG header (SDA GPIO43, SCL GPIO44)'],
      ['Connectivity', '2.4 GHz Wi-Fi, Bambuddy API, WLED, MQTT'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'Touch', 'RFID', 'WLED', 'Home Assistant'],
    gallery: [
      'Web UI · Overview with shelf preview and live display',
      'Web UI · Shelves and spools',
      'Web UI · Settings including MQTT Discovery',
      'Web UI · System, climate and Home Assistant entities',
      'Touchscreen · Shelf view with swatches and climate readings',
      'Mockup · enclosure with main display screen'
    ],
    flashNote: 'This firmware is built for the WT32-SC01 Plus. After flashing, the device starts a setup AP if no Wi-Fi is configured yet.'
  },
  'spoolbuddy': {
    tagline: 'NFC filament spool tracker for Bambuddy',
    short: 'ESP32-S3 touch boards become an NFC spool tracker with AMS sync, scale and label printing.',
    description: 'SpoolBuddy turns ESP32-S3 boards into an NFC tag-based filament tracker for Bambuddy. Tags are scanned, spools identified and assigned to the AMS automatically – without a Raspberry Pi and without a Linux image. A scale and label printer can be added depending on the board and requirements.',
    highlights: [
      'Scan an NFC tag, identify the spool, load it into the AMS and assign it automatically in Bambuddy',
      'Supported consoles: WT32-SC01 Plus, Panda Touch, Sunton ESP32-8048S043 and ESP32-8048S070',
      'Optional scale: built-in NAU7802 or HX711 load cell or a separate Scale device',
      'Optional label output via Brother QL or LabelPrinter backend',
      'WLED spool search, inventory management and GitHub OTA directly on the touchscreen'
    ],
    specs: [
      ['Platform', 'ESPHome on ESP32-S3'],
      ['Boards', 'WT32-SC01 Plus, Panda Touch, Sunton ESP32-8048S043, ESP32-8048S070'],
      ['NFC', 'PN532 / compatible NFC modules'],
      ['Scale (optional)', 'NAU7802 or HX711, built-in or separate depending on board'],
      ['Integration', 'Bambuddy API, WLED spool search'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'NFC', 'Bambuddy', 'ESPHome', 'Touch'],
    gallery: [
      'Web UI · Overview with backend, printer and NFC status',
      'Web UI · Inventory with spools, storage locations and actions',
      'Web UI · Printer and AMS trays',
      'Web UI · Network',
      'Web UI · System & firmware',
      'Touchscreen · AMS view on the Panda Touch',
      'Touchscreen · Inventory on the Panda Touch',
      'Touchscreen · NFC spool on the Panda Touch',
      'Touchscreen · Write menu on the Panda Touch',
      'Touchscreen · AMS view at 480×320 (WT32-SC01 Plus)',
      'Touchscreen · NFC spool at 480×320 (WT32-SC01 Plus)',
    ],
    flashNote: 'Choose the board and label printer variant that matches your hardware. All SpoolBuddy images are factory images for ESP32-S3 and are flashed at address 0x0.'
  },
  'glowbuddy': {
    tagline: 'ESP32 status light for Bambu Lab 3D printers',
    short: 'WS2812B LED strip shows 12 print states with animations, colours and live preview.',
    description: 'BambuTagger-GlowBuddy controls a WS2812B LED strip to match the current printer state. Twelve states with custom colours and animations make print progress visible from across the room – configured via a modern web interface with live preview.',
    highlights: [
      '12 print states with individual colours and animations – from ready to error',
      'Live LED strip preview in the browser and test states directly on the device',
      'Colours, brightness, night mode, LED count (1–300) and data GPIO freely configurable',
      'Bambu Lab MQTT locally via TLS or optionally via Bambu Cloud',
      'Dedicated MQTT remote-control broker, Wi-Fi scan and GitHub OTA'
    ],
    specs: [
      ['Standard board', 'ESP32-S3 with 4 MB flash'],
      ['Alternative', 'BIQU Panda Status (ESP32-C3, 25 LEDs on GPIO 5)'],
      ['LED', 'WS2812B, 1–300 LEDs'],
      ['Connectivity', '2.4 GHz Wi-Fi, MQTT/TLS or Bambu Cloud'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'ESP32-C3', 'WS2812B', 'MQTT', 'Web UI'],
    gallery: [
      'Web UI · Overview with live LED preview and printer data',
      'Web UI · Printer & MQTT',
      'Web UI · LEDs, colours & brightness',
      'Web UI · Network',
      'Web UI · Firmware & OTA',
      'Mockup · P2S riser with LED strip'
    ],
    flashNote: 'Choose ESP32-S3 for a standard dev board or ESP32-C3 for the BIQU Panda Status with its 25 built-in LEDs.'
  },
  'tagbuddy': {
    tagline: 'Read, clone and write Bambu Lab spool RFID tags',
    short: '5-inch touch device with RC522, BambuMan catalogue, tag library and label printer support.',
    description: 'BambuTagger-TagBuddy is a standalone 5-inch touch device for reading, cloning and writing Bambu Lab filament spool RFID tags. It supports TigerTag, OpenSpool, OpenTag3D and SpoolEase, searches the BambuMan catalogue and manages local dump libraries.',
    highlights: [
      'Read, clone and write Bambu Lab MIFARE Classic 1K tags – including magic card generations',
      'Read TigerTag, OpenSpool, OpenTag3D and SpoolEase and create new tags with colour and material selection',
      'BambuMan catalogue with quick sync and a compressed offline pack for around 11,000 tags',
      'Local FAT library, GitHub browser and optional Clabel CT221B label printer via BLE',
      '5-inch 800×480 touch UI, embedded React web interface and GitHub OTA'
    ],
    specs: [
      ['Hardware', 'Guition JC8048W550 (ESP32-S3-N16R8)'],
      ['Display', '5″ 800×480 ST7262 RGB, GT911 touch'],
      ['RFID', 'RC522 (SPI)'],
      ['Storage', 'FAT partition (~12 MB) for dumps and offline packs'],
      ['Connectivity', '2.4 GHz Wi-Fi, Web UI, GitHub API'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', '5″ Touch', 'RC522', 'NFC', 'OTA'],
    gallery: [
      'Web UI · Overview with status bar and quick links',
      'Web UI · Local library in FAT storage',
      'Web UI · BambuMan catalogue',
      'Web UI · GitHub library',
      'Web UI · Configuration & Wi-Fi',
      'Web UI · Firmware & OTA',
      'Web UI · System',
      'Display · Read tag',
      'Display · Write menu',
      'Display · BambuMan library',
      'Display · Color picker',
      'Display · GitHub library',
      'Display · Library',
      'Display · System',
      'Display · Tag information',
      'Display · Write progress',
    ],
    flashNote: 'This firmware is built for the Guition JC8048W550 with ESP32-S3-N16R8, 5″ display and RC522.'
  },
  'bambuddy-p4': {
    tagline: 'Bambuddy server natively on the Waveshare ESP32-P4',
    short: 'Native ESP-IDF port of the Bambuddy server with microSD, Ethernet, Wi-Fi 6 and React web UI.',
    description: 'BambuTagger-BamBuddy-P4 ports the Bambuddy server natively to C++/ESP-IDF for the Waveshare ESP32-P4-NANO-WIFI6-DB. SQLite database, archives, library, backups and the React SPA live on the microSD card; Ethernet, Wi-Fi 6/Bluetooth 5 LE via the ESP32-C5 co-processor and a largely compatible Bambuddy API turn the ESP32-P4 into a standalone server without Linux.',
    highlights: [
      'Native C++/ESP-IDF reimplementation instead of Python/FastAPI on Linux',
      'Persistent microSD storage: SQLite, archives, library, backups and SPA',
      'Waveshare ESP32-P4-NANO-WIFI6-DB with 100 Mbps Ethernet and Wi-Fi 6 via ESP32-C5',
      'Compatible Bambuddy HTTP API, data model and React web UI with BambuTagger branding',
      'Host simulator with demo mode, test suite and upstream sync tools'
    ],
    specs: [
      ['Hardware', 'Waveshare ESP32-P4-NANO-WIFI6-DB (ESP32-P4, 32 MB PSRAM, 16 MB flash)'],
      ['Wireless', 'ESP32-C5: Wi-Fi 6 (2.4/5 GHz) + Bluetooth 5 LE via ESP-Hosted'],
      ['Network', '100 Mbps Ethernet (RJ45)'],
      ['Storage', 'microSD (4-bit SDMMC) for SQLite, archives, library and SPA'],
      ['Software', 'Native C++ / ESP-IDF 5.5, React SPA, host simulator'],
      ['License', 'AGPL-3.0']
    ],
    chips: ['ESP32-P4', 'ESP-IDF', 'Bambuddy', 'Ethernet', 'microSD'],
    gallery: [
      'Web UI simulation · Overview with board, storage and auth status',
      'Web UI simulation · Full page with demo login and API overview',
      'Mockup · 3D-printed enclosure with BambuTagger logo and BamBuddy P4 lettering'
    ],
    flashNote: 'No public firmware has been released for BamBuddy-P4 yet. The current development state, build instructions and the host simulator are available in the GitHub repository.'
  }
};
