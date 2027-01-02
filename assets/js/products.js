/* Product catalogue for the BambuTagger showcase site. */
window.BAMBUTAGGER_PRODUCTS = [
  {
    slug: 'traybuddy',
    name: 'TrayBuddy',
    fullName: 'BambuTagger-TrayBuddy',
    repo: 'BambuTagger-TrayBuddy',
    category: 'rfid',
    categoryLabel: 'RFID & Spulen',
    tagline: 'Multi-Spulen-NFC-Leser für Bambu Lab Drucker',
    short: 'Vier RC522-Leser, Live-AMS-Sync per MQTT und lokale Anzeige auf dem 240×240-TFT.',
    description: 'TrayBuddy verbindet vier NFC-Leser mit deinem Bambu-Lab-Drucker und hält die AMS-Fächer live synchron. Spulen-Tags werden lokal gelesen, über MQTT mit dem Drucker abgeglichen und auf dem kleinen TFT sowie in der eingebetteten Weboberfläche angezeigt.',
    highlights: [
      '4× RC522 auf gemeinsamem SPI-Bus mit automatischer Erkennung von Bambu Lab, SpoolEase, TigerTag, OpenTag3D und OpenSpool',
      'Live-AMS-Sync per MQTT inklusive BMCU-Unterstützung und ams_filament_setting-Kommandos',
      '240×240-TFT mit Boot-Splash, AMS-Tray-Ansicht, OTA-Fortschritt und BME280-Klimawerten',
      '4× WS2812-LEDs, deren Farben aus den AMS-Trays übernommen werden',
      'Eingebettete React-Weboberfläche mit Demo-Modus, WLAN-Setup und GitHub-OTA'
    ],
    specs: [
      ['Mikrocontroller', 'ESP32 Dev Module'],
      ['RFID', '4× RC522 (SPI, 13,56 MHz)'],
      ['Display', '1,3″ 240×240 ST7789VW'],
      ['Sensor', 'BME280 (Temperatur & Luftfeuchte)'],
      ['Licht', '4× WS2812'],
      ['Konnektivität', 'WLAN 2,4 GHz, MQTT/TLS, Captive Portal'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32', '4× RFID', 'TFT', 'MQTT', 'Web-UI'],
    version: 'v1.3.4',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/traybuddy/mockup.png',
    gallery: [
      ['assets/screenshots/traybuddy/web-overview.png', 'Web-UI · Übersicht mit NFC-Slots, AMS-Fächern und Klima'],
      ['assets/screenshots/traybuddy/web-printer.png', 'Web-UI · Drucker & MQTT-Konfiguration'],
      ['assets/screenshots/traybuddy/web-network.png', 'Web-UI · Netzwerk & Gerätename'],
      ['assets/screenshots/traybuddy/web-firmware.png', 'Web-UI · Firmware, OTA & Werkseinstellungen'],
      ['assets/screenshots/traybuddy/display-vertical.png', '240×240-TFT · kompakte Ansicht'],
      ['assets/screenshots/traybuddy/display-grid.png', '240×240-TFT · Slot-Raster'],
      ['assets/screenshots/traybuddy/display-printer-ams.png', '240×240-TFT · AMS-Fächer'],
      ['assets/screenshots/traybuddy/display-ota.png', '240×240-TFT · OTA-Fortschritt'],
      ['assets/screenshots/traybuddy/hardware-tft01.jpg', 'Hardware · TFT-Modul'],
      ['assets/screenshots/traybuddy/hardware-tft02.jpg', 'Hardware · Aufbau']
    ],
    pdfs: [
      ['English', 'BambuTagger-TrayBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-TrayBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-TrayBuddy', file: 'BambuTagger-TrayBuddy.3mf' },
      { label: 'BambuTagger-TrayBuddy-AMS', file: 'BambuTagger-TrayBuddy-AMS.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'ESP32 Dev Module', chip: 'ESP32', version: '1.3.4', manifest: 'firmware/traybuddy.json', file: 'firmware/traybuddy-1.3.4.bin' }
    ],
    flashNote: 'Verbinde das ESP32-Board per USB-C und halte es bei Bedarf im Bootloader-Modus. Die Firmware wird als Factory-Image ab Adresse 0x0 geschrieben.'
  },
  {
    slug: 'viewbuddy',
    name: 'ViewBuddy',
    fullName: 'BambuTagger-ViewBuddy',
    repo: 'BambuTagger-ViewBuddy',
    category: 'display',
    categoryLabel: 'Displays & Bedienung',
    tagline: 'Multi-Drucker-Touchdashboard für Bambu Lab',
    short: 'Bis zu vier Drucker auf einem 800×480-Touchdisplay – mit Live-MQTT, Vorschau und Kamera.',
    description: 'ViewBuddy verwandelt ein Sunton ESP32-8048S043 in ein eigenständiges Dashboard für bis zu vier Bambu-Lab-Drucker. Sie zeigt Fortschritt, Temperaturen, Restzeit, Vorschaubilder und Kamerastills direkt am Gerät und in der eingebetteten Weboberfläche.',
    highlights: [
      'Bis zu 4 Drucker auf einem Bildschirm – Rasterübersicht und Vollbild-Detailansicht',
      'Direkte MQTT-Verbindung im LAN: Düsentemperatur, Bett, Kammer, Fortschritt, Layer, Restzeit und Tempo',
      'Druckvorschau per FTPS und Kamerastandbild im 5-Sekunden-Wechsel',
      'Modernes deutsches React/Vite-Web-UI mit Demo-Modus und Fernverbindung',
      'GitHub-OTA direkt über Weboberfläche oder Touchdisplay'
    ],
    specs: [
      ['Board', 'Sunton ESP32-8048S043 (ESP32-S3)'],
      ['Display', '4,3″ 800×480 RGB, GT911-Touch'],
      ['Drucker', 'Bambu Lab, bis zu 4 Geräte'],
      ['Verbindung', 'MQTT/TLS im lokalen Netzwerk, FTPS'],
      ['Speicher', 'NVS für persistente Konfiguration'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', '800×480', 'MQTT', 'Kamera', 'Touch'],
    version: 'v1.4.2',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/viewbuddy/mockup.png',
    gallery: [
      ['assets/screenshots/viewbuddy/overview.png', 'Web-UI · Übersicht mit Druckerkarten, Fortschritt und Temperaturen'],
      ['assets/screenshots/viewbuddy/printer.png', 'Web-UI · Druckerkonfiguration'],
      ['assets/screenshots/viewbuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/viewbuddy/guide.png', 'Web-UI · Anleitung'],
      ['assets/screenshots/viewbuddy/firmware.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/viewbuddy/display-overview.png', 'Display · Statusansicht'],
      ['assets/screenshots/viewbuddy/display-printer-settings.png', 'Display · Druckereinstellungen'],
      ['assets/screenshots/viewbuddy/display-status.png', 'Display · Detailstatus'],
      ['assets/screenshots/viewbuddy/display-wifi-settings.png', 'Display · WLAN-Einstellungen'],
      ['assets/screenshots/viewbuddy/hardware-main.jpg', 'Hardware · Sunton ESP32-8048S043']
    ],
    pdfs: [
      ['English', 'BambuTagger-ViewBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-ViewBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-ViewBuddy', file: 'BambuTagger-ViewBuddy.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'Sunton ESP32-8048S043', chip: 'ESP32-S3', version: '1.4.2', manifest: 'firmware/viewbuddy.json', file: 'firmware/viewbuddy-1.4.2.bin' }
    ],
    flashNote: 'Die Firmware ist für das Sunton ESP32-8048S043 mit 800×480-Display und GT911-Touch ausgelegt.'
  },
  {
    slug: 'drybuddy',
    name: 'DryBuddy',
    fullName: 'BambuTagger-DryBuddy',
    repo: 'BambuTagger-DryBuddy',
    category: 'display',
    categoryLabel: 'Displays & Bedienung',
    tagline: 'Filamenttrockner-Steuerung für M5Stack Basic',
    short: 'M5Stack Basic wird zur Trocknersteuerung mit Heizung, Lüfter, Klimasensor, Web-UI und MQTT.',
    description: 'DryBuddy macht aus einem M5Stack Basic eine lokale Steuerung für DIY-Filamenttrockner und Trockenboxen. Das Gerät liest Temperatur und Luftfeuchtigkeit am Grove-Port, schaltet Heizung und Lüfter, zeigt den Status auf dem 2,0″-Display und bietet eine Web-UI mit MQTT-/Home-Assistant-Anbindung sowie GitHub-OTA.',
    highlights: [
      'Acht frei konfigurierbare Trocknungsprofile mit editierbarem Namen, Zieltemperatur und Dauer',
      'Klimasensor am Grove-Port: BME280, SHT31/35, SHT40/41/45, SHT21/Si7021, AHT20/AHT21',
      '2,0″-Display mit Trocknungsstatus, Fortschritt, Restzeit, WLAN-Icon, Fehlermeldungen und Screensaver',
      'Web-UI im BambuTagger-Design mit Live-Steuerung, Profilen, MQTT und GitHub-OTA inklusive Fortschrittsanzeige auf dem Display',
      'Optionaler MQTT-Broker mit Home-Assistant-Discovery für Sensoren, Heizung, Lüfter und Status'
    ],
    specs: [
      ['Controller', 'M5Stack Basic / Core (ESP32-D0WDQ6, 4 MB Flash)'],
      ['Display', '2,0″ 320×240 TFT (ILI9342C)'],
      ['Sensor', 'I²C am Grove-Port A (BME280, SHT3x, SHT4x, SHT21/Si7021, AHT20/21)'],
      ['Ausgänge', 'Heizung GPIO26, Lüfter GPIO16 (Relais/SSR/MOSFET)'],
      ['Sicherheit', 'Übertemperaturabschaltung bei 75 °C, Sensor-Timeout, Fehler-Latch, Lüfter-Nachlauf'],
      ['Konnektivität', 'WLAN 2,4 GHz, MQTT, Home Assistant Discovery, ArduinoOTA, GitHub-OTA'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'M5Stack', 'Trockner', 'MQTT', 'Web-UI'],
    version: 'v1.1.0',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/drybuddy/mockup.png',
    gallery: [
      ['assets/screenshots/drybuddy/web-overview.png', 'Web-UI · Übersicht mit Status, Temperatur/Feuchte, Heizung/Lüfter und Trocknungsfortschritt'],
      ['assets/screenshots/drybuddy/web-profiles.png', 'Web-UI · Profile mit acht editierbaren Trocknungsprofilen'],
      ['assets/screenshots/drybuddy/display-running.png', '2,0″-Display · Trocknungsstatus mit Profil, Fortschritt, Restzeit und WLAN-Icon']
    ],
    pdfs: [
      ['English', 'BambuTagger-DryBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-DryBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-DryBuddy', file: 'BambuTagger-DryBuddy.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'M5Stack Basic (ESP32)', chip: 'ESP32', version: '1.1.0', manifest: 'firmware/drybuddy.json', file: 'firmware/drybuddy-1.1.0.bin' }
    ],
    flashNote: 'Die Firmware ist für den M5Stack Basic / Core (ESP32) gebaut und wird als Factory-Image ab Adresse 0x0 geschrieben. Nicht für M5Stack Core2 oder CoreS3 geeignet.'
  },
  {
    slug: 'linkbuddy',
    name: 'LinkBuddy',
    fullName: 'BambuTagger-LinkBuddy',
    repo: 'BambuTagger-LinkBuddy',
    category: 'infra',
    categoryLabel: 'Bridges & Server',
    tagline: 'MQTT-, Kamera- und FTPS-Bridge für Bambu Lab',
    short: 'Hebt das 3-Verbindungslimit auf und teilt MQTT, Kamera und FTPS mit bis zu zehn Clients.',
    description: 'Das LinkBuddy baut eine einzige MQTT/TLS-Verbindung zum Drucker auf und stellt sie lokalen Clients über Port 1883 und 8883 zur Verfügung. Zusätzlich proxyt es Kamera-Streams und FTPS und meldet sich per SSDP und mDNS als Bambu-Drucker an.',
    highlights: [
      'MQTT-Multiplexer für bis zu 10 lokale Clients auf Port 1883 (plain) und 8883 (TLS)',
      'TLS-Terminierung mit generierter Bambu-artiger Zertifikatskette',
      'Kamera-Broadcast und FTPS-Proxy auf Port 990',
      'SSDP- und mDNS-Erkennung als Bambu-Drucker inklusive Bambu-Studio-Kompatibilität',
      'Onboard-WS2812-Status-LED und eingebettete React-Weboberfläche mit OTA'
    ],
    specs: [
      ['Board', 'Seeed Studio XIAO ESP32-S3 (8 MB Flash, 8 MB PSRAM)'],
      ['Konnektivität', 'WLAN 2,4 GHz + Fallback-AP BambuTagger-LinkBuddy'],
      ['Ports', '1883 MQTT, 8883 MQTT/TLS, 990 FTPS, Web-UI'],
      ['Clients', 'Bis zu 10 lokale MQTT-Clients'],
      ['Status-LED', 'WS2812 auf GPIO48'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'MQTT', 'TLS', 'Kamera', 'FTPS'],
    version: 'v1.1.9',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/linkbuddy/mockup.png',
    gallery: [
      ['assets/screenshots/linkbuddy/overview.png', 'Web-UI · Übersicht mit Clients, Ports und Status'],
      ['assets/screenshots/linkbuddy/printer.png', 'Web-UI · Druckerkonfiguration'],
      ['assets/screenshots/linkbuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/linkbuddy/guide.png', 'Web-UI · Anleitung inklusive Zertifikatsvertrauen'],
      ['assets/screenshots/linkbuddy/firmware.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/linkbuddy/mockup.png', 'Mockup · 3D-gedrucktes Gehäuse']
    ],
    pdfs: [
      ['English', 'BambuTagger-LinkBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-LinkBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-LinkBuddy', file: 'BambuTagger-LinkBuddy.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'Seeed XIAO ESP32-S3', chip: 'ESP32-S3', version: '1.1.9', manifest: 'firmware/linkbuddy.json', file: 'firmware/linkbuddy-1.1.9.bin' }
    ],
    flashNote: 'Die Firmware ist für das Seeed Studio XIAO ESP32-S3 gebaut. Andere ESP32-S3-Boards benötigen entsprechenden Flash/PSRAM und eine WS2812 an GPIO48.'
  },
  {
    slug: 'facebuddy',
    name: 'FaceBuddy',
    fullName: 'BambuTagger-FaceBuddy',
    repo: 'BambuTagger-FaceBuddy',
    category: 'display',
    categoryLabel: 'Displays & Bedienung',
    tagline: 'Moderne Firmware für das BIGTREETECH Panda Knomi',
    short: 'Rundes 240×240-Display mit sechs Designs, 16 animierten Reaktionen und eigenen GIFs.',
    description: 'BambuTagger-FaceBuddy ersetzt die Firmware des BIGTREETECH Panda Knomi durch eine moderne, vollständig über den Browser konfigurierbare Oberfläche. Sechs Farbwelten, animierte Vektor-Reaktionen und eigene GIFs machen jeden Druckzustand sichtbar.',
    highlights: [
      '6 Vektor-Designs, eigene Akzentfarbe, Uhr, Temperaturen, Auftragsname, Helligkeit und 180°-Drehung',
      '16 Reaktionsplätze für alle Druckzustände – integrierte Animationen oder eigene GIFs',
      'Druckjob-Vorschau und Live-Kamerabild im Wechsel innerhalb des Fortschrittsrings',
      'Lokale MQTT/TLS-Verbindung zum Drucker, inklusive HMS-Fehlermeldungen und AMS-Daten',
      'Live-Vorschau im Browser, Demo-Modus, WLAN-Scan und GitHub-OTA'
    ],
    specs: [
      ['Hardware', 'BIGTREETECH Panda Knomi (ESP32-WROVER)'],
      ['Display', 'Rundes 240×240-Display'],
      ['Speicher', '16 MB Flash, 8 MB PSRAM'],
      ['Konnektivität', 'WLAN 2,4 GHz, MQTT/TLS, Captive-Portal'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'Runddisplay', 'MQTT', 'GIFs', 'Web-UI'],
    version: 'v1.1.5',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/facebuddy/mockup.png',
    gallery: [
      ['assets/screenshots/facebuddy/overview.png', 'Web-UI · Übersicht mit Live-Vorschau des runden Displays'],
      ['assets/screenshots/facebuddy/preview-states.png', 'Web-UI · Vorschau-Zustände'],
      ['assets/screenshots/facebuddy/design.png', 'Web-UI · Design & Farbwelten'],
      ['assets/screenshots/facebuddy/reactions.png', 'Web-UI · Reaktionsplätze'],
      ['assets/screenshots/facebuddy/reaction-studio.png', 'Web-UI · Reaktions-Studio für eigene GIFs'],
      ['assets/screenshots/facebuddy/printer.png', 'Web-UI · Drucker & MQTT'],
      ['assets/screenshots/facebuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/facebuddy/firmware.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/facebuddy/display-printing.png', 'Display · Druckt'],
      ['assets/screenshots/facebuddy/display-paused.png', 'Display · Pausiert'],
      ['assets/screenshots/facebuddy/display-heating.png', 'Display · Düse heizt'],
      ['assets/screenshots/facebuddy/display-idle.png', 'Display · Bereit'],
      ['assets/screenshots/facebuddy/display-finished.png', 'Display · Fertig'],
      ['assets/screenshots/facebuddy/display-error.png', 'Display · Fehler'],
      ['assets/screenshots/facebuddy/display-setup.png', 'Display · Einrichtung (Hotspot)'],
      ['assets/screenshots/facebuddy/display-update.png', 'Display · Firmware-Update'],
    ],
    pdfs: [
      ['English', 'BambuTagger-FaceBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-FaceBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-FaceBuddy', file: 'BambuTagger-FaceBuddy.3mf' },
      { label: 'FaceBuddy Stand', file: 'BambuTagger-FaceBuddy-Stand.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'Panda Knomi (ESP32-WROVER)', chip: 'ESP32', version: '1.1.5', manifest: 'firmware/facebuddy.json', file: 'firmware/facebuddy-1.1.5.bin' }
    ],
    flashNote: 'Für die Erstinstallation das Panda Knomi im Download-Modus (BOOT-Taste halten und USB-C verbinden) anschließen. Für das ESP8266-MiniTV gibt es zusätzlich ein eigenes OTA-Image im GitHub-Release.'
  },
  {
    slug: 'labelbuddy',
    name: 'LabelBuddy',
    fullName: 'BambuTagger-LabelBuddy',
    repo: 'BambuTagger-LabelBuddy',
    category: 'infra',
    categoryLabel: 'Bridges & Server',
    tagline: 'Brother-QL-600- und Bluetooth-Etikettendrucker-Bridge',
    short: 'M5Stack Atom Lite oder ESP32-S3 SuperMini machen aus Netzwerk-Etikettendruckern einen QL-600-kompatiblen BambuTagger-Drucker.',
    description: 'LabelBuddy läuft auf einem M5Stack Atom Lite oder ESP32-S3 SuperMini und emuliert einen Brother QL-600 im Netzwerk. BambuTagger und Bambuddy senden ihre Etiketten per TCP 9100 an das Gerät, das sie an einen Clabel CT221B per Bluetooth LE (beide Boards) oder einen Bixolon SPP-R200II per Bluetooth Classic (nur Atom Lite) weiterreicht.',
    highlights: [
      'Brother-QL-600-Emulation auf TCP Port 9100 mit Raster-Parser und 32-Byte-Statusblock',
      'Clabel CT221B (BLE/TSPL) auf Atom Lite und ESP32-S3 SuperMini; Bixolon SPP-R200II (SPP/ESC-POS) nur auf dem Atom Lite',
      'Medienbreiten von 12 bis 62 mm sowie DK-11201 und DK-11209',
      'Automatische 90°-Korrektur, Einpassung und Sicherheitsrand in der Weboberfläche',
      'GitHub-OTA, Status-LED, Captive Portal und vollständige Weboberfläche im LinkBuddy-Stil'
    ],
    specs: [
      ['Hardware', 'M5Stack Atom Lite (ESP32-PICO-D4) oder ESP32-S3 SuperMini (4 MB Flash)'],
      ['Netzwerk', 'WLAN 2,4 GHz, TCP 9100, Captive Portal'],
      ['Bluetooth', 'BLE (NimBLE); Bluetooth Classic SPP zusätzlich nur auf dem Atom Lite'],
      ['Zielgeräte', 'Clabel CT221B; Bixolon SPP-R200II nur mit Atom Lite'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32', 'ESP32-S3', 'TCP 9100', 'BLE', 'OTA'],
    version: 'v1.5.0',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/labelbuddy/mockup.png',
    gallery: [
      ['assets/screenshots/labelbuddy/overview.png', 'Web-UI · Übersicht mit Bridge-Status und Kennzahlen'],
      ['assets/screenshots/labelbuddy/printer.png', 'Web-UI · Bluetooth-Drucker, Etikett und Ausrichtung'],
      ['assets/screenshots/labelbuddy/ql.png', 'Web-UI · virtueller Brother QL-600'],
      ['assets/screenshots/labelbuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/labelbuddy/guide.png', 'Web-UI · Anleitung'],
      ['assets/screenshots/labelbuddy/firmware.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/labelbuddy/mockup.png', 'Mockup · 3D-gedrucktes Gehäuse']
    ],
    pdfs: [
      ['English', 'BambuTagger-LabelBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-LabelBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-LabelBuddy', file: 'BambuTagger-LabelBuddy.3mf' },
    ],
    firmware: [
      { key: 'atom', label: 'M5Stack Atom Lite (ESP32-PICO-D4)', chip: 'ESP32', version: '1.5.0', manifest: 'firmware/labelbuddy.json', file: 'firmware/labelbuddy-1.5.0.bin' },
      { key: 's3', label: 'ESP32-S3 SuperMini', chip: 'ESP32-S3', version: '1.5.0', manifest: 'firmware/labelbuddy-s3.json', file: 'firmware/labelbuddy-s3-1.5.0.bin' }
    ],
    flashNote: 'Wähle M5Stack Atom Lite für CT221B (BLE) und Bixolon SPP-R200II (Bluetooth Classic) oder ESP32-S3 SuperMini für CT221B (BLE). Nach dem Flashen öffnet das Gerät das WLAN BambuTagger-LabelBuddy (Passwort 987654321).'
  },
  {
    slug: 'shelfbuddy',
    name: 'ShelfBuddy',
    fullName: 'BambuTagger-ShelfBuddy',
    repo: 'BambuTagger-ShelfBuddy',
    category: 'display',
    categoryLabel: 'Displays & Bedienung',
    tagline: 'Regal-Anzeige für Bambuddy-Lagerorte',
    short: 'WT32-SC01-Plus-Display mit Spulen-Swatches, RFID-Zuordnung, WLED-Feedback und Klimasensor.',
    description: 'ShelfBuddy zeigt die Belegung deiner Bambuddy-Lagerorte als übersichtliches Regalraster. Ein Tipp oder RFID-Scan findet Spulen, ordnet neue Spulen automatisch dem ersten freien Platz zu und markiert das passende Regal per WLED. Optional zeigt ein I²C-Klimasensor Temperatur und Luftfeuchtigkeit auf dem Display und meldet sie per Home-Assistant-MQTT-Discovery.',
    highlights: [
      'Ein Display pro Regal mit konfigurierbarem Startregal, Wischgesten und Seitenanzeige',
      'Spulen-Swatches mit Füllstand und Material, Drucker-Icon für aktuell im Drucker verwendete Spulen',
      'RC522-RFID-Scan: Spule finden, automatisch dem ersten freien Platz zuordnen und per WLED markieren',
      'Optionaler I²C-Klimasensor (SHT31/SHT35, SHT40/41/45, SHT21/Si7021, AHT20/AHT21, BME280) mit Home-Assistant-MQTT-Discovery',
      'GitHub-OTA, Setup-AP, Touchscreen-Einstellungen und umfangreiche Weboberfläche'
    ],
    specs: [
      ['Hardware', 'WT32-SC01 Plus (ESP32-S3, 16 MB Flash, 2 MB PSRAM)'],
      ['Display', '3,5″ 320×480 ST7796S, FT6336U-Touch'],
      ['RFID', 'RC522 am 8-Pin-I/O-Anschluss'],
      ['Klima', 'I²C am DEBUG-Header (SDA GPIO43, SCL GPIO44)'],
      ['Konnektivität', 'WLAN 2,4 GHz, Bambuddy API, WLED, MQTT'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'Touch', 'RFID', 'WLED', 'Home Assistant'],
    version: 'v1.1.1',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/shelfbuddy/mockup.png?v=3',
    gallery: [
      ['assets/screenshots/shelfbuddy/web-overview.png', 'Web-UI · Übersicht mit Regalvorschau und Live-Display'],
      ['assets/screenshots/shelfbuddy/web-shelves.png', 'Web-UI · Regale und Spulen'],
      ['assets/screenshots/shelfbuddy/web-settings.png', 'Web-UI · Einstellungen inklusive MQTT Discovery'],
      ['assets/screenshots/shelfbuddy/web-system.png', 'Web-UI · System, Klima und Home-Assistant-Entitäten'],
      ['assets/screenshots/shelfbuddy/display-shelf.png', 'Touchdisplay · Regalansicht mit Swatches und Klimawerten'],
      ['assets/screenshots/shelfbuddy/mockup.png?v=3', 'Mockup · Gehäuse mit Display-Hauptseite']
    ],
    pdfs: [
      ['English', 'BambuTagger-ShelfBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-ShelfBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-ShelfBuddy', file: 'BambuTagger-ShelfBuddy.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'WT32-SC01 Plus', chip: 'ESP32-S3', version: '1.1.1', manifest: 'firmware/shelfbuddy.json', file: 'firmware/shelfbuddy-1.1.1.bin' }
    ],
    flashNote: 'Die Firmware ist für den WT32-SC01 Plus gebaut. Nach dem Flashen startet das Gerät im Setup-AP, falls noch kein WLAN konfiguriert ist.'
  },
  {
    slug: 'spoolbuddy',
    name: 'SpoolBuddy',
    fullName: 'BambuTagger-SpoolBuddy',
    repo: 'BambuTagger-SpoolBuddy',
    category: 'rfid',
    categoryLabel: 'RFID & Spulen',
    tagline: 'NFC-Filamentspulen-Tracker für Bambuddy',
    short: 'ESP32-S3-Touchboards werden zum NFC-Spulen-Tracker mit AMS-Sync, Waage und Etikettendruck.',
    description: 'SpoolBuddy verwandelt ESP32-S3-Boards in einen NFC-Tag-basierten Filament-Tracker für Bambuddy. Tags werden gescannt, Spulen automatisch erkannt und dem AMS zugeordnet – ohne Raspberry Pi und ohne Linux-Image. Je nach Board und Bedarf kommen Waage und Etikettendrucker dazu.',
    highlights: [
      'NFC-Tag scannen, Spule erkennen, ins AMS laden und automatisch in Bambuddy zuordnen',
      'Unterstützte Konsolen: WT32-SC01 Plus, Panda Touch, Sunton ESP32-8048S043 und ESP32-8048S070',
      'Optionale Waage: integrierte NAU7802- oder HX711-Zelle bzw. separate Scale',
      'Optionale Etikettenausgabe über Brother-QL- oder LabelPrinter-Backend',
      'WLED-Spulensuche, Inventarverwaltung und GitHub-OTA direkt auf dem Touchdisplay'
    ],
    specs: [
      ['Plattform', 'ESPHome auf ESP32-S3'],
      ['Boards', 'WT32-SC01 Plus, Panda Touch, Sunton ESP32-8048S043, ESP32-8048S070'],
      ['NFC', 'PN532 / kompatible NFC-Module'],
      ['Waage (optional)', 'NAU7802 oder HX711, je nach Board integriert oder separat'],
      ['Anbindung', 'Bambuddy API, WLED-Spulensuche'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'NFC', 'Bambuddy', 'ESPHome', 'Touch'],
    version: 'v3.3.1',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/spoolbuddy/mockup.png?v=3',
    gallery: [
      ['assets/screenshots/spoolbuddy/overview.png', 'Web-UI · Übersicht mit Backend-, Drucker- und NFC-Status'],
      ['assets/screenshots/spoolbuddy/inventory.png', 'Web-UI · Inventar mit Spulen, Lagerorten und Aktionen'],
      ['assets/screenshots/spoolbuddy/printer.png', 'Web-UI · Drucker und AMS-Fächer'],
      ['assets/screenshots/spoolbuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/spoolbuddy/system.png', 'Web-UI · System & Firmware'],
      ['assets/screenshots/spoolbuddy/display-pandatouch-ams.png', 'Touchdisplay · AMS-Ansicht auf dem Panda Touch'],
      ['assets/screenshots/spoolbuddy/display-pandatouch-inventory.png', 'Touchdisplay · Inventar auf dem Panda Touch'],
      ['assets/screenshots/spoolbuddy/display-pandatouch-nfc-spool.png', 'Touchdisplay · NFC-Spule auf dem Panda Touch'],
      ['assets/screenshots/spoolbuddy/display-pandatouch-write.png', 'Touchdisplay · Schreibmenü auf dem Panda Touch'],
      ['assets/screenshots/spoolbuddy/display-wt32-ams.png', 'Touchdisplay · AMS-Ansicht bei 480×320 (WT32-SC01 Plus)'],
      ['assets/screenshots/spoolbuddy/display-wt32-nfc-spool.png', 'Touchdisplay · NFC-Spule bei 480×320 (WT32-SC01 Plus)'],
    ],
    pdfs: [
      ['English', 'BambuTagger-SpoolBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-SpoolBuddy-de.pdf']
    ],
    models: [
      { label: 'SpoolBuddy', file: 'BambuTagger-SpoolBuddy.3mf' },
      { label: 'SpoolBuddy 7″', file: 'BambuTagger-SpoolBuddy-7.3mf' },
      { label: 'SpoolBuddy SpoolEase', file: 'BambuTagger-SpoolBuddy-Ease.3mf' },
      { label: 'SpoolBuddy Tiger', file: 'BambuTagger-SpoolBuddy-Tiger.3mf' },
    ],
    firmware: [
      { key: 'wt32-brotherql', label: 'WT32-SC01 Plus · Brother QL', board: 'wt32', output: 'brotherql', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-wt32-brotherql.json', file: 'firmware/spoolbuddy-wt32-brotherql-3.3.1.bin' },
      { key: 'wt32-label', label: 'WT32-SC01 Plus · Label Printer', board: 'wt32', output: 'label', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-wt32-label.json', file: 'firmware/spoolbuddy-wt32-label-3.3.1.bin' },
      { key: 'pandatouch-brotherql', label: 'Panda Touch · Brother QL', board: 'pandatouch', output: 'brotherql', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-pandatouch-brotherql.json', file: 'firmware/spoolbuddy-pandatouch-brotherql-3.3.1.bin' },
      { key: 'pandatouch-label', label: 'Panda Touch · Label Printer', board: 'pandatouch', output: 'label', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-pandatouch-label.json', file: 'firmware/spoolbuddy-pandatouch-label-3.3.1.bin' },
      { key: '8048s043-brotherql', label: 'Sunton ESP32-8048S043 · Brother QL', board: '8048s043', output: 'brotherql', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-8048s043-brotherql.json', file: 'firmware/spoolbuddy-8048s043-brotherql-3.3.1.bin' },
      { key: '8048s043-label', label: 'Sunton ESP32-8048S043 · Label Printer', board: '8048s043', output: 'label', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-8048s043-label.json', file: 'firmware/spoolbuddy-8048s043-label-3.3.1.bin' },
      { key: '8048s070-brotherql', label: 'Sunton ESP32-8048S070 · Brother QL', board: '8048s070', output: 'brotherql', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-8048s070-brotherql.json', file: 'firmware/spoolbuddy-8048s070-brotherql-3.3.1.bin' },
      { key: '8048s070-label', label: 'Sunton ESP32-8048S070 · Label Printer', board: '8048s070', output: 'label', chip: 'ESP32-S3', version: '3.3.1', manifest: 'firmware/spoolbuddy-8048s070-label.json', file: 'firmware/spoolbuddy-8048s070-label-3.3.1.bin' }
    ],
    flashNote: 'Wähle Board und Etikettendrucker-Variante passend zu deiner Hardware. Alle SpoolBuddy-Images sind Factory-Images für ESP32-S3 und werden ab Adresse 0x0 geflasht.'
  },
  {
    slug: 'glowbuddy',
    name: 'GlowBuddy',
    fullName: 'BambuTagger-GlowBuddy',
    repo: 'BambuTagger-GlowBuddy',
    category: 'display',
    categoryLabel: 'Displays & Bedienung',
    tagline: 'ESP32-Statuslicht für Bambu-Lab-3D-Drucker',
    short: 'WS2812B-LED-Streifen zeigt 12 Druckzustände mit Animationen, Farben und Live-Vorschau.',
    description: 'BambuTagger-GlowBuddy steuert einen WS2812B-LED-Streifen passend zum aktuellen Druckerzustand. Zwölf Zustände mit eigenen Farben und Animationen machen den Druckfortschritt schon aus der Entfernung sichtbar – konfiguriert über eine moderne Weboberfläche mit Live-Vorschau.',
    highlights: [
      '12 Druckzustände mit eigenen Farben und Animationen – von Bereit bis Fehler',
      'Live-Vorschau des LED-Streifens im Browser und Testzustände direkt am Gerät',
      'Farben, Helligkeit, Nachtmodus, LED-Anzahl (1–300) und Daten-GPIO frei konfigurierbar',
      'Bambu-Lab-MQTT lokal per TLS oder optional über die Bambu Cloud',
      'Eigener MQTT-Fernsteuerungs-Broker, WLAN-Scan und GitHub-OTA'
    ],
    specs: [
      ['Standard-Board', 'ESP32-S3 mit 4 MB Flash'],
      ['Alternative', 'BIQU Panda Status (ESP32-C3, 25 LEDs an GPIO 5)'],
      ['LED', 'WS2812B, 1–300 LEDs'],
      ['Konnektivität', 'WLAN 2,4 GHz, MQTT/TLS oder Bambu Cloud'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', 'ESP32-C3', 'WS2812B', 'MQTT', 'Web-UI'],
    version: 'v1.0.6',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/glowbuddy/mockup.png',
    gallery: [
      ['assets/screenshots/glowbuddy/overview.png', 'Web-UI · Übersicht mit Live-LED-Vorschau und Druckerdaten'],
      ['assets/screenshots/glowbuddy/printer.png', 'Web-UI · Drucker & MQTT'],
      ['assets/screenshots/glowbuddy/leds.png', 'Web-UI · LEDs, Farben & Helligkeit'],
      ['assets/screenshots/glowbuddy/network.png', 'Web-UI · Netzwerk'],
      ['assets/screenshots/glowbuddy/firmware.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/glowbuddy/mockup.png', 'Mockup · P2S-Riser mit LED-Leiste']
    ],
    pdfs: [
      ['English', 'BambuTagger-GlowBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-GlowBuddy-de.pdf']
    ],
    models: [
      { label: 'P2S Riser', file: 'BambuTagger-GlowBuddy-P2S.3mf' },
    ],
    firmware: [
      { key: 'esp32s3', label: 'ESP32-S3', chip: 'ESP32-S3', version: '1.0.6', manifest: 'firmware/glowbuddy-esp32s3.json', file: 'firmware/glowbuddy-esp32s3-1.0.6.bin' },
      { key: 'biqu', label: 'BIQU Panda Status (ESP32-C3)', chip: 'ESP32-C3', version: '1.0.6', manifest: 'firmware/glowbuddy-biqu.json', file: 'firmware/glowbuddy-biqu-1.0.6.bin' }
    ],
    flashNote: 'Wähle ESP32-S3 für ein Standard-Dev-Board oder ESP32-C3 für das BIQU Panda Status mit seinen 25 verbauten LEDs.'
  },
  {
    slug: 'tagbuddy',
    name: 'TagBuddy',
    fullName: 'BambuTagger-TagBuddy',
    repo: 'BambuTagger-TagBuddy',
    category: 'rfid',
    categoryLabel: 'RFID & Spulen',
    tagline: 'Bambu-Lab-Spulen-RFID-Tags lesen, klonen und schreiben',
    short: '5-Zoll-Touchgerät mit RC522, BambuMan-Katalog, Tag-Bibliothek und Etikettendrucker-Anbindung.',
    description: 'BambuTagger-TagBuddy ist ein eigenständiges 5-Zoll-Touchgerät zum Lesen, Klonen und Schreiben von Bambu-Lab-Spulen-RFID-Tags. Es unterstützt TigerTag, OpenSpool, OpenTag3D und SpoolEase, durchsucht den BambuMan-Katalog und verwaltet lokale Dump-Bibliotheken.',
    highlights: [
      'Bambu-Lab-MIFARE-Classic-1K-Tags lesen, klonen und schreiben – inklusive Magic-Card-Generationen',
      'TigerTag, OpenSpool, OpenTag3D und SpoolEase lesen und neue Tags mit Farb- und Materialwahl erstellen',
      'BambuMan-Katalog mit Schnell-Sync und komprimiertem Offline-Paket für rund 11.000 Tags',
      'Lokale FAT-Bibliothek, GitHub-Browser und optionaler Clabel-CT221B-Etikettendrucker per BLE',
      '5-Zoll-800×480-Touch-UI, eingebettete React-Weboberfläche und GitHub-OTA'
    ],
    specs: [
      ['Hardware', 'Guition JC8048W550 (ESP32-S3-N16R8)'],
      ['Display', '5″ 800×480 ST7262 RGB, GT911-Touch'],
      ['RFID', 'RC522 (SPI)'],
      ['Speicher', 'FAT-Partition (~12 MB) für Dumps und Offline-Pakete'],
      ['Konnektivität', 'WLAN 2,4 GHz, Web-UI, GitHub-API'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-S3', '5″ Touch', 'RC522', 'NFC', 'OTA'],
    version: 'v2.1.6',
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/tagbuddy/mockup.png',
    gallery: [
      ['assets/screenshots/tagbuddy/overview.png', 'Web-UI · Übersicht mit Statusleiste und Schnellzugriffen'],
      ['assets/screenshots/tagbuddy/local-library.png', 'Web-UI · Lokale Bibliothek im FAT-Speicher'],
      ['assets/screenshots/tagbuddy/bambuman-library.png', 'Web-UI · BambuMan-Katalog'],
      ['assets/screenshots/tagbuddy/github-library.png', 'Web-UI · GitHub-Bibliothek'],
      ['assets/screenshots/tagbuddy/config.png', 'Web-UI · Konfiguration & WLAN'],
      ['assets/screenshots/tagbuddy/ota.png', 'Web-UI · Firmware & OTA'],
      ['assets/screenshots/tagbuddy/system.png', 'Web-UI · System'],
      ['assets/screenshots/tagbuddy/display-read.png', 'Display · Tag lesen'],
      ['assets/screenshots/tagbuddy/display-write-menu.png', 'Display · Schreibmenü'],
      ['assets/screenshots/tagbuddy/display-bambuman-library.png', 'Display · BambuMan-Bibliothek'],
      ['assets/screenshots/tagbuddy/display-color-picker.png', 'Display · Farbauswahl'],
      ['assets/screenshots/tagbuddy/display-github-library.png', 'Display · GitHub-Bibliothek'],
      ['assets/screenshots/tagbuddy/display-library.png', 'Display · Bibliothek'],
      ['assets/screenshots/tagbuddy/display-system.png', 'Display · System'],
      ['assets/screenshots/tagbuddy/display-tag-info.png', 'Display · Tag-Informationen'],
      ['assets/screenshots/tagbuddy/display-write-progress.png', 'Display · Schreibfortschritt'],
    ],
    pdfs: [
      ['English', 'BambuTagger-TagBuddy-en.pdf'],
      ['Deutsch', 'BambuTagger-TagBuddy-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-TagBuddy', file: 'BambuTagger-TagBuddy.3mf' },
    ],
    firmware: [
      { key: 'default', label: 'Guition JC8048W550 (ESP32-S3)', chip: 'ESP32-S3', version: '2.1.6', manifest: 'firmware/tagbuddy.json', file: 'firmware/tagbuddy-2.1.6.bin' }
    ],
    flashNote: 'Die Firmware ist für das Guition JC8048W550 mit ESP32-S3-N16R8, 5″-Display und RC522 gebaut.'
  },
  {
    slug: 'bambuddy-p4',
    name: 'BamBuddy P4',
    fullName: 'BambuTagger-BamBuddy-P4',
    repo: 'BambuTagger-BamBuddy-P4',
    category: 'infra',
    categoryLabel: 'Bridges & Server',
    tagline: 'Bambuddy-Server nativ auf dem Waveshare ESP32-P4',
    short: 'Native ESP-IDF-Portierung des Bambuddy-Servers mit microSD, Ethernet, Wi-Fi 6 und React-Weboberfläche.',
    description: 'BambuTagger-BamBuddy-P4 portiert den Bambuddy-Server nativ nach C++/ESP-IDF für das Waveshare ESP32-P4-NANO-WIFI6-DB. SQLite-Datenbank, Archive, Bibliothek, Backups und die React-SPA liegen auf der microSD-Karte; Ethernet, Wi-Fi 6/Bluetooth 5 LE über ESP32-C5 und eine weitgehend kompatible Bambuddy-API machen den ESP32-P4 zum eigenständigen Server ohne Linux.',
    highlights: [
      'Native C++/ESP-IDF-Neuimplementierung statt Python/FastAPI auf Linux',
      'Persistenter Speicher auf microSD: SQLite, Archive, Bibliothek, Backups und SPA',
      'Waveshare ESP32-P4-NANO-WIFI6-DB mit 100-Mbit-Ethernet und Wi-Fi 6 über ESP32-C5',
      'Kompatible Bambuddy-HTTP-API, Datenmodell und React-Weboberfläche mit BambuTagger-Branding',
      'Host-Simulator mit Demo-Modus, Testsuite und Upstream-Sync-Werkzeugen'
    ],
    specs: [
      ['Hardware', 'Waveshare ESP32-P4-NANO-WIFI6-DB (ESP32-P4, 32 MB PSRAM, 16 MB Flash)'],
      ['Funk', 'ESP32-C5: Wi-Fi 6 (2,4/5 GHz) + Bluetooth 5 LE via ESP-Hosted'],
      ['Netzwerk', '100-Mbit-Ethernet (RJ45)'],
      ['Speicher', 'microSD (SDMMC 4-Bit) für SQLite, Archive, Bibliothek und SPA'],
      ['Software', 'Native C++ / ESP-IDF 5.5, React-SPA, Host-Simulator'],
      ['Lizenz', 'AGPL-3.0']
    ],
    chips: ['ESP32-P4', 'ESP-IDF', 'Bambuddy', 'Ethernet', 'microSD'],
    license: 'AGPL-3.0',
    hero: 'assets/screenshots/bambuddy-p4/mockup.png',
    gallery: [
      ['assets/screenshots/bambuddy-p4/simulation-overview.png', 'Web-UI-Simulation · Übersicht mit Board-, Speicher- und Auth-Status'],
      ['assets/screenshots/bambuddy-p4/simulation-full.png', 'Web-UI-Simulation · Vollständige Seite mit Demo-Login und API-Übersicht'],
      ['assets/screenshots/bambuddy-p4/mockup.png', 'Mockup · 3D-gedrucktes Gehäuse mit BambuTagger-Logo und BamBuddy-P4-Schriftzug']
    ],
    pdfs: [
      ['English', 'BambuTagger-BamBuddy-P4-en.pdf'],
      ['Deutsch', 'BambuTagger-BamBuddy-P4-de.pdf']
    ],
    models: [
      { label: 'BambuTagger-BamBuddy-P4', file: 'BambuTagger-BamBuddy-P4.3mf' },
    ],
    firmware: [],
    flashNote: 'Für BamBuddy-P4 ist noch keine öffentliche Firmware veröffentlicht. Der aktuelle Entwicklungsstand, die Build-Anleitung und der Host-Simulator stehen im GitHub-Repository.'
  }
];
