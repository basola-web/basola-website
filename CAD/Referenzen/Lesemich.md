# BASOLA 11.0 · Vergleichsmodelle aus der Projektablage

Die drei GLB-Dateien enthalten lesbare Teile aus dem Beispielordner „98_Example Pyrolysis CAD/condesor to collector“. GLB speichert ein 3D-Modell in einer einzelnen Datei. Es enthält keine parametrisierte SolidWorks-Konstruktion. Alle Maße in der exportierten Szene sind in Metern angegeben. Die Lage der lesbaren Komponenten folgt den ausgelesenen Baugruppenpositionen. Wo Zwischenteile fehlen, können Einzelteile frei im Raum stehen. Die Ordnerstruktur und die Links zu den Quelldateien stehen in ../Drive-Inventar.md.

| Quelldatei | Export | Aufgelöste Instanzen | Dreiecke |
|---|---|---:|---:|
| condesor 2 collector.SLDASM | Kondensator-Verbindung.glb | 15 | 243.570 |
| connection.SLDASM | Anschluss.glb | 1 | 4.734 |
| 2nd connection outlet oil.SLDASM | Produktauslass.glb | 4 | 19.908 |

Die zweite und dritte Baugruppe kommen auch in der ersten vor. Die Anzahl der Instanzen entspricht daher keiner Stückliste. Für diese drei Baugruppen standen elf zugehörige Einzelteildateien zur Verfügung. Es fehlen unter anderem cross.SLDPRT, 2nd collector tank.SLDPRT, ball valve.SLDPRT und hex nut jam_am.sldprt.

## Auswahl für die Website

Aus dem ersten Modell stammen die beiden Endstücke, zwei Flansche, das Mittelrohr und vier Zugschrauben. Die Website zeigt das Mittelrohr transparent, damit die Flüssigkeit beim Scrollen sichtbar wird. Das dient der Erklärung. Werkstoff und Durchsichtigkeit sind frei gewählt. Die Gruppe ist im Entwurf 1,5-fach vergrößert. Die Anschlusskappe und der Dichtring aus dem dritten Modell sind 1,8-fach vergrößert und auf die Behälterfront versetzt. Die ergänzten Rohrbögen, Sitze und die Zuordnung zum Behälter sind schematisch. Der Behälter selbst ist ein Entwurf. Die Daten erlauben keine Aussage zur tatsächlichen Passung, zum Betriebszustand oder zur Fertigung.

Die Website nutzt nur sechs vereinfachte Gruppen mit insgesamt 4.740 zusätzlichen Dreiecken. Die hochaufgelösten Referenzdateien werden nicht mit der Website geladen. Den Ordner CAD intern halten. Vor Veröffentlichung die Weitergabe der abgeleiteten Geometrien prüfen.

## Fehlende Teile aus dem Ordner 99__Example_2

Die sechs folgenden SolidWorks-Baugruppen ließen sich einlesen, enthielten aber keine nutzbaren sichtbaren Netze. Die Baugruppen verweisen auf externe Einzelteile. Für alle sechs fehlt zusätzlich slip on weld flange.sldprt.

| Baugruppe | Benötigte Einzelteildatei |
|---|---|
| 13-Assemblage Tank | 13-Tank.SLDPRT |
| 14-Assemblage Tank produit | 13-Tank_produit.SLDPRT |
| 17-Assemblage Chiller | 16-Chiller.SLDPRT |
| 2-Assemblage_condenseur | 2-Condenseur_vertical_a.SLDPRT |
| 6-Assemblage Condenseur Naphta | 6-Condenseur_Naphta_a.SLDPRT |
| 7-Assemblage Condenseur a tubes et calandres | 7-Condenseur_à_calandres.SLDPRT |

Für die nächste Version hat die aktuelle BASOLA-Gesamtbaugruppe als STEP-Datei Vorrang. Alternativ in SolidWorks über „Pack and Go“ sämtliche Abhängigkeiten gemeinsam sichern.
