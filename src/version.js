/**
 * Zentrale Versionsnummer der HofKarte-PWA – eine einzige Quelle der
 * Wahrheit, damit sich auf einem Gerät nachvollziehen lässt, welcher
 * Stand installiert ist (z. B. für den Support: "welche Version hast
 * du?"). Wird angezeigt in der Einstellungen-Ansicht
 * (`views/einstellungen.js`) und im README auf der GitHub-Seite des
 * Repos.
 *
 * Unabhängig von `CACHE_VERSION` in `service-worker.js`: Letztere
 * steuert nur, wann der Service Worker seinen App-Shell-Cache
 * invalidiert (muss bei jeder inhaltlichen Änderung an gecachten
 * Dateien erhöht werden, siehe Vorgehensplan Phase 7). `APP_VERSION`
 * ist rein informativ für Menschen und wird nur bei für Reto/Familie
 * sichtbaren, nennenswerten Änderungen erhöht (einfaches Schema
 * `MAJOR.MINOR.PATCH`, kein strenges SemVer nötig für eine
 * Einzelhaushalt-App).
 *
 * Beim Erhöhen bitte auch im README (Abschnitt "Version"), im
 * Vorgehensplan und im Startbild in index.html (`.splash-version`)
 * nachziehen; der Smoke-Test prüft die Übereinstimmung.
 */
export const APP_VERSION = "2.1.1";

/**
 * Release Notes (neueste zuerst), angezeigt auf dem Einrichtungsbildschirm
 * (`views/setup.js`). Beim Erhöhen von APP_VERSION hier einen Eintrag
 * ergänzen (und die Tabelle im README nachziehen).
 */
export const RELEASE_NOTES = [
  {
    version: "2.1.1",
    datum: "2026-12-13",
    punkte: [
      "Wartung und Sicherheit: Bibliothek für die Verbindung zu Home Assistant aktualisiert (9.7.0 auf 9.10.0); keine neuen Funktionen.",
      "Home Assistant selbst sollte auf Version 2026.12.2 oder neuer sein (Sicherheitsupdate); die App ist davon nicht betroffen.",
    ],
  },
  {
    version: "2.1.0",
    datum: "2026-11-14",
    punkte: [
      "Neu: «Schild lesen». Foto vom Hofladen-Schild auswerten, direkt auf dem Gerät, ohne KI und ohne Upload; Vergleich wie bei «Angaben ergänzen».",
      "Öffnungszeiten schneller erfassen: Vorlagen, «Wie Vortag», auf alle Tage kopieren und Eingabe als Text.",
      "Sonderöffnungszeiten (Ferien, Feiertage) lassen sich jetzt im Editor bearbeiten.",
    ],
  },
  {
    version: "2.1.0-rc.1",
    datum: "2026-10-30",
    punkte: [
      "Release Candidate für 2.1.0: «Schild lesen» (Foto auswerten, ohne KI und ohne Upload), Öffnungszeiten schneller erfassen (Vorlagen, Kopieren, Texteingabe) und Sonderöffnungszeiten bearbeiten.",
      "Neu in der Dokumentation: Release Notes 2.1.0, Benutzerhandbuch und Changelog ergänzt.",
    ],
  },
  {
    version: "2.1.0-dev.4",
    datum: "2026-10-30",
    punkte: [
      "Neu: «Schild lesen». Ein Foto vom Hofladen-Schild wird direkt auf dem Gerät ausgewertet (ohne KI, ohne Upload). Zu finden unter «Erfassen» → «Schild lesen» (neuer Hofladen) und im Menü (⋯) eines Hofladens (ergänzen).",
      "Der Vergleich funktioniert wie bei «Angaben ergänzen»: Lücken sind vorgewählt, Abweichungen nie; Herkunft «Schild (Foto)». Der erkannte Text ist sichtbar und lässt sich korrigieren.",
    ],
  },
  {
    version: "2.1.0-dev.3",
    datum: "2026-10-30",
    punkte: [
      "Grundlage für das Lesen von Hofladen-Schildern: Texterkennung (OCR) direkt im Browser, ohne KI und ohne Upload. Die Dateien liegen lokal und werden erst bei der ersten Nutzung geladen; danach funktioniert die Erkennung auch offline. Noch ohne Bedienoberfläche (folgt in dev.4).",
    ],
  },
  {
    version: "2.1.0-dev.2",
    datum: "2026-10-30",
    punkte: [
      "Öffnungszeiten schneller erfassen: Vorlagen (Mo–Fr 8–12 / 14–18, Mo–Sa 8–18, Täglich 7–20), «Wie Vortag», «Auf alle Tage kopieren» und Eingabe als Text, z. B. «Mo-Fr 8-12, 14-18; Sa 8-12; So geschlossen» (Deutsch, Französisch, Italienisch, Englisch).",
    ],
  },
  {
    version: "2.1.0-dev.1",
    datum: "2026-10-30",
    punkte: [
      "Sonderöffnungszeiten (Ferien, Feiertage) lassen sich im Editor erfassen, ändern und löschen; mit Prüfung der Eingaben und Hinweis bei Überschneidungen.",
    ],
  },
  {
    version: "2.0.0",
    datum: "2026-10-25",
    punkte: [
      "Version 2.0.0: überarbeitete Oberfläche, Erfassen vor Ort, Webseite und OpenStreetMap, vier Sprachen, Route mit Wahl von Google Maps oder Apple Karten, Teilen, Suche in Liste und Karte, bessere Zugänglichkeit.",
      "Neu in der Dokumentation: Benutzerhandbuch, Changelog, Sicherheit und Release Notes (im Repository).",
      "Voraussetzung: HofKarte-HA ab 2026.10.1; für den Schalter «24h-Automat» ab 2026.10.2.",
    ],
  },
  {
    version: "2.0.0-rc.1",
    datum: "2026-10-24",
    punkte: [
      "Release Candidate für 2.0.0: Funktionsstand wie 2.0.0-dev.16, Dokumentation vervollständigt.",
    ],
  },
  {
    version: "2.0.0-dev.16",
    datum: "2026-10-17",
    punkte: [
      "Einstellungen → Navigation: Der Knopf «Route» öffnet wahlweise Google Maps oder Apple Karten, zentral für alle Hofläden. Standard: Apple Karten auf iPhone/iPad, sonst Google Maps.",
      "Die Masken bleiben unverändert (ein Knopf «Route»); auch «Auf der Karte öffnen» und die Routenvorschau folgen der Wahl.",
    ],
  },
  {
    version: "2.0.0-dev.15",
    datum: "2026-10-17",
    punkte: [
      "Neues Startbild: «HofKarte» als Titel, darunter das App-Icon und die Versionsnummer; unten bleibt «HofKarte wird geladen …» sichtbar.",
    ],
  },
  {
    version: "2.0.0-dev.14",
    datum: "2026-10-16",
    punkte: [
      "Karte: neue Suche oben auf der Karte. Treffer (Name, Beschreibung, Ort; auch ohne Akzente) erscheinen als Liste; ein Tipp zoomt auf den Hofladen und öffnet die Vorschau.",
      "«Alle Treffer zeigen» begrenzt die Karte auf die Treffer; ein Chip setzt die Suche zurück.",
      "Bedienung per Tastatur (Pfeiltasten, Enter, Escape) und Screenreader (Trefferzahl wird angesagt). Die Suche funktioniert auch offline.",
      "Die Zoom-Tasten der Karte sitzen jetzt unten rechts.",
    ],
  },
  {
    version: "2.0.0-dev.13",
    datum: "2026-10-16",
    punkte: [
      "Liste: Die Filter sitzen hinter einem Knopf «Filter» neben der Suche (mit Zähler). Die Auswahl klappt darunter auf und enthält auch die Sortierung.",
      "Aktive Filter erscheinen als kleine Chips unter der Suche und lassen sich mit einem Tipp entfernen; ohne aktive Filter entfällt die Zeile.",
    ],
  },
  {
    version: "2.0.0-dev.12",
    datum: "2026-10-16",
    punkte: [
      "Teilen: Im Menü ⋮ eines Hofladens «Teilen» (Name, Adresse, Öffnungszeiten, Kartenlink); ohne Teilen-Menü wird der Text kopiert.",
      "«Foto fehlt» als Marker in der Liste und im Detail, dazu der Filter «Ohne Foto».",
      "Offline-Anzeige nennt zusätzlich den Stand der Daten (z. B. «Stand 14:32»).",
      "Leer- und Fehlerzustände im neuen Design: «Noch keine Hofläden», «Keine Treffer» (mit Zurücksetzen), «Hofladen nicht gefunden».",
      "Entfernung in der Liste deutlicher dargestellt.",
      "Grosse Schrift: Die App folgt der Textgrösse des Geräts; Zeilen und Titel umbrechen, nichts läuft über den Rand.",
    ],
  },
  {
    version: "2.0.0-dev.11",
    datum: "2026-10-16",
    punkte: [
      "Neues Erscheinungsbild nach dem Entwurf «HofKarte PWA»: helle Grünton-Flächen, Karten mit feinem Rahmen, abgerundete Statuspillen (Punkt, Ring oder Strich), neue Tableiste.",
      "Liste: jeder Hofladen als eigene Karte mit grösserem Vorschaubild; Filter-Chips im Entwurfs-Stil.",
      "Detail und Bearbeiten: Gruppen mit Symbol-Kachel, Kurzinfo unter dem Titel und Vollständigkeits-Punkt; Schnellaktionen als weisse Kacheln.",
      "Dunkelmodus an die neuen Farben angepasst.",
    ],
  },
  {
    version: "2.0.0-dev.10",
    datum: "2026-10-16",
    punkte: [
      "Einstellungen → Sprache: Auswahl wieder als Dropdown (grösser), dazu ein Knopf «Zurücksetzen» (zurück auf Automatisch).",
      "Der Knopf «Zurücksetzen» bei der Markenfarbe ist jetzt als Knopf erkennbar und gross genug zum Tippen.",
    ],
  },
  {
    version: "2.0.0-dev.9",
    datum: "2026-10-15",
    punkte: [
      "Einstellungen: Die Sprache hat eine eigene Gruppe mit grossen Auswahlzeilen statt eines kleinen Menüs.",
      "Das Feld «Eigene Farbe» ist jetzt ein runder Farbpunkt (auf dem iPhone war es oval).",
    ],
  },
  {
    version: "2.0.0-dev.8",
    datum: "2026-10-15",
    punkte: [
      "Die App gibt es jetzt auf Deutsch, Französisch, Italienisch und Englisch (Einstellungen → Sprache; Standard ist die Browsersprache).",
      "24h-Automat: neuer Schalter bei den Öffnungszeiten (benötigt HofKarte-HA 2026.10.2).",
      "Adresse aus den Koordinaten ermitteln (OpenStreetMap, nur auf Tipp; nichts wird ohne Auswahl überschrieben).",
      "„Angaben ergänzen“ wahlweise mit OpenStreetMap statt (oder zusätzlich zu) der Webseite.",
      "Der Farbpunkt in den Einstellungen ist wieder rund.",
    ],
  },
  {
    version: "2.0.0-dev.7",
    datum: "2026-10-14",
    punkte: [
      "Zugänglichkeit: Fokus folgt Seiten- und Schrittwechseln, „Zum Inhalt“, sichtbarer Tastaturfokus, genau eine Hauptüberschrift pro Ansicht.",
      "Kontraste in Hell und Dunkel auf mindestens 4,5:1 angehoben (Gedämpft, Erfolg, Fehler).",
      "„Erweiterte Suche“ fragt den Standort nur noch auf Tipp („Mein Standort“).",
    ],
  },
  {
    version: "2.0.0-dev.6",
    datum: "2026-10-14",
    punkte: [
      "Liste: Filter-Chips „In der Nähe“, „Geöffnet“ und „Unvollständig“. Die Entfernung erscheint erst nach Tipp auf „In der Nähe“ (Standort nur im Speicher) und kann als Sortierung gewählt werden.",
      "Karte: Tipp auf einen Marker öffnet eine Vorschau mit Status, Heute-Zeiten, Route und Details; „Mein Standort“ nur auf Tipp; Marker mit Form (Kreis, Quadrat, Ring) statt nur Farbe; Filter „Nur geöffnet“.",
    ],
  },
  {
    version: "2.0.0-dev.5",
    datum: "2026-10-14",
    punkte: [
      "Erfassen „Von der Webseite“: Webadresse eintragen, auslesen, Angaben prüfen und ins Formular übernehmen (optional mit KI, nie vorgewählt).",
      "„Angaben ergänzen“ für bestehende Hofläden (im ⋮-Menü der Detailansicht): Vergleich Aktuell · Gefunden · Status. Lücken sind vorgewählt, Abweichungen nie, Listen werden ergänzt, KI-Vermutungen stehen getrennt. Gespeichert wird erst im Formular.",
    ],
  },
  {
    version: "2.0.0-dev.4",
    datum: "2026-10-14",
    punkte: [
      "Neuer Tab „Erfassen“ mit Einstieg und drei Wegen: Vor Ort, Von der Webseite, Von Hand („Erweiterte Suche“ bleibt erreichbar).",
      "Vor Ort: Standort nur auf Tipp (wird nie gespeichert), Umkreis 100/250/500 m, „Schon erfasst“ zuoberst, neue Treffer aus OpenStreetMap, „Keiner davon“.",
      "Schnellerfassung mit Name, Webseite, Standort und Foto; Warnung vor Doppelten; danach „Noch offen“ mit Sprung in die passende Gruppe. Ohne Verbindung: „Foto später ergänzen“.",
      "Update-Funktion: die App sucht selbst nach neuen Versionen und zeigt „Neue Version verfügbar“; in den Einstellungen „Nach Update suchen“ und „App zurücksetzen“ (Anmeldung bleibt erhalten).",
    ],
  },
  {
    version: "2.0.0-dev.3",
    datum: "2026-10-14",
    punkte: [
      "Bearbeiten neu: dieselben sieben Gruppen wie in der Detailansicht (Grunddaten, Adresse & Standort, Kontakt & Webseite, Öffnungszeiten, Angebote & Zahlungsarten, Bilder, Herkunft), mit Vollständigkeitspunkt, der sich beim Eingeben aktualisiert.",
      "Angebote als Chips mit Vorschlägen, Zahlungsarten als Schalter, Öffnungszeiten pro Wochentag mit „Auf Mo–Fr kopieren“, Bewertung mit „Zurücksetzen“.",
      "Feste Fussleiste mit „Ungespeichert“, Abbrechen fragt bei Änderungen zurück; fehlende oder ungültige Angaben öffnen die Gruppe und markieren das Feld.",
      "Leiste „Angaben automatisch ergänzen“ (Webseite, Hofladen finden).",
    ],
  },
  {
    version: "2.0.0-dev.2",
    datum: "2026-10-14",
    punkte: [
      "Detailansicht neu: Kopf mit Status und Bewertung, Schnellaktionen (Route, Anrufen, Webseite, E-Mail), Hinweis „Noch unvollständig“ mit Sprung zum Bearbeiten.",
      "Sieben Gruppen wie im Home-Assistant-Panel (Grunddaten, Adresse & Standort, Kontakt & Webseite, Öffnungszeiten, Angebote & Zahlungsarten, Bilder, Herkunft), einklappbar, mit Vollständigkeitspunkt und Kurzinfo; „Alle ausklappen“.",
      "Löschen liegt im ⋮-Menü und verlangt weiterhin eine Bestätigung.",
    ],
  },
  {
    version: "2.0.0-dev.1",
    datum: "2026-10-14",
    punkte: [
      "Entwicklungsstand der Überarbeitung 2.0.0: neues Grundgerüst der Oberfläche.",
      "App standardmässig in Grün; in den Einstellungen unter „Darstellung“ lässt sich die Markenfarbe pro Gerät wählen (Voreinstellungen oder eigene Farbe, Schrift bleibt gut lesbar).",
      "Eigene Symbole statt Emojis; der Öffnungsstatus zeigt zusätzlich zur Farbe eine Form.",
    ],
  },
  {
    version: "1.12.0",
    datum: "2026-10-09",
    punkte: [
      "Neu: „Hofladen finden“ unter „Neu“ – sucht Hofläden in der Nähe (OpenStreetMap, Standort des Geräts, max. 5 km), liest deren Website aus und übernimmt die gewählten Angaben samt Herkunft ins Formular (benötigt HofKarte-HA ab 2026.10.1 und Administratorrechte).",
      "Optional mit KI-Auswertung (nur wenn in Home Assistant eine AI-Task-Entität gewählt ist; nie vorausgewählt, Vermutungen werden getrennt und ungeprüft markiert).",
      "Detailansicht: „Herkunft der Angaben“.",
    ],
  },
  {
    version: "1.11.0",
    datum: "2026-10-06",
    punkte: [
      "Foto-Upload (Kamera/Fotobibliothek) läuft über die bestehende Home-Assistant-Verbindung und braucht kein CORS mehr (benötigt aktualisierte HofKarte-HA-Integration; sonst Fallback wie bisher).",
      "Karte: Schalter „Geschlossene ausblenden“ (wird pro Gerät gemerkt).",
    ],
  },
  {
    version: "1.10.0",
    datum: "2026-10-05",
    punkte: [
      "Suchfeld behält beim Tippen den Fokus; Eingaben im Editor gehen bei der automatischen Wiederverbindung nicht mehr verloren.",
      "Sicherheit: Inhalte aus Home Assistant werden durchgehend maskiert, Webseiten-Links nur noch mit http/https, Content-Security-Policy aktiv, https-Adresse für Home Assistant Pflicht.",
      "Karte und Verbindungsbibliothek liegen lokal in der App (kein CDN) – Kaltstart auch offline.",
      "Schneller: verkleinerte Vorschaubilder in Liste und Galerie, Fotos werden vor dem Upload verkleinert.",
    ],
  },
  {
    version: "1.9.0",
    datum: "2026-10-05",
    punkte: [
      "Einstellungen: Umkreis für „Hofläden in der Nähe“ einstellbar (neue Gruppe ganz oben).",
      "Standard-Umkreis neu 500 Meter (bisher 1000).",
    ],
  },
  {
    version: "1.8.2",
    datum: "2026-10-05",
    punkte: ["Detailansicht: Öffnungszeiten sind einklappbar und zeigen eingeklappt die heutigen Zeiten."],
  },
  {
    version: "1.8.1",
    datum: "2026-10-05",
    punkte: ["Detailansicht: „Auf der Karte öffnen“ öffnet jetzt Google Maps."],
  },
  {
    version: "1.8.0",
    datum: "2026-10-05",
    punkte: [
      "Einstellungen neu geordnet: Verbindung, Token ändern, Abmelden, Version (nur die Nummer).",
      "Liste: „Hofläden in der Nähe“ ist einklappbar und standardmässig eingeklappt.",
      "Einrichtungsbildschirm zeigt Versionsnummer und Release Notes.",
    ],
  },
  {
    version: "1.7.0",
    datum: "2026-10-05",
    punkte: [
      "iOS-Optik: System-Schrift und -Farben, Dark Mode, Large Title, Blur-Leisten, Tab-Icons.",
      "Gruppierte Listen und Formulare, Seitenübergänge, Swipe-back.",
    ],
  },
  {
    version: "1.6.0",
    datum: "2026-10-05",
    punkte: [
      "Versionskonflikte erkennen: Konfliktansicht mit „Meine Version übernehmen“ / „Server-Version übernehmen“.",
    ],
  },
  {
    version: "1.5.0",
    datum: "2026-10-04",
    punkte: ["Versionsanzeige in den Einstellungen."],
  },
  {
    version: "1.4.0",
    datum: "2026-10-04",
    punkte: ["Automatische Smoke-Tests (Playwright) und CI-Workflow."],
  },
  {
    version: "1.3.0",
    datum: "2026-10-04",
    punkte: ["Bedienbarkeit: grössere Touch-Flächen, „Bewegung reduzieren“, Beschriftungen für VoiceOver."],
  },
  {
    version: "1.2.0",
    datum: "2026-10-04",
    punkte: ["Offline-Betrieb: Anlegen, Ändern und Löschen auch ohne Verbindung, automatische Synchronisation."],
  },
  {
    version: "1.1.0",
    datum: "2026-10-04",
    punkte: ["Neue Oberfläche mit Einstellungen, neues Icon, Foto-Upload."],
  },
  {
    version: "1.0.0",
    datum: "2026-10-02",
    punkte: ["Erster produktiver Stand: Liste, Karte, Detail, Editor, Anbindung an Home Assistant."],
  },
];
