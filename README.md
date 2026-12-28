# BASOLA 4.1.1

Vollständiges Astro-Projekt mit deutschem, englischem und spanischem Auftritt. Die Auslieferung bleibt statisch. Die ZIP enthält das Sammelupdate und die Korrektur des News-Rücklinks.

## Vor dem Austausch

Für die lokale Vorschau im entpackten Ordner unter Windows START.cmd doppelklicken. Das Skript verwendet Node.js und den mitgelieferten Stand in dist. Es veröffentlicht nichts. Nach Quelltextänderungen zuerst neu bauen.

1. In VS Code den Server mit Strg+C beenden. Im Terminal mit git branch --show-current und git status --short den Branch redesign_1.0 und eigene Änderungen prüfen.
2. Insbesondere ungespeicherte oder noch nicht versionierte eigene Dateien sichern. Den bisherigen Projektstand außerhalb des Repositories kopieren. Für die Sicherung reichen die Quellen, Konfiguration und eigenen Dateien. node_modules, .astro und dist werden neu erstellt.
3. Im bestehenden Projekt die bisherigen Ordner src und public nach der Sicherung durch die gleichnamigen Ordner aus der ZIP ersetzen. Nur zusammenführen kann alte Dateien hinterlassen, insbesondere public/sitemap.xml. Version 4.1 erzeugt diese Datei aus src/pages/sitemap.xml.ts.
4. Den Ordner tests hinzufügen. Falls bereits eigene Tests existieren, diese behalten und nur die beiden mitgelieferten Dateien hinzufügen.
5. package.json, package-lock.json, astro.config.mjs, wrangler.jsonc, README.md, START.cmd und Vorschau.mjs aus dem Paket übernehmen. Eigene Anpassungen an Hosting, Domain und Konfiguration vorher abgleichen. .git, .gitignore, context, .vscode, .env-Dateien und alle sonstigen lokalen Dateien behalten. Die .gitignore im Paket ist nur für ein neues Projekt.
6. Den Ordner dist aus der ZIP für die direkte Vorschau benutzen, im bestehenden Projekt nicht übernehmen. Alte .astro und dist können bei gestopptem Server entfernt werden. npm ci ersetzt node_modules selbst.
7. Im Projektstamm in PowerShell ausführen.

```powershell
npm.cmd ci --include=optional
npm.cmd run build
npm.cmd test
npm.cmd run dev
```

Die im Terminal ausgegebene Adresse aufrufen. Vor einem Commit git status --short prüfen. Kein automatischer Upload. Keine weiteren ZIP-Updates erforderlich.

## Inhalte und Betrieb

- Node 26.15.1, npm 11.21.3 und Astro 7.5.3 sind der geprüfte Stand. Das Lockfile gehört zu package.json. Abhängigkeitsvorgaben für SVGO beim nächsten Upgrade erneut prüfen.
- News liegen in src/content/news. Je Sprache eine Datei anlegen. Beispiel YYYY-MM-DD-thema.md, YYYY-MM-DD-thema-en.md, YYYY-MM-DD-thema-es.md. Identischen Stamm und die passende lang-Angabe verwenden. Alle drei Varianten zusammen veröffentlichen. Das Feld date ist eine Zeichenkette im Format YYYY-MM-DD. Mit draft: true ausblenden. Mit milestone: true zusätzlich unter Projektfortschritt aufführen. partner: EWS erzeugt den Verweis auf den Förderbereich. Bestehende Sonnencent-Dateien als Vorlage verwenden. Nach jedem Build prüft npm test auch die Sprachlinks.
- Texte in src/i18n und src/labels.ts. Team und Partner in src/components/Team.astro und Partners.astro. Archivhinweis für Beiträge vor 2026 in src/pages/news/[slug].astro.
- Die interaktive Karte nutzt lokal vereinfachte Ländergrenzen von Natural Earth 1:50m, Admin 0 Countries (https://www.naturalearthdata.com/). Der Seeweg ist illustrativ, die Anlage ein räumliches Funktionsschema. Die Karte lädt keine externen Dienste.
- Seitenwechsel nutzen native View Transitions in unterstützenden Browsern. Andere Browser verwenden normale Links. Bei reduzierter Bewegung oder wenig Platz sind die Anlagenphasen manuell auswählbar.
- Formularversand über den bisherigen Dienst FormSubmit. _next führt auf die konfigurierte Produktionsdomain basola.de zurück. ?sent=1 zeigt die Rückkehransicht, keinen unabhängigen Zustellnachweis. Vor dem Veröffentlichen Zustellung, Empfängerfreischaltung und Rechtstexte überprüfen. Der spanische Datenschutztext ist eine Kurzfassung mit Verweisen auf die ausführlichen Fassungen.
- Deployment wie bisher aus dist. Keine neue Datenbank oder Karten-API.

## Tests

npm test nach dem Build prüft Seiten, lokale Medien, Links, Sprungmarken und Sitemap. Für den zusätzlichen Browsertest sind Python 3, Playwright und Chromium nötig. Diese Werkzeuge sind für den normalen Betrieb nicht erforderlich.

```powershell
python -m pip install playwright
python -m playwright install chromium
npm.cmd run test:browser
```

Der Browsertest startet nur einen temporären lokalen Server und blockiert externe HTTPS-Aufrufe. Er sendet keine Formulardaten.

## 4.1 – Technik für Laborpartner

Die Startseite behält fünf Schritte. In Schritt 4 zeigt die gestrichelte Leitung den Weg eines Teils des nicht kondensierten Gases zur externen Heizung. Das Schema ist eine Illustration, kein CAD-Modell oder Rohrleitungsplan. Der Brenner ergänzt die elektrische Heizung. Überschussgas und Bilanzgrenzen sind im Laborbereich erläutert.

- /lab/, /en/lab/ und /es/lab/ können direkt verlinkt werden. Der Link zur Prozessgrafik führt zu Schritt 4. Die Anfrage führt zum Formular mit der Kategorie Zusammenarbeit.
- Die Labortexte stehen in src/lab.ts. Die Messgrößen sind Vorschläge zur Abstimmung, keine freigegebene Prüfvorschrift. Projektwerte sind nicht als gemessene Leistung veröffentlicht.
- Unter Technik im Detail lädt der PDF-Link das jeweilige Datenblatt direkt herunter. Das gilt auch bei geschlossenen Fachabschnitten.

## Datenblätter automatisch aktualisieren

Astro erzeugt bei jedem Build drei statische Dateien unter dist/downloads/ mit den Namen BASOLA-DE.pdf, BASOLA-EN.pdf und BASOLA-ES.pdf. Dafür ist weder ein Browser noch eine manuelle PDF-Erstellung nötig. npm run dev erzeugt die PDFs beim Aufruf. START.cmd zeigt den zuletzt gebauten Stand.

1. Texte in src/lab.ts je Sprache pflegen. Die Überschriften stehen in src/i18n. Die Übersetzungen werden redaktionell gepflegt.
2. npm.cmd run build und npm.cmd test ausführen. Die Versionsnummer stammt aus package.json, der Stand vom Buildtag in der Zeitzone Europe/Berlin. Die Grafik wird direkt aus Plant.astro gerendert.
3. Das gesamte Verzeichnis dist einschließlich downloads bereitstellen. Dateien darin werden beim nächsten Build neu erzeugt. Keine PDF-Kopien nach public legen.

Layout in src/sheet.ts, Erzeugung in src/pages/downloads/[name].pdf.ts. Aktuell zwei A4-Seiten pro Sprache. Nach längeren Textänderungen die Seitenumbrüche kontrollieren.
- Mitgeliefert sind weder interne Kalkulationen noch Original-CAD-Dateien. Die Website erfordert keinen neuen externen Dienst.
