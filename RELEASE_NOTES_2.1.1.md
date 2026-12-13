# HofKarte-PWA 2.1.1

Wartungs- und Sicherheitsrelease. **Keine neuen Funktionen**; Bedienung und
Daten bleiben unverändert.

## Sicherheit

- Am 10.12.2026 wurden kritische Schwachstellen in der Python-Bibliothek
  `orjson` veröffentlicht. Home Assistant 2026.12.1 und älter sind betroffen,
  behoben in **2026.12.2**. Die PWA selbst ist nicht betroffen; sie ist aber ein
  Client deiner Home-Assistant-Instanz, bitte diese aktualisieren (HofKarte-HA
  2026.12.0 verlangt diese Version).
- Prüfung der PWA (Maskierung von Texten, Content-Security-Policy, Service
  Worker, Token-Ablage, Fremdadressen, Links): keine neuen Schwachstellen.

## Wartung

- `home-assistant-js-websocket` von 9.7.0 auf 9.10.0 aktualisiert (neue Datei
  `states.js` im Offline-Cache). Leaflet 1.9.4 und tesseract.js 7.0.0 sind
  aktuell.
- Ein versehentlich eingechecktes `node_modules`-Symlink wurde aus dem
  Repository und den ZIP-Dateien entfernt (`.gitignore` angepasst).
- Neuer Hygiene-Test (`tests/hygiene-test.mjs`): keine Symlinks, strenge
  Content-Security-Policy, kein CDN, Offline-Liste vollständig.
- Dependabot für GitHub-Aktionen und npm; Deploy-Workflow ohne den
  Diagnose-Schritt.
- Playwright-Mindestversion in `package.json` auf 1.63 angehoben.

## Hinweise zum Update

- Die App aktualisiert sich selbst (neue Cache-Version `hofkarte-pwa-v40`);
  ein Neustart der App genügt. Home Assistant zuerst auf 2026.12.2 oder neuer
  bringen, dann HofKarte-HA 2026.12.0.

## Bekannte Einschränkungen

- Wie bei 2.1.0: Dynamic Type, VoiceOver, Teilen-Dialog, Apple-Karten-Link und
  Startbild nur automatisiert geprüft; Übersetzungen FR/IT/EN nicht von
  Muttersprachlern geprüft.
- Die neue Bibliotheksversion wurde im Browser-Test mit dem Stub für Home
  Assistant geprüft, nicht gegen eine echte Instanz.
