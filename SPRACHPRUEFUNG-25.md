# BASOLA 25.0

Die Änderungen betreffen Deutsch, britisches Englisch, kolumbianisches Spanisch und Französisch. Die kurzen Überschriften auf Spanisch und Französisch nennen die Boote, der Einleitungstext präzisiert jeweils den Einsatz in der Fischerei. Die deutsche Frage bleibt im Wortlaut erhalten.

Die drei Kartenorte zeigen den Ursprung, die Entwicklung und den geplanten Pilotstandort. Die folgende animierte Szene fragt nach der Verwertung vor Ort. Die Darstellung der Anlage beschreibt einen Entwurf. Die Ölprobe und die geplanten Laborversuche erklären, weshalb die spätere Verwendung als Treibstoff noch geprüft werden muss.

Die Texte für die Projektblätter kommen aus src/i18n und src/brief21.ts. Die technischen Datenblätter nutzen src/lab.ts und src/sheet.ts. Alle acht PDFs werden beim Build erzeugt. Die spanischen Originaluntertitel wurden beibehalten, die englischen sprachlich geglättet. Ansprechpartner, rechtliche Angaben und Formularempfänger bleiben unverändert.

## Prüfungen wiederholen

Nach npm ci und npm run build prüft npm test unter anderem die internen Verweise. Für die zusätzlichen Browserprüfungen wird Python mit Playwright und Chromium benötigt. BASOLA_BROWSER kann auf eine bestehende Chromium-Installation zeigen.

- python tests/headings25.py prüft die tatsächlichen Wortpositionen in der deutschen Überschrift mit aktiver Animation.
- python tests/textlayout25.py prüft 20 Seiten in zehn Fenstergrößen bei reduzierter Bewegung auf horizontale Überläufe. Bei den Modellschaltflächen sind unsichtbar vergrößerte Klickflächen vom Breitenvergleich ausgenommen.
- python tests/interactions235.py prüft Interviews, Untertitel, Modelltexte, Auswahlfelder der Anlagenansicht und den aufklappbaren Umweltabschnitt.

Die Browserprüfungen ersetzen keinen Test auf realen Mobilgeräten. Die redaktionelle Überarbeitung ist keine unabhängige Freigabe durch Muttersprachler. Die Hinweise im README zur Veröffentlichung gelten weiter.
