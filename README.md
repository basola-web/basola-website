# BASOLA 25.0 · Sprachfassung

FormSubmit und direkte E-Mail verwenden basola@karlsruhe.enactus.team. Die Weiterleitung wird im Verein verwaltet. Vor Freigabe den tatsächlichen Empfang prüfen.

Anschrift gemäß BASOLA-Impressum und Vereinsdatenschutz. Vorstand gemäß Registermeldung vom 30.11.2026 bei CompanyHouse. Vertretungsregelung mit aktuellem Auszug prüfen. Zentrale Daten in src/components/Legal.astro, Texte in src/legal.ts. Stand 30.12.2026.

Vor Freigabe mit dem Verein prüfen
- Erreichbarkeit an der Ludwig-Wilhelm-Straße 18 und Zuständigkeit von Emeric Hahner für BASOLA, da die öffentlichen Seiten abweichen. Datenschutzkontakt dsb@karlsruhe.enactus.team bestätigen.
- Cloudflare Pages (Free) mit Web Analytics. Vor Freigabe Vertragspartner, Protokollfristen, Analysekonfiguration, Einwilligungsbedarf einschließlich § 25 TDDDG, Mailanbieter, Löschpraxis und Rechtsgrundlagen bestätigen. Der Entwurf setzt für die Reichweitenmessung eine tragfähige Interessenabwägung voraus. Falls eine Einwilligung nötig ist, automatische Einbindung vor Veröffentlichung deaktivieren und erst nach Zustimmung messen.
- FormSubmit mit _captcha=false und unsichtbarem Feld _honey. Das Feld muss bei normalen Anfragen leer bleiben. Bei Verdacht auf Spam kann FormSubmit die Weiterleitung unterdrücken. Rollen, ggf. Verträge zur Auftragsverarbeitung, Empfängerländer und Garantien bei Übermittlungen außerhalb des EWR klären. Die 30 Tage gelten laut FormSubmit für dessen Formulararchiv. Keine echte Nachricht im Test verschickt.

Quellen
- https://basola.de/de/impressum/
- https://enactus-karlsruhe.de/de/imprint
- https://enactus-karlsruhe.de/de/data-privacy
- https://formsubmit.co/help
- https://formsubmit.co/privacy.pdf
- https://formsubmit.co/documentation
- https://www.cloudflare.com/cloudflare-customer-dpa/

Die Spendenübersicht und die vier Projektblätter beziehen ihre Finanzierungsangaben aus budget in src/i18n/*.json. Die zugesagte EWS-Förderung ist in den 34.000 € enthalten. tests/oil23.py prüft den senkrechten Ölstrom am Schlauch, mit GL16=1 auch in WebGL.

Navigation und Kontakt sind in allen vier Sprachen zusammengeführt. #mitmachen bleibt als altes Sprungziel erhalten. Themen und Name sind freiwillig. Spenden führen zum BASOLA-Projekt von Enactus Karlsruhe auf betterplace (src/donation.ts). Die Bauteilansichten dienen nur der Illustration und beeinflussen weder Spendenlink noch Kontaktformular. Beim Themenwechsel bleibt die Nachricht erhalten. Vor der Veröffentlichung den Empfang über die interne Weiterleitung testen. Die LinkedIn-Vorschau nutzt /assets/basola-share22.jpg und die in astro.config.mjs eingetragene öffentliche Domain. Die Bilddatei erscheint nur in der Linkvorschau.

Unter Windows öffnet START.cmd mit Node.js 24 LTS die Vorschau. Für die Entwicklung npm ci und npm run dev verwenden. Für die Veröffentlichung den Inhalt von dist verwenden. Nach Änderungen npm run build und npm test ausführen. tests/contact22.py prüft Navigation und Formular ohne Nachrichtenversand mit Python, Playwright und Chromium.

## Frühere Versionen

# BASOLA 21.3

Im Kontaktbereich und am Seitenende übernimmt der Browser das Scrollen. Figur, Tank und Schlauch folgen ausschließlich der Neigung des Bootes relativ zum Bildschirm.

Olbers Aussage ist ausschließlich im freiwilligen Video mit Untertiteln zu hören und zu lesen. Die Vorschau „Eine Stimme aus Ladrilleros“ zeigt ein Standbild aus dem Video. Beim Übergang zum Öl richtet sich das Glas am Auslass der Anlage aus. Der anschließende Küstenabschnitt verbindet Ladrilleros und Nuquí in einer Szene.

Unter `/#foerdern` stehen die Förderansicht und das Projektblatt. Alle vier Sprachfassungen verwenden die in der Projektmeldung bestätigte Förderzusage. Der Finanzierungsstand ist öffentlich. Spenden werden über betterplace abgewickelt. Die Detailbilder in public/support/part*.webp sind Ansichten der Baugruppen 03_Reactor, 04_Condenser und 05_Receiver aus public/models/BASOLA-Anlage.glb. Bei Modelländerungen die drei Ansichten aktualisieren. src/brief21.ts erstellt die Projektblätter beim Build.

Olbers Interview aus Ladrilleros öffnet sich über eine Schaltfläche beim Abschnitt „Warum BASOLA?“. Quelle ist IMG_5051.MP4, Ausschnitt ab 0,85 Sekunden, mit Originalton und vier Untertitelspuren. Beim Hosting .vtt als text/vtt ausliefern. Vor dem Veröffentlichen die Freigabe für Bild, Stimme und Übersetzungen bestätigen. Die folgenden älteren Versionsnotizen sind historisch.

Die Kamera folgt dem Kunststoffstück durch die Stirntür zum Förderband. Für die Nahansichten wird die Containerhülle ausgeblendet. Das Kunststoffstück bewegt sich auf einer abgestimmten Bahn vom Wasser zum Strand. Die Figur erscheint beim Team und dreht sich vor dem Seitenende um und führt die Zapfpistole zum Tank des Außenbordmotors am Heck. Das ist eine Zukunftsvision. Die Kraftstoffeignung ist noch offen. Bei „Technik einbringen“ zeichnet sich die Anlage in der Desktopvorschau von links nach rechts ab. Die Laborseite führt mit dem Pfeil zur vorherigen internen Seite zurück. Bei Direkteinstieg öffnet der Pfeil die Startseite der gewählten Sprache.

## Kontakt und Förderung

Für einen Aufruf an Förderer die eigene Website-Adresse mit `/?topic=funding#contact` ergänzen. Für Labore gibt es `/?topic=lab#contact`. Beide Links wählen das Thema vor. Das Formular schickt eine Anfrage und löst keine Zahlung aus. Bei Social-Media-Beiträgen kann auch direkt auf `/#fortschritt` verlinkt werden. Der Abschnitt zeigt den Entwicklungsstand und die Verwendung möglicher Spenden. Die Meilensteine unter `/news/#meilensteine` laufen vom ältesten zum neuesten Eintrag.

Vor der Veröffentlichung den externen Formularversand mit einer eigenen Testnachricht bestätigen. Eine echte Zustellung lässt sich nur über das Zielpostfach nachweisen.

## Start

Unter Windows die ZIP vollständig in einen neuen Ordner entpacken. Mit Node.js 24 LTS öffnet START.cmd die fertige Vorschau aus dist im Browser. Dafür ist keine Paketinstallation nötig. Alternativ im Projektordner `node Vorschau.mjs` ausführen und die angezeigte Adresse öffnen.

Für die Entwicklung `npm ci`, dann `npm run dev` verwenden. Unter Windows erledigt ENTWICKLUNG.cmd die Einrichtung beim ersten Start. Nach Änderungen aktualisiert `npm run build` den Ordner dist einschließlich der vier technischen Datenblätter und vier Projektblätter.

## Inhalt und Animation

Die vier Sprachversionen verwenden src/i18n. Die Pilotanlage ist geplant. Die Eignung des Öls für Bootsmotoren ist offen. Der Lichtverlauf zum Boot veranschaulicht diese Frage. Die Förderzusage stammt aus der Meldung vom 11. Dezember 2026.

- src/machine.ts und src/world.ts liefern die Position des modellierten Probenventils. Die Darstellung ist schematisch und ergänzt den vorhandenen Entwurf. Die separat angebotene GLB-Datei bleibt unverändert.
- src/transfer20.ts führt den Tropfen zum Glas. src/pour20.ts steuert Glas, Flüssigkeitsspiegel und Lichtspur. Mit aktivierter Bewegungsreduktion bleibt das Glas stehen.
- Die Website braucht für die interaktive 3D-Ansicht WebGL 2. Andernfalls bleiben die 2D-Zeichnung, Karte und das kleine Boot nutzbar.

## Prüfen

Nach dem Build prüft `npm test` die statischen Seiten, Links, PDF-Dateien und Modelldaten. Für die optionalen Browsertests werden Python, Playwright und Chromium benötigt. BASOLA_BROWSER kann auf eine lokale Chromium-Installation zeigen.

- `python tests/browser.py` prüft die Navigation und Bedienelemente ohne Nachrichten zu senden.
- `python tests/transfer20.py` prüft die Positionen am Auslass und im Glas.
- `python tests/pour20.py` prüft das Kippen des Glases und die Übergabe an das Boot.
- Für die beiden letzten Tests aktiviert die Umgebungsvariable GL16=1 den WebGL-Test mit Software-Rendering.

Die folgenden Versionsnotizen und ältere nummerierte Prüfskripte beschreiben frühere Fassungen. Einige dort erwähnte Abschnitte wurden inzwischen zusammengeführt oder entfernt.

# BASOLA 19.2

Das Bootsvideo läuft bereits unter dem Intro an. Die Ölprobe begleitet den Übergang von der Anlage zu den Projektzielen ohne zusätzliche Scrollpause. Alle Themen auf der Technikseite verwenden dieselbe Spalte.

## BASOLA 19.1

Beim Neustart öffnet sich die Startseite mit dem Intro. Der Rücksprung vom Technikbereich gilt einmalig. Die Modellbeschriftung bleibt bei allen Schritten gleich. Die Küstenszene enthält keine Mengenannahme.

Das Plastikfragment endet am Förderband. Der Menüpunkt Aktuelles bündelt Projektstand, nächste Schritte und alle vier Meldungen. Olbers stummes Porträt lässt sich per Tipp starten und pausieren.

## BASOLA 19.0

Die Küstenszene besteht aus dem Zitat und der Begründung für die kleine Anlage. Die Ziele folgen auf die Ölprobe. Drei Meilensteine führen zum vollständigen Archiv. Nach dem Team folgen die Möglichkeiten zur Mitarbeit und das Formular.

Für die lokale Vorschau unter Windows START.cmd öffnen. Für Änderungen Node.js 24 verwenden, npm ci und npm run build ausführen. npm test prüft den Build. Für die optionalen Browsertests werden Python, Playwright und Chromium benötigt. Alte Tests mit Versionsnummern dokumentieren frühere Seitenstände.

## BASOLA 18.3

## Übergang vom Intro zur Startseite

- Startbild und Scrollszene verwenden von Anfang an dieselbe Höhe. Die Seite lädt beide Schriften vor. Das Video lädt während des Intros vor und startet stumm mit der Freigabe des Startbilds, sofern der Browser es erlaubt.
- Bei wiederholten Bildaussetzern blendet das Zeichen sanft aus. Bei flüssiger Darstellung öffnet es sich wie gewohnt zur Küste.
- src/afterOpening.ts koordiniert den Start der 3D-Karte und des Wassers. Die Ersatzgrafik bleibt bis zum ersten gerenderten Bild sichtbar. Die Höhe der Wasserlinie entspricht am Anfang der Ersatzgrafik.
- Nach dem Build misst python tests/start183.py die Positionen von Titel und Bedienelementen in Chromium. Für den Durchlauf mit Software-WebGL die Umgebungsvariable GL16 auf 1 setzen.

## Version 18.2

## Kürzere zweite Seitenhälfte

- „Was als Nächstes ansteht“ steht unter dem Ziel der Pilotanlage in Nuquí. Die drei aufklappbaren Schritte verwenden die bisherigen Inhalte zu Kunststoffauswahl, Labor und Betrieb. Der direkte Link #fragen bleibt gültig.
- Die drei Ziele laufen als kurzer Bildwechsel mit dem normalen Scrollen durch. Der Text bleibt sichtbar. Das Gruppenfoto gehört jetzt zur Teamvorstellung. Auf die Porträts folgt direkt der Kontakt.
- Die Wasseroberfläche und der optionale Ton orientieren sich am Kontaktbereich. Der separate Sonnenuntergang entfällt.
- Nach dem Build prüft python tests/compact182.py die betroffenen Übergänge und Bedienelemente in Chromium.

## Version 18.1

## Korrekturen

Die Ölprobe wird schon beim Einblenden der Überschrift sichtbar. Die Animation orientiert sich auf kurzen Bildschirmen am Gefäß. Bei reduzierter Bewegung ist die Probe sofort zu sehen. Für die Porträts bleibt die ursprüngliche Bildhöhe beim Erstellen der Vorschaubilder erhalten.

## Einstieg und Schlussbild

- Zum ersten Test START.cmd mit Node.js 24 öffnen. Beim ersten direkten Besuch der Startseite fällt ein Fragment ins Wasser und wird zum Öltropfen. Das BASOLA-Zeichen öffnet sich nach rund 1,2 Sekunden zur Küste.
- Zum erneuten Abspielen die Startseite ganz oben ohne Sprungmarke neu laden. Bei interner Navigation entfällt die dunkle Zwischenblende. Die Scrollanimationen werden vor der Öffnung eingerichtet. Die 3D-Szene startet danach.
- Scrollen, Tastendruck oder Berühren beenden die Sequenz sofort. Interne Wechsel, direkte Kapitelaufrufe und reduzierte Bewegung überspringen sie. Das Video startet stumm. Im erkannten Datensparmodus oder bei 2G bleibt das Standbild bis zum manuellen Start.
- Die Startanimation verwendet lokale Vektorgrafiken und CSS. Die vorhandene Animation an der Probe und das neue Schlussbild folgen dem Scrollen. Es gibt keine zusätzliche Scrollstrecke. Die Wiedergabe funktioniert auch ohne WebGL.
- Die Dateien src/components/Arrival18.astro, src/components/Seal18.astro und src/styles/arrival18.css steuern den Einstieg.
- Zusätzliche Browserprüfung nach dem Build mit python tests/arrival18.py und python tests/fixes181.py. Die folgenden Abschnitte halten die bisherigen Projektstände fest.

## Version 17.0

## Was sich geändert hat

- Der Browser-Tab zeigt auf allen Seiten „BASOLA“. Die Seitenbeschreibungen bleiben erhalten.
- Jede der vier Sprachen hat fünf Seiten. Das Projekttagebuch bündelt die früheren Einzelartikel. Jeder Beitrag hat eine direkte Adresse mit Sprungmarke. Die Startseite verbindet Auszeichnung und Meldungen, bündelt die Fragen und führt die Strecke Karlsruhe–Nuquí mit den Partnern zusammen.
- Für bestehende Artikeladressen liegt die Datei _redirects in public und dist. Die mitgelieferte Vorschau nutzt diese Zuordnung. Wenn dein Webhost diese Datei nicht auswertet, richte die Weiterleitungen dort ein. Veröffentliche dist als vollständigen Stand, damit keine alten Artikelseiten übrig bleiben.
- Die Lichtstimmung wandert von der Küste über den Reaktor zur Probe und zum Sonnenuntergang. In der 3D-Ansicht hebt sich der Reaktordeckel. Das Aufbrechen der Molekülketten ist eine schematische Animation. Sie zeigt keine Messdaten. Das Plastikfragment reagiert an der Küste kurz auf Berührung oder Mausbewegung.
- Das Wellenzeichen im Startbild schaltet ein synthetisch erzeugtes Meeresrauschen ein. Die Lautstärke folgt der Szene. Zum Ausschalten nach oben scrollen und das Wellenzeichen in der Kopfzeile wählen.
- Für die neuen Abläufe nach dem Build zusätzlich python tests/series17.py und python tests/act16.py ausführen. Die folgenden älteren Versionshinweise beschreiben die Entwicklung und können in Details überholt sein.


## Vorschau und Entwicklung
- Windows mit Node.js 24 – START.cmd öffnet die bereits gebaute Vorschau aus dist. Dafür ist keine Paketinstallation nötig.
- Für Änderungen im Projektverzeichnis zuerst `npm ci --include=optional`, dann `npm run dev`. Für die Veröffentlichung `npm run build` ausführen und nur den Inhalt von dist hochladen.
- Alle Abhängigkeiten sind in package-lock.json erfasst. Der Browser lädt die 3D-Module bei Bedarf.

## Zweite Seitenhälfte
- src/sample.ts erzeugt das Probengefäß aus einem Rotationsprofil. Die Farbe und Menge der Flüssigkeit sind illustrativ. Die Skala enthält bewusst keine Messwerte. Auf Touchgeräten und ohne WebGL 2 übernimmt die Vektordarstellung aus Drop.astro.
- src/cinema.ts verbindet den Tropfen mit der Probe, die Konzeptzeichnung mit dem Projektfortschritt und die Sortieraufnahme mit dem Mitmachen-Bereich. Die letzte Szene nimmt die Einstiegsfrage auf. Die Bewegung läuft auf der normalen Scrollachse in beide Richtungen. Die Fotosequenzen verwenden Bildausschnitte und Überblendungen.
- public/assets/drawing16.webp ist eine Konturansicht der bestehenden Konzeptzeichnung. Sie zeigt keinen gebauten Prototyp. Die Fotomotive im Abschnitt zu den Zielen stammen aus Ladrilleros. Das Gruppenbild stammt aus der Onboarding-Präsentation.
- src/styles/act16.css enthält die neuen Layouts und die Hover-Effekte. Bei sieben Originalen sitzt der farbige Rahmen im Foto selbst. Team.astro und act16.css blenden ihn über den Bildausschnitt aus. Für Nicolas wird weiter das BASOLA-Zeichen als Platzhalter verwendet.
- Schmale Bildschirme nutzen Einzelbilder bei den Beteiligungswegen. Bei wenig Höhe scrollen längere Texte frei. Reduzierte Bewegung ist über das Betriebssystem wählbar.
- Die Kontaktfunktion verwendet weiter FormSubmit. Für eine Prüfung des realen Posteingangs ist eine freigegebene Testnachricht nötig.

## Tests
Nach dem Build prüft `npm test` die Links, Downloads und Modelle. Optional mit Python, Playwright und Chromium `python tests/act16.py` ausführen. Die Umgebungsvariable BASOLA_BROWSER kann auf eine Chromium-Datei zeigen. GL16=1 aktiviert den Test mit 3D-Ausgabe. Mit SNAPS=1 werden unter /tmp zusätzliche Prüfbilder erstellt. Die Tests versenden keine Nachrichten.

## Frühere Versionen

# BASOLA 15.0

Für die lokale Vorschau mit Node.js 24 START.cmd öffnen. Für die Entwicklung `npm ci --include=optional` und `npm run dev` verwenden. Zum Bauen `npm run build` ausführen und nur den Inhalt von dist veröffentlichen. Keine neuen Abhängigkeiten seit 14.2.

## Kamerafahrt und Material

Die Fahrt verbindet die Küstenfotos mit der illustrierten 3D-Bucht und dem Anlagenentwurf. Das goldene Fragment dient als Orientierung und zeigt einen möglichen Materialweg. Die Bewegung über Strand und Wasser ist eine gestalterische Überleitung. Der Maßstab wechselt beim Übergang zum Förderband.

- src/voyage.ts legt das Fragment über die vorhandenen Fotografien und projizierten 3D-Positionen. Bucht und Anlage verwenden die Kamera aus src/world.ts.
- src/coastland.ts berechnet die Position auf der Wasserfläche. src/machine.ts führt das räumliche Fragment über die Rollen und durch den transparenten Förderkanal bis in den Schredder. Die folgende Reaktoransicht zeigt die weitere Verarbeitung. Das herunterladbare Modell bleibt unverändert.
- Mobile Geräte verwenden eine vereinfachte Materialdarstellung und kleinere Schattenkarten. In der 2D-Ansicht und auf kurzen Bildschirmen endet die Fahrt vor der interaktiven Anlage. Ohne WebGL2 oder bei reduzierter Bewegung bleibt die Seite mit den bestehenden Alternativen bedienbar.
- Nach dem Build `npm test` ausführen. Die optionalen Browserprüfungen benötigen Python mit Playwright und Chromium. `python tests/flight15.py` prüft die Übergänge, `python tests/camera.py` die Kamera und den Materialweg. Die Umgebungsvariable BASOLA_BROWSER kann auf eine lokale Chromium-Datei zeigen.

## Versionshistorie

# BASOLA 14.2

Mit Node.js 24 startet START.cmd die lokale Vorschau. Für die Entwicklung `npm ci --include=optional` und `npm run dev` verwenden. Zum Bauen `npm run build` ausführen und nur den Inhalt von dist veröffentlichen. Keine neuen Abhängigkeiten seit 14.1.

## Gestaltungsänderungen

- Die Kursivschrift erhält den Lichtakzent über die Schriftfarbe. Das verhindert das Abschneiden überhängender Buchstaben und Satzzeichen.
- Wellen am Kartenpunkt ersetzen den Fotoausschnitt. Der Sonnenuntergang bleibt als Schlussbild und Lichtquelle der 3D-Bucht erhalten.
- Bei den drei Zielen stehen Einzelbilder aus dem Projektmaterial aus Ladrilleros. shore.webp stammt aus „03_Beispiel für Müll am Strand“, harbour.webp aus „schwimmende Boote vom Steg“ und sorting.webp aus IMG_5050 im Olber-Interview. Die Bilder illustrieren die Ziele und zeigen keine bereits laufende Anlage in Nuquí.
- Die Cursor für feine Zeigegeräte zeigen eine Kunststoffscherbe und einen Öltropfen. Bei reduzierter Bewegung oder erzwungenen Systemfarben bleiben die Standardcursor erhalten.
- Nach dem Build `npm test` ausführen. Für zusätzliche Prüfungen mit Playwright und Chromium stehen unter anderem tests/pointer142.py, tests/impact141.py und tests/film13.py bereit.

## Versionshistorie

# BASOLA 14.1

Für die lokale Vorschau mit Node.js 24 START.cmd öffnen. Für die Entwicklung `npm ci --include=optional` und `npm run dev` verwenden. Zum Bauen `npm run build` ausführen und nur den Inhalt von dist veröffentlichen. Keine neuen Abhängigkeiten seit 14.0.

- Teamfoto aus der Onboarding-Folie 44 der Frühlingstage-Präsentation. Die Teamvorstellung nennt die Fachrichtungen aus dem Pitchdeck.
- Stummes Porträt aus IMG_5051.MP4, ab Sekunde 12, als einmalige Illustration des Zitats. Der Ausschnitt ist keine synchronisierte Wiedergabe des Zitats. Bei reduzierter Bewegung bleibt das Foto sichtbar.
- Der Auftreffpunkt des Tropfens ist der Mittelpunkt des BASOLA-Zeichens. Zwei schlanke Pfeilcursor ersetzen die Kreiscursor.
- Bei fehlendem WebGL2 übernimmt eine leichte Vektorgrafik die Fahrt am Seitenrand. Reduzierte Bewegung wird respektiert.
- Nach dem Build `npm test`. Der zusätzliche Browsercheck `python tests/impact141.py` prüft die Geometrie beim Scrollen und das Ersatzboot. Er setzt Playwright und Chromium voraus.

## Versionshistorie

# BASOLA 14.0

Mit Node.js 24 startet START.cmd die mitgelieferte Vorschau. Zur Entwicklung zuerst `npm ci --include=optional`, dann `npm run dev` ausführen. Für die Veröffentlichung `npm run build` ausführen und nur dist hochladen. Es gibt keine zusätzlichen Abhängigkeiten gegenüber 13.0.

## Änderungen

- src/direction.ts koordiniert die Küstenbilder und die Kamerafahrt. Ein goldener Splitter verbindet die Szenen. Die Bucht ist eine Illustration, die Uferbilder nutzen überlagerte Fotoausschnitte.
- Die Webansicht zeichnet die Konstruktionslinien direkt aus der Modellgeometrie. Die CAD-Originale bleiben unverändert. Der animierte Tropfen mit simulierten Reflexen hat auf Touchgeräten eine leichtere Variante.
- Mitmachen zeigt passende Vorschauen zu den vier Wegen. Der Bildtext zum Preis unterscheidet den deutschen Wettbewerb vom Weltfinale.
- `npm test` prüft die gebauten Seiten. Die optionalen Browserprüfungen in tests benötigen Python mit Playwright und Chromium.

## Versionshistorie

# BASOLA 13.0

Mit Node.js 24 startet START.cmd die fertige lokale Vorschau. Zur Entwicklung zuerst `npm ci --include=optional`, dann `npm run dev` ausführen. Für die Veröffentlichung `npm run build` ausführen und nur dist hochladen.

## Übergänge in 13.0

- Abbremsen beim Anflug auf die Karte, Überblendungen zwischen den Küstenfotos, bogenförmige Kamerafahrt und eine zusätzliche Heckwelle. Die Bucht ist eine 3D-Illustration, keine Drohnenaufnahme.
- Vom technischen Modell führt eine Wasserlinie zur Tropfenszene. Die kreisrunde Öffnung des Preisfotos greift die Form des BASOLA-Zeichens auf.
- Die drei Ziele stehen zwischen Partnern und Mitmachen. Mit dem Scrollen wechselt das Bild zwischen Ufer, Boot und Dorf. Die Ziele bleiben vollständig sichtbar. Ein Sonnenuntergang führt zum Kontakt. Die Bilder stammen aus dem vorhandenen Projekt.
- Kompakteres Wassergitter für Touchgeräte, einfachere Bildwechsel über Deckkraft, statische Darstellung für reduzierte Bewegung. Keine neuen Abhängigkeiten.
- Nach dem Build `npm test` und mit Playwright und Chromium `python tests/film13.py` ausführen. Die übrigen Browserprüfungen liegen ebenfalls unter tests.

## Vorherige Versionen



Ein Fragment wird beim Scrollen zum Partikelschwarm am Globus und taucht beim Übergang von der Küste zur Anlage wieder auf. Die Position des Förderbands bestimmt den Zielpunkt. Der Reaktor zeigt die Vorgänge schematisch. Das Plus an jeder Station öffnet eine Erklärung. Die eigenständige GLB-Datei bleibt unverändert.

Der Tropfen nach der Anlage geht in das BASOLA-Zeichen über. Der Link führt zu den drei geplanten Versuchen. Licht auf der Zeichnung, die Meilensteine, Teamfotos und das Wellenmotiv am Kontakt reagieren auf den Scrollweg. Das Boot bleibt die einzige globale Fortschrittsanzeige der Startseite.

Auf Touchgeräten und kleinen Displays sind weniger Partikel aktiv. Bei reduzierter Bewegung bleibt das Zeichen statisch. Die neuen Dialoge und Verweise prüft `python tests/story12.py` nach dem Build mit Playwright und Chromium.


## Neu in 11.0

Auf der Startseite dient allein das kleine Boot am unteren Bildrand als Fortschrittsanzeige. Der zusätzliche Kreis und die mobile Leiste entfallen. Nachrichtenartikel behalten ihre eigene Lesefortschrittsleiste.

Im Abschnitt zur Anlage langsam von Schritt 04 zu 05 scrollen. Die Kamera folgt der Verbindung vom Kühler zum Behälter. Die Flüssigkeit wird in der vergrößerten Rohransicht sichtbar. Die Kamerageschwindigkeit geht zwischen den Stützpunkten fließend über. Die Ansicht lässt sich rückwärts durchlaufen. Bei reduzierter Bewegung bleibt die 2D-Darstellung voreingestellt.

Die drei zusätzlichen Teilkonvertierungen und die Liste der fehlenden Einzelteile stehen unter CAD/Referenzen. Nur die vereinfachten Anschlüsse werden in die Website eingebunden. Für die Veröffentlichung ausschließlich dist verwenden.


## Änderungen in 10.1

Beide Boote nutzen die Bildschirmbreite bis dicht an den Rand. Der Linkcursor und die schrägen Linkpfeile sind leichter und zeigen nach links oben. Die Mitmachzeilen behalten ihre Textbreite. Auf der Technikseite scrollt die Überschrift mit den Versuchen. Nur die Trennlinien werden animiert. Die internen Drive-Verweise liegen in CAD/Drive-Inventar.md.

Für einen erneuten Test der Zeilen und der Versuchsüberschrift mit Playwright nach dem Build `python tests/layout101.py` ausführen.

## Neu in 10.0

Die interaktive Anlage und das animierte Downloadmodell verwenden jetzt die vereinfachten SolidWorks-Geometrien aus CAD/Container.glb und CAD/Pyroplast01.glb. Eine Szeneneinheit entspricht einem Meter. Der 6,136 m lange Container öffnet seine Türen. Für den Einblick verschwinden die vordere Seitenwand und das Dach. Diese Kamerafahrt und Schnittansicht erklären das Verfahren. Sie bilden keine mechanische Öffnungsfolge ab.

Container und Rührbehälter behalten ihre relativen Maße und Positionen. Der zuvor ausgeblendete Schredder steht an der in der Baugruppe hinterlegten Position. Der Rührbehälter dient als geometrische Grundlage für die Darstellung der Heizstufe. Der kleine Laborreaktor bleibt separat. Innenverkleidung, Solardach, Fördertechnik, Heizbänder, Rohrwege, Kühlereinbau und Auffangbehälter sind Entwurfsdetails. Die Animation eignet sich weder zur Fertigung noch zur technischen Prüfung der Anlage.

Die fertige Datei public/models/solid.bin umfasst seit Version 11.0 insgesamt 17 Gruppen und benötigt rund 333 KiB. Zum erneuten Erzeugen aus den mitgelieferten Modellen im Projektordner `python tools/solid.py` ausführen (NumPy 2.3.5, SciPy 1.17.0, VTK 9.3.1). Die Auswahl der Teile ist an diese Dateistände gebunden. Dann das Downloadmodell erneut exportieren und die Website bauen. Für die Veröffentlichung ausschließlich dist verwenden und zuvor die Freigabe zur Weitergabe der abgeleiteten Modelle klären.

## Vorschau

Das ZIP vollständig entpacken. Node.js ab 22.23.4 oder 24 LTS verwenden. Unter Windows START.cmd doppelklicken. Auf macOS und Linux im Projektordner `node Vorschau.mjs` ausführen und die angezeigte lokale Adresse öffnen. Strg+C beendet die Vorschau. Die HTML-Dateien benötigen einen lokalen Webserver, da Medien und Navigation vom Stammverzeichnis ausgehen.

Die Vorschau verwendet die fertige Website im Ordner dist. Sie erfordert keine Installation der Projektpakete. Das Kontaktformular verweist wie zuvor auf den externen Dienst FormSubmit und kann auch aus einer lokalen Vorschau echte Nachrichten senden.

## Umstieg von 5.x bis 10.1

Für die direkte Vorschau genügt START.cmd im entpackten Ordner. In einem bestehenden Projekt neben src und public unbedingt package.json und package-lock.json mit übernehmen. Die Entwicklungsversion braucht Astro, Three.js, Lenis und GSAP. ScrollTrigger und SplitText sind in GSAP enthalten. Vor dem Start des Entwicklungsservers im Projektordner `npm.cmd ci --include=optional` ausführen. Dieser Befehl installiert die Pakete aus dem Lockfile neu. Wer stattdessen im frisch entpackten Ordner entwickeln möchte, kann unter Windows ENTWICKLUNG.cmd verwenden.

## Wo die Änderungen sichtbar sind

Auf der Startseite langsam vom Globus zum Zitat scrollen. Nach dem Zitat fährt das Boot durch eine dreidimensionale Bucht. Auf der Wasserfläche erzeugt Antippen eine Welle. Beim Weiterscrollen geht die Bucht ins Abendfoto über. Anschließend öffnet sich die Anlage. Beim Drehen der Anlage verändern sich die Glanzlichter an Rohren, Behältern und Solardach.

Die Bucht ist eine freie Illustration der kolumbianischen Pazifikküste. Häuser, Steg und Gelände sind von den Projektbildern angeregt. Weder die Geografie von Nuquí noch ein konkreter Bauplatz wurden vermessen. Das gezeigte Solardach gehört zum Entwurf der geplanten Pilotanlage. Der erste Versuchsaufbau soll elektrisch beheizt werden.

## Küste in 9.0

Zwischen Olbers Zitat und der Anlagenpräsentation fährt die Kamera über die Wasserlinie in die Bucht. Der Wechsel findet innerhalb der bestehenden Scrollstrecke statt. Die Wasserlinie nimmt am Beginn kurz den unteren Bildrand ein. Eine vollständige Tauchsequenz würde hier den Text verdecken. Das Boot folgt dem Scrollfortschritt. Die Bewegung läuft beim Rückwärtsscrollen wieder zurück.

- src/headlands.ts setzt drei Fotos als räumlich gestaffelte Ufer mit atmosphärischer Trübung ein. Die zugehörigen Spiegelungen entstehen in derselben Berechnung. Die Waldflächen haben Tiefe zueinander, einzelne Bäume in den Fotos sind flach.
- src/launch.ts enthält die offene Lancha mit Außenborder und Sonnendach nach der Bootsvorlage IMG_3499.JPEG. Ihre Geometrie wird gemeinsam gezeichnet.
- src/coastland.ts enthält die Kamerafahrt, den Ufersaum, Schaum, Wellen, Wind, Pfahlhäuser und den Steg. Der Wind ist an den Blattspitzen stärker als am Stamm. Auf Touchgeräten werden weniger Palmblättchen und ein kleineres Wassernetz verwendet.
- Für Mobilgeräte gibt es die Texturen bank-25-sm.webp, bank-30-sm.webp und bank-34-sm.webp mit 720 Pixeln Breite. Die großen Versionen messen 1.440 Pixel. Die drei kleinen Bilder benötigen zusammen rund 157 KiB. Die App wählt beim Start eine Größenklasse. Die Fotos stammen aus der Projektablage „Bilder Ladrilleros“ (IMG_3713.JPEG, IMG_3564.JPEG und IMG_3576.JPEG). Die Kombination mit dem Himmel von Nuquí ist eine Illustration.

## Konvertierte SolidWorks-Dateien

Im Ordner CAD liegen die vier in Blender überprüften GLB-Modelle und Lesemich.md mit Angaben zu Herkunft, Maßen und fehlenden Referenzen. Dieser Ordner gehört nicht in das öffentliche Deployment. Das separat konvertierte Labormodell ist nur 108 mm hoch und wird in der Website nicht als Reaktor der Pilotanlage dargestellt.

## CAD-Daten für die interaktive Anlage

Zwei weitere STEP-Baugruppen aus dem Entwicklungsordner „CAD (finale Anlage)“ bilden die Grundlage. STEP ist ein Austauschformat für technische 3D-Modelle.

- Shredder Machine Main Assembly.STEP enthält 484 Körper. Shredding Hopper Assembly.STEP und Shredder Machine Main Chassis Group Assembly.STEP wurden zur Kontrolle separat eingelesen. Trichter und Rahmen sind bereits in der Gesamtbaugruppe enthalten.
- Condenser Assembly.STEP enthält 64 Körper. Lüfter und Gehäuse sind getrennte Objekte. Für die Visualisierung wurden unter anderem die dünnen Lamellen vereinfacht.
- Die aufbereiteten Geometrien in public/models/parts.bin umfassen 39.446 Dreiecke in 13 Gruppen. Die Datei wird in der Nähe des Anlagenabschnitts geladen. Bei einem Ladefehler bleibt das Schema in 2D zugänglich.
- Der Schredder ist maßstäblich eingesetzt. Der Kühler wurde für den Entwurf angepasst. Die separat konvertierten GLB-Dateien unter CAD bleiben außerhalb des Website-Builds. Für Konstruktion und Fertigung müssen die Originaldaten verwendet werden.
- Vor öffentlicher Bereitstellung die Freigabe zur Weitergabe der abgeleiteten CAD-Geometrie und des GLB prüfen. Die Originaldaten gehören nicht ins öffentliche Website-Verzeichnis.

Die aufbereiteten Dateien liegen bei. Wer die identischen STEP-Stände erneut konvertieren möchte, kann in einer separaten Umgebung mit CadQuery 2.7.0, VTK 9.3.1 und NumPy 2.3.5 im Projektordner folgenden Befehl ausführen.

```sh
python tools/cad.py "Pfad/Condenser Assembly.STEP" "Pfad/Shredder Machine Main Assembly.STEP"
```

Der Konverter prüft die Dateistände, weil die Gruppierung an die Reihenfolge der Körper gebunden ist. Bei neueren CAD-Dateien die Gruppenzuordnung prüfen und anpassen. Danach das GLB wie unten beschrieben neu exportieren.

## Das Anlagenmodell

Unter public/models/BASOLA-Anlage.glb liegt das eigenständig nutzbare 3D-Modell. Die Technikseite bietet es in allen vier Sprachen zum Download an. Die Website erzeugt die interaktive Variante direkt aus src/machine.ts. Sie lädt die GLB-Datei beim Scrollen nicht zusätzlich herunter. Die Technikseite erläutert in allen vier Sprachen, welche Teile aus den Konstruktionsdaten stammen.

Zum Bearbeiten in Blender über Datei → Importieren → glTF 2.0 öffnen. Die zwölf Sekunden lange Animation zeigt das Öffnen, den Materialtransport und den Blick auf die fünf Stationen. Bei 25 Bildern pro Sekunde ist das Gehäuse zu Beginn geschlossen und um Bild 134 geöffnet. Die Dachhöhe in der aufgeklappten Darstellung ist für die separate Modellansicht angepasst.

Bei späteren Änderungen in src/machine.ts das GLB vor dem Website-Build über `python tools/export.py` erneut erstellen. Dazu sind Node.js 24, die Projektpakete und die unter Tests genannten Python-Werkzeuge erforderlich. Die fertige Datei liegt bei. Für die normale Vorschau und den Website-Build sind weder Python noch Blender nötig.

## Die Reise auf der Startseite

Vom Meer über den Globus zur Küste und zur Anlage scrollen. Das Boot bewegt sich mit dem Lesefortschritt. Am unteren Rand lösen Mausbewegungen und Berührungen Wellen aus. In der 3D-Ansicht lässt sich der Blickwinkel durch horizontales Ziehen oder den Regler ändern. Die fünf Prozessschritte lassen sich direkt auswählen. Escape wechselt am Drehregler zur schematischen Ansicht.

- src/world.ts hält die gemeinsame Three.js-Szene mit einer orthografischen Kamera und einer Zeichenfläche. Diese Kamera behält die Größenverhältnisse des technischen Modells bei. Die Positionen für Globus und Anlage richten sich nach dem Platz im Seitenlayout. Die Wasseroberfläche ist ein verformtes Dreiecksnetz. src/skiff.ts enthält das Boot. src/machine.ts und src/globe.ts liefern die 3D-Objekte.
- src/coastland.ts enthält Gelände, Vegetation, Pfahlhäuser, Steg, Himmel und Wasser. Die Spiegelung nutzt dieselbe Geometrie wie die Küste. Die Reflexe im Wasser werden angenähert. Der Übergang beginnt nach rund 45 % der Küstensequenz und endet bei 90 %. Die Steuerung steht in src/world.ts.
- src/daylight.ts erzeugt eine virtuelle Umgebung mit hellem Himmel, Boden und gerichteten Lichtflächen. Das Live-Modell berechnet daraus Reflexe je nach Oberfläche und Blickwinkel. Ein Schattenbild aus Sicht der Sonne wird beim Öffnen und Schließen aktualisiert. Kleinteile wie Plastikstücke werfen keine eigenen bewegten Schatten. Die GLB-Datei enthält die Materialwerte. Beim Import bestimmt die Beleuchtung des Anzeigeprogramms das Ergebnis.
- Auf Touchgeräten wird die Auflösung der Schatten auf 512 × 512 begrenzt. Die 3D-Fläche hat dort anfangs höchstens 850.000 Bildpunkte. Bei wiederholt langsamen Bildern während der Interaktion reduziert sich die Auflösung. Schriften und Fotos bleiben unabhängig davon scharf.
- src/cinema.ts koordiniert die Szenen mit GSAP und ScrollTrigger. SplitText steuert die Wortanimationen. src/flow.ts verbindet das Mausrad-Scrolling über Lenis mit der Animationsuhr. Auf Touchscreens bleibt das Scrollen nativ.
- src/styles/voyage.css enthält Layout und Überblendungen. src/styles/navigation.css definiert den Lesefortschritt und die Zeiger für präzise Eingabegeräte. Auf Unterseiten bleiben Fortschrittsanzeige und Typografie erhalten. Die gemeinsame 3D-Welt läuft auf der Startseite.
- Bei kurzen Displays bleiben die Aussagen lesbar untereinander. Bei reduzierter Bewegung entfallen Wasser, Zeigerwechsel und Scrollanimationen. Wenn WebGL 2 fehlt, bleiben Karte und 2D-Zeichnung verfügbar. Die Animation pausiert nach kurzer Inaktivität und läuft bei Interaktion wieder an.

## Bild- und Textquellen

Himmel und Wasser der 3D-Szene verwenden [Bello atardecer en las playas de Nuquí, Chocó](https://commons.wikimedia.org/wiki/File:Bello_atardecer_en_las_playas_de_Nuqu%C3%AD,_Choc%C3%B3.jpg) von Bernardo David David. Die beiden bearbeiteten Texturen public/assets/nuqui-1024.webp und nuqui-2048.webp sowie die fotografische Bearbeitung im Shader stehen unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Bearbeitung umfasst Verkleinerung, WebP-Konvertierung, Ausschnitt und animierte Lichtreflexion. Die Quellenangabe steht im Fußbereich der vier Startseiten. Die Uferbebauung ist frei gestaltet.


Drei Aufnahmen aus der Projektablage „Bilder Ladrilleros“ liegen in src/assets/coast. Astro erzeugt beim Build verschiedene Bildgrößen. Vor einer Veröffentlichung die Nutzungsrechte und gegebenenfalls nötige Bildnachweise bestätigen. Die Ablage bezeichnet Ladrilleros, die Aufnahmen belegen keinen Standort in Nuquí.

| Datei | Original | Einsatz |
| --- | --- | --- |
| beach.webp | IMG_3360.JPEG | Strand mit Abfallsäcken |
| village.webp | IMG_3708.JPEG | Häuser am Wasser hinter Olbers Zitat |
| dusk.webp | IMG_3690.JPEG | Abendlicht vor „Unsere Idee“ |

Die vorläufige Bauteilliste und die Zielbilder für Prototyp und Pilotanlage dienten als Orientierung. Die Oberflächen sind gestalterische Annäherungen. Das Modell eignet sich für die Projektkommunikation. Für die Konstruktion sind die technischen Originalunterlagen erforderlich.

Olbers Zitat bezieht sich auf Ladrilleros. Die anderen Aussagen sind redaktionelle Texte. Das Bild der Preisverleihung in München ist public/assets/Updates/iTwin4Good_win.jpg. Das bereitgestellte BASOLA-Symbol liegt unter public/assets/mark.webp.

Das Modell ist eine räumliche Interpretation der Konzeptzeichnung. Maße, Bewegungen und Stoffströme dienen der Erklärung. Die Auszeichnung betrifft das digitale Modell. Betrieb in Nuquí und Kraftstoffnutzung sind Entwicklungsziele. Die französische Fassung enthält redaktionell gekürzte Archiv- und Rechtstexte. Bitte die französischen Rechtstexte und das übersetzte Zitat vor Veröffentlichung prüfen.

## Weiterentwicklung

Das Paket enthält den Quellcode, Medien, Tests, Konfiguration und den vollständigen statischen Build. Git-Historie, private Projektunterlagen, lokale Einstellungen, Paketordner und Zwischenspeicher bleiben außen vor. Am einfachsten lässt sich die neue Version in einem eigenen Ordner vergleichen. Bei Übernahme in ein bestehendes Repository eigene Änderungen sichern und insbesondere die Konfiguration abgleichen.

Im Projektordner ausführen. In Windows PowerShell kann bei gesperrten Skripten npm.cmd verwendet werden.

```sh
npm ci --include=optional
npm run dev
```

Nach Änderungen die Vorschau und alle vier technischen Datenblätter neu erzeugen.

```sh
npm run build
npm test
```

Nur der Inhalt von dist ist für das Hosting bestimmt. Vor der Veröffentlichung insbesondere Domain, Kontaktzustellung, Datenschutztexte und Bildrechte prüfen.

## Was wo gepflegt wird

- In src/i18n/de.json, en.json, es.json und fr.json stehen die Startseitentexte. Das Feld v5 enthält die Ortsbeschreibungen, die nächsten Versuche, Hinweise zur Kontaktaufnahme und den Beitrag aus der Entwicklung. Den sichtbaren Projektstand bei neuen Ergebnissen in allen vier Sprachen aktualisieren.
- Die interaktive Karte in src/components/Coast.astro nutzt die vorhandenen vereinfachten Natural-Earth-Ländergrenzen. Die Bootsroute ist symbolisch. Die drei Orte erfüllen verschiedene Aufgaben. Die Aussage von Olber bezieht sich auf Ladrilleros.
- src/components/Process.astro, Plant.astro, src/process.ts und src/styles/v5.css steuern den Wechsel zwischen Konzeptzeichnung, Innenleben und schematischen Stoffströmen. Die Linienbreiten geben keine Messwerte an. Die Zeichnung ist ein Funktionsschema.
- Artikel in src/content/news als vier Markdown-Dateien mit gleichem Stamm und den Zusätzen -en, -es und -fr anlegen. Das Feld lang setzen. Das Feld draft: true schließt unveröffentlichte Beiträge aus.
- Team und Logos in src/components/Team.astro und Partners.astro pflegen. Neue Partnerrollen und Zitate erst nach Bestätigung ergänzen.
- Die technische Seite und das Datenblatt nutzen src/lab.ts. Das Layout der PDFs steht in src/sheet.ts. Alle vier PDF-Dateien liegen nach dem Build in dist/downloads.
- Das Formular führt über FormSubmit zur konfigurierten Domain basola.de zurück. Die Rückkehransicht bestätigt keinen Posteingang.

## Tests

npm test prüft Seiten, lokale Medien, Links, Sprungmarken, Sitemap und PDF-Downloads. Der zusätzliche Browsertest benötigt Python und Playwright. Er versendet keine Nachrichten.

```sh
python -m pip install playwright
python -m playwright install chromium
npm run test:browser
python tests/scroll.py
python tests/motion.py
python tests/world.py
python tests/coast.py
python tests/gestures.py
python tests/continuity.py
```
