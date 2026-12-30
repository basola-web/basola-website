# BASOLA · SolidWorks-Konvertierung

Die GLB-Dateien enthalten die sichtbaren Dreiecksnetze der vorhandenen Bauteile. In Blender unter Datei → Importieren → glTF 2.0 öffnen. Die Einheit ist Meter. In Blender die Ansicht mit der Pos1-Taste auf alle Bauteile zentrieren. Beim Laborreaktor für feine Details näher heranzoomen.

| Datei | Inhalt | Prüfung |
| --- | --- | --- |
| Reactor.glb | Reactor.SLDASM aus Reactor Base.SLDPRT, Gasket.SLDPRT und Cover.SLDPRT mit ihren Baugruppenpositionen | 3 Teile, 6.500 Dreiecke, ca. 70 × 108 × 70 mm |
| Container.glb | контейнер.SLDASM mit beiden Türen und vier Stangen | 7 Teile, 101.845 Dreiecke, ca. 2,478 × 2,631 × 6,136 m |
| Pyroplast01.glb | Sichtbarer Stand aus Pyroplast01.SLDASM mit Containerhülle und dem verknüpften Rührbehälter SOLUTION MIXING VESSEL AGITATOR.SLDPRT | 2 Objekte, 174.822 Dreiecke |
| Pyroplast01-mit-Schredder.glb | Ergänzende Vergleichsansicht. Der im gespeicherten Stand ausgeblendete Schredder wurde aus der vereinfachten STEP-Geometrie an der in der Baugruppe hinterlegten Position ergänzt. | 11 Objekte, 205.847 Dreiecke |

Die Farben wurden zur Unterscheidung vergeben. In den beiden Pyroplast-Ansichten ist die Containerhülle durchsichtig. Der kleine Laborreaktor ist ein separates Modell. Die Position des zusätzlichen Schredders basiert auf dem übergeordneten Eintrag der Baugruppe. Für die Visualisierung wurde dessen Montagezustand angenähert.

Die SolidWorks-Dateien wurden lokal mit dem quelloffenen Leser [sldprt-export](https://github.com/XRTC5/sldprt-export) verarbeitet. Für den Laborreaktor wurde das Einlesen so angepasst, dass bei fehlendem Geometrieverzeichnis die externen Einzelteile und ihre Positionen aus dem Baugruppenbaum genutzt werden. Die sichtbaren Komponenten wurden mit der eingebetteten Vorschau von Pyroplast01 verglichen.

Bei Pyroplast01 konnten nicht alle internen Verweise aufgelöst werden. Unter anderem fehlen die aus STEP erzeugten SolidWorks-Unterdateien des Schredders. Pyroplast01_Anlage.SLDASM enthielt im auslesbaren Baugruppenbaum keine platzierten Bauteile. Pyroplast02.SLDASM war in Drive leer. Die Modelle enthalten keine parametrische Konstruktionshistorie, Fertigungstoleranzen oder Baugruppenverknüpfungen. Container und Rührbehälter haben offene Netzkanten. Für Fertigung, Druck oder technische Berechnungen die Originaldaten prüfen.

Dieser Ordner ist nur für die interne Ansicht bestimmt. Bei einem statischen Deployment ausschließlich dist hochladen. Die Website verwendet vereinfachte SolidWorks- und STEP-Geometrien sowie ergänzende Entwurfsteile.
