# BambuTagger-Web

Moderne Produktseite für alle BambuTagger-Projekte im Dark/Mint-Farbschema der BambuTagger-WebUIs.

## Funktionen

- Produktübersicht mit Suche und Kategorie-Filtern (Displays & Bedienung, RFID & Spulen, Bridges & Server)
- Eigene Produktseite pro Projekt mit Beschreibung, Highlights, technischen Daten und Screenshot-Galerie inklusive Lightbox
- PDF-Downloads (Deutsch/Englisch) direkt von GitHub, sofern im jeweiligen Repository vorhanden
- Link zum GitHub-Repository und zu den GitHub-Releases jedes Projekts
- Browser-Flasher auf Basis von [ESP Web Tools](https://esphome.github.io/esp-web-tools/) für alle Produkte mit veröffentlichter Firmware
- Mehrere Firmware-Varianten pro Produkt (z. B. Board-/Druckerauswahl bei SpoolBuddy, ESP32-PICO-D4/ESP32-S3 bei LabelBuddy oder ESP32-S3/ESP32-C3 bei GlowBuddy)
- Sprachumschaltung Deutsch/Englisch (Oberfläche, Produkttexte, Screenshots-Beschreibungen, Flasher-Hinweise und Rechtstexte); die Auswahl wird im Browser gespeichert
- Impressum und Haftungsausschluss unter `#/impressum` und `#/haftungsausschluss`
- Responsive Layout für Desktop, Tablet und Smartphone

## Projektstruktur

```text
index.html                     Single-Page-App (Hash-Routing)
404.html                       Weiterleitung auf die Startseite
assets/css/style.css           WebUI-Farbschema und Layout
assets/js/products.js          Produktdaten, Screenshots, PDF- und Firmware-Zuordnung
assets/js/app.js               Routing, Katalog, Produktseiten, Galerie, Flasher-Auswahl
assets/logo/                   BambuTagger-Logos und Favicons
assets/screenshots/            Screenshots und Hardware-Fotos je Produkt
firmware/*.bin                 Aktuelle Factory-Images der GitHub-Releases
firmware/*.json                ESP-Web-Tools-Manifeste
firmware/catalog.json          Übersicht der hinterlegten Firmware-Varianten inkl. SHA-256
.github/workflows/pages.yml    Automatisches Deployment auf GitHub Pages
```

## Lokal starten

Der Browser-Flasher benötigt Web Serial und funktioniert nur über `https://` oder `localhost`. Für lokale Tests:

```bash
python -m http.server 8080
```

Anschließend `http://localhost:8080/` in Chrome oder Edge öffnen.

## Browser-Flasher

Jede Produktseite mit Firmware lädt ein oder mehrere ESP-Web-Tools-Manifeste aus `firmware/`. Die Manifeste verweisen auf die lokal mitgelieferten Factory-Images im gleichen Verzeichnis. Beim Klick auf **Verbinden & flashen** wird das Board per USB angesprochen und das Image ab Adresse `0x0` geschrieben.

Für die Aufnahme neuer Firmware-Versionen:

1. Passende Factory-Images aus den jeweiligen GitHub-Releases herunterladen und in `firmware/` ablegen.
2. Manifest-Datei(en) in `firmware/` mit neuer Version und Dateipfad aktualisieren.
3. Einträge in `assets/js/products.js` (Version, Manifest- und Dateipfad) sowie ggf. `firmware/catalog.json` anpassen.

### Aktuell hinterlegte Firmware

| Produkt | Variante(n) | Release |
| --- | --- | --- |
| BambuTagger-TrayBuddy | ESP32 Dev Module | v1.3.4 |
| BambuTagger-ViewBuddy | Sunton ESP32-8048S043 | v1.4.2 |
| BambuTagger-DryBuddy | M5Stack Basic (ESP32) | v1.1.0 |
| BambuTagger-LinkBuddy | Seeed XIAO ESP32-S3 | v1.1.9 |
| BambuTagger-FaceBuddy | Panda Knomi (ESP32-WROVER) | v1.1.5 |
| BambuTagger-LabelBuddy | M5Stack Atom Lite (ESP32-PICO-D4), ESP32-S3 SuperMini | v1.5.0 |
| BambuTagger-ShelfBuddy | WT32-SC01 Plus | v1.1.1 |
| BambuTagger-SpoolBuddy | WT32-SC01 Plus, Panda Touch, Sunton ESP32-8048S043/8048S070 × Brother QL/Label Printer | v3.3.1 |
| BambuTagger-GlowBuddy | ESP32-S3, BIQU Panda Status (ESP32-C3) | v1.0.5 |
| BambuTagger-TagBuddy | Guition JC8048W550 (ESP32-S3) | v2.1.6 |


Die Firmware-Images und PDF-Dokumente stammen aus den jeweiligen BambuTagger-Repositories und stehen unter deren Lizenzen. Die Rechte an Logos, Screenshots und Dokumentationen liegen bei den jeweiligen Projekten.

## Lizenz

Dieses Projekt steht unter der **GNU Affero General Public License v3.0 (AGPL-3.0)** – siehe [LICENSE](LICENSE).

## Deployment

Ein Push auf `main` startet den Workflow **Deploy GitHub Pages** und veröffentlicht die Seite unter `https://vid-pro.github.io/BambuTagger-Web/`. GitHub Pages muss im Repository auf **Source: GitHub Actions** eingestellt sein.
