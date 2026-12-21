# ICT Toolbox

Eine kostenlose, lokal ausführbare ICT-Werkzeugbox von Multimedia Zauber. Kein Server, kein Benutzerkonto, keine externen Bibliotheken und keine API erforderlich. Die Oberfläche ist auf Deutsch und Englisch verfügbar.

## Starten / Getting started

1. Lade das Repository als ZIP herunter (Code → Download ZIP) und entpacke es.
2. Öffne `index.html` in einem aktuellen Browser (Chrome, Edge, Firefox oder Safari). Die drei Dateien `styles.css`, `core.js` und `app.js` müssen im selben Ordner bleiben.
3. Wähle links das Werkzeug. Beispiel lädt Testdaten, Leeren entfernt die Eingaben. Änderungen erfordern eine erneute Berechnung. Ergebnisse lassen sich kopieren.

Alternativ: `python3 -m http.server 8000` im Projektordner starten und `http://localhost:8000` öffnen.
Für Webhosting genügt es, die vier Anwendungsdateien in ein statisches HTTPS-Webverzeichnis hochzuladen. GitHub Pages kann optional manuell über die Repository-Einstellungen aus dem Hauptbranch aktiviert werden.

## Werkzeuge / Tools

| Werkzeug | Umfang |
|---|---|
| Zahlensysteme / Number systems | Exakte Ganzzahlen mit BigInt (max. 256 Eingabeziffern), Binär/Oktal/Dezimal/Hex, Division mit Rest |
| ASCII | 7-Bit-ASCII (0–127), Text ↔ Codes in vier Basen, filterbare vollständige Tabelle |
| Bit & Byte | Bit, Byte, kB–TB, KiB–TiB; Dezimal- und Binärpräfixe, auf 18 Nachkommastellen gerundet |
| IPv4 Subnetze | CIDR /0–/32, Subnetz- und Wildcard-Maske, Broadcast, Hostbereich, binäre Darstellung; /31 Punkt-zu-Punkt, /32 Einzeladresse |
| Base64 | UTF-8-Text ↔ Standard-Base64 und Base64URL; ungültige Eingaben werden abgelehnt |
| Prüfsummen / Checksums | SHA-256, SHA-512, SHA-384, SHA-1 und CRC32 für Text oder Dateien bis 100 MiB, Vergleich mit erwartetem Hex-Wert |

### Beispiele

- Dezimal 42 → Binär 101010, Oktal 52, Hex 2A.
- ASCII `ABC` → Dezimal `65 66 67`.
- 1 MiB = 1 048 576 Byte; 1 MB = 1 000 000 Byte.
- 192.168.1.42/24 → Netzwerk 192.168.1.0, Broadcast 192.168.1.255, 254 nutzbare Adressen.
- Base64 `hello` → `aGVsbG8=`.
- SHA-256 von `abc` → `ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad`.

## Datenschutz und Grenzen / Privacy and limits

- Berechnungen und Dateiverarbeitung erfolgen ausschliesslich im Browser. Keine Netzwerkabfragen oder Uploads. Nur Sprach- und Design-Einstellungen können im lokalen Browserspeicher gespeichert werden. Eingaben werden nicht dauerhaft gespeichert.
- SHA verwendet die eingebaute Web Crypto API, die HTTPS, localhost oder einen vom Browser unterstützten lokalen Dateikontext voraussetzt. CRC32 ist auch ohne Web Crypto verfügbar.
- SHA-1 und CRC32 sind nicht für sicherheitskritische Authentizitätsnachweise vorgesehen. Eine Prüfsumme allein belegt keine vertrauenswürdige Herkunft.
- Base64 ist keine Verschlüsselung. Der Base64-Decoder verarbeitet ausschliesslich UTF-8-Text, nicht Binärdateien.
- Das Programm rechnet IPv4, nicht IPv6. Es scannt keine Netzwerke.
- Dateien bis 100 MiB werden im Arbeitsspeicher gehasht; auf Geräten mit wenig Arbeitsspeicher kann die Verarbeitung scheitern.
- Webversionen benötigen Internet für den ersten Abruf; für garantierte Offline-Nutzung die ZIP-Version lokal verwenden.

## Development / Tests

Node.js 20 oder neuer genügt; es sind keine npm-Abhängigkeiten notwendig.

```sh
npm run check
npm test
```

`core.js` enthält die unabhängig testbare Berechnungslogik, `app.js` die Bedienoberfläche und Übersetzungen, `styles.css` das responsive Design. Die Tests verwenden den integrierten Node-Test-Runner.

## Version

1.0.0 — erste unabhängige Veröffentlichung.

### Oberflächentest / Browser smoke test

Optional mit Python 3.12 und Playwright:

```sh
python -m pip install playwright==1.52.0
python -m playwright install chromium
python tests/ui_test.py
```

Prüft alle sechs Werkzeuge in Chromium, ungültige Eingaben, eine echte Testdatei, Sprachwechsel, Hellmodus und mobile Ansichten. Der Test wird zusätzlich per GitHub Actions ausgeführt.
