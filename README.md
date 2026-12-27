# BASOLA 3.0 · Astro 7.5.3

## Vorschau auf dem eigenen Rechner
START.cmd unter Windows doppelklicken oder im Projektordner `node Vorschau.mjs` starten. Die angezeigte Adresse im Browser öffnen. Zum Beenden Strg+C. Der Server lauscht nur lokal und zeigt den mitgelieferten Stand in dist. Die HTML-Datei nicht per Doppelklick öffnen.

## Weiterentwickeln
Mit Node.js ab 22.23.4 und npm ab 9.6.5 im Projektordner unter Windows `npm.cmd ci --include=optional` ausführen und danach `npm.cmd run dev`. npm ci installiert die Abhängigkeiten anhand des Lockfiles neu. Nach Änderungen aktualisiert `npm.cmd run build` den Ordner dist. Auf macOS und Linux npm statt npm.cmd verwenden.

Die Hauptseiten teilen sich src/components/Home.astro. Inhalte stehen in src/i18n/de.json, en.json und es.json. Profile in src/components/Team.astro, Nachrichten in src/content/news, Layout in src/layouts/BaseLayout.astro, Gestaltung in src/styles/site.css, Interaktionen in src/main.ts. Die Schriftdateien liegen samt Lizenzen in public/fonts. Die historischen Artikel sind aus dem früheren Projekt übernommen. Die Bildstrecke im Artikel iTwin4Good erscheint jetzt als Galerie.

## Vor Veröffentlichung
- Das Kontaktformular sendet bei tatsächlichem Absenden auch lokal an FormSubmit. Zustellung, Aktivierung und Datenschutzhinweise mit dem Team prüfen. Keine echten Testmails wurden versendet.
- Die spanische Datenschutzseite verweist wie im alten Projekt auf die englische Fassung. Impressum, Datenschutz, Bildrechte, Mitgliedschaften, ältere Nachrichten und Projektstand redaktionell prüfen. Partnerlogos sind bis zur Freigabe ausgeblendet.
- Nur dist als Website verwenden. Keine Zugangsdaten, Projektarchive oder Sicherungsordner hochladen. Für geänderte Seitenpfade auch public/sitemap.xml aktualisieren.

## Anlage und Animationen
Die Prozessgrafik ist ein vereinfachtes Funktionsschema der geplanten Anlage. Ihre Einzelteile sind in src/components/Plant.astro gezeichnet. Process.astro verbindet sie mit den fünf Texten der jeweiligen Sprache. Layout und Bewegung stehen in src/styles/process.css, die Scrollposition und die direkte Auswahl in src/process.ts. Bei reduziertem Bewegungswunsch oder wenig Platz stehen die fünf Tasten ohne Fixierung zur Verfügung. Ohne JavaScript bleiben alle Erklärungen sichtbar.

Die News nutzen src/content.config.ts und den Markdown-Loader von Astro. Lokale Bilder aus src/assets werden beim Build für verschiedene Bildschirmbreiten erzeugt. Die Startseite benötigt keinen externen Animationsdienst. Native Seitenübergänge funktionieren in Browsern mit entsprechender Unterstützung. Die anderen Browser navigieren regulär.

## Installation
Plattformspezifische Pakete für den Compiler und die Bildoptimierung werden von npm automatisch ausgewählt. Optionale Abhängigkeiten einschließen. Das mitgelieferte dist ist eine fertige Momentaufnahme. Bei Quellcodeänderungen immer neu bauen. Sprach- und Seitenpfade entsprechen Version 2.0.
