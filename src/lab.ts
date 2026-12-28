export const lab = {
  de: {
    back: "Zur Prozessgrafik",
    tag: "Technik & Laborpartnerschaften",
    title: "Vom Kunststoff",
    accent: "zur Probe.",
    lead: "Wir suchen Labore, die mit uns den ersten Prototyp charakterisieren. Im Mittelpunkt stehen die Produktverteilung, die Qualität des Öls und der Energiebedarf je Charge.",
    action: "Laborzusammenarbeit anfragen",
    download: "Technisches Datenblatt herunterladen",
    updated: "Stand",
    status: "Anlagenkonzept · Versuche in Vorbereitung",
    profile: "Technischer Steckbrief",
    specs: [
      ["Einsatzstoffe", "Polyethylen (LDPE, HDPE) und Polypropylen (PP)"],
      [
        "Reaktor",
        "Gerührter Chargenreaktor mit Sand als Wärmeträger im Rechenmodell",
      ],
      [
        "Produkttrennung",
        "Wassergekühlte Kondensation, Ölabscheidung und Restgas",
      ],
      [
        "Beheizung",
        "Elektrische Heizbänder und ergänzende Wärme aus Prozessgas",
      ],
      [
        "Entwicklungsstufen",
        "Prototyp ohne Photovoltaik, Pilotanlage in Nuquí mit Solarstrom und Speicher geplant",
      ],
    ],
    goal: "Welche Messungen helfen uns weiter?",
    cols: ["Fragestellung", "Proben und Messgrößen", "Auswertung"],
    rows: [
      [
        "Stoffbilanz",
        "Einsatzmaterial, Kondensat und Feststoff wiegen. Gasmenge und Gaszusammensetzung erfassen.",
        "Ausbeuten je Charge vergleichen und die Differenz zur eingesetzten Masse ausweisen.",
      ],
      [
        "Ölqualität",
        "Dichte, Viskosität, Flammpunkt, Heizwert sowie Wasser- und Halogengehalt bestimmen.",
        "Unterschiede zwischen Kunststoffmischungen und den Bedarf an weiterer Aufbereitung erkennen.",
      ],
      [
        "Wärmebedarf",
        "Stromverbrauch und Temperaturverlauf mit Gasmenge und Heizwert zeitlich abgleichen.",
        "Aufheizphase und Reaktionsphase getrennt bilanzieren. Modellannahmen mit Messdaten vergleichen.",
      ],
    ],
    method: "Verfahren und Bilanzgrenzen",
    sections: [
      [
        "Einsatzmaterial und Reaktor",
        "Wir wollen definierte Kunststoffchargen mit dokumentierter Zusammensetzung vergleichen. Im gerührten Reaktor erfolgt die thermische Zersetzung unter Sauerstoffausschluss. Der Einfluss der Durchmischung auf den Wärmeeintrag ist eine zentrale Versuchsfrage.",
      ],
      [
        "Kondensation und Probenahme",
        "Beim Abkühlen kondensiert ein Teil der Dämpfe. Für vergleichbare Analysen sollen Entnahmezeitpunkt, Probenmenge, Kühlbedingungen und Lagerung jeder Ölprobe dokumentiert werden. Pyrolyseöl ist ein Zwischenprodukt. Die Eignung als Bootskraftstoff ist damit noch nicht belegt.",
      ],
      [
        "Prozessgas und Wärmeübertragung",
        "Beim Kaltstart liefern elektrische Heizbänder die Wärme. Sobald Gas anfällt, soll ein externer Brenner einen Teil davon nutzen und Wärme über den Reaktorboden übertragen. Der nutzbare Beitrag hängt von Gasangebot, gleichzeitigem Wärmebedarf und übertragbarer Leistung ab. Für Überschussgas sieht das Modell eine Fackel vor. Die dort frei werdende Wärme zählt nicht als Nutzwärme.",
      ],
      [
        "Stromversorgung und Validierung",
        "Die erste Versuchsreihe soll den Strombedarf des Reaktors je Charge erfassen. Für die spätere Solarauslegung in Nuquí müssen zusätzlich Antriebe, Kühlung, Wärmeverluste und Lastspitzen berücksichtigt werden. Die bisherigen Energiebilanzen sind Modellrechnungen, keine Messwerte.",
      ],
      [
        "Sicherheit und Versuchsplanung",
        "Vor Versuchen sind mit dem Labor unter anderem Gasführung, Drucküberwachung, Brand- und Explosionsschutz sowie Probenübergabe und Entsorgung abzustimmen. Die Konzeptzeichnung ist kein freigegebenes Anlagenschema.",
      ],
    ],
    invite: "Was kann Ihr Labor beitragen?",
    ask: "Hilfreich sind Angaben zu verfügbaren Messverfahren, benötigten Probenmengen und möglichen Versuchszeiträumen. Proben und Termine stimmen wir vorab gemeinsam ab.",
  },
  en: {
    back: "Back to the process",
    tag: "Engineering & laboratory partnerships",
    title: "From plastic",
    accent: "to sample.",
    lead: "We are looking for laboratories to help characterise our first prototype. Our priorities are product yields, oil quality and energy demand per batch.",
    action: "Discuss a lab partnership",
    download: "Download technical data sheet",
    updated: "Updated",
    status: "Concept design · Preparing trials",
    profile: "Technical overview",
    specs: [
      ["Feedstock", "Polyethylene (LDPE, HDPE) and polypropylene (PP)"],
      [
        "Reactor",
        "Stirred batch reactor with sand as a heat carrier in the model",
      ],
      [
        "Separation",
        "Water-cooled condensation, oil separation and residual gas",
      ],
      ["Heating", "Electric heating bands supplemented by process gas heat"],
      [
        "Development",
        "Prototype without photovoltaics, followed by a planned solar-powered pilot with storage in Nuquí",
      ],
    ],
    goal: "What could we measure together?",
    cols: ["Question", "Samples and measurements", "Analysis"],
    rows: [
      [
        "Mass balance",
        "Weigh feed, condensate and solids. Measure gas volume and composition.",
        "Compare batch yields and report the gap between input mass and recovered products.",
      ],
      [
        "Oil quality",
        "Determine density, viscosity, flash point, heating value, water and halogen content.",
        "Identify differences between plastic mixtures and further processing needs.",
      ],
      [
        "Heat demand",
        "Align electricity use and temperature profiles with gas production and heating value over time.",
        "Balance warm-up and reaction separately. Compare the model with measurements.",
      ],
    ],
    method: "Process and system boundaries",
    sections: [
      [
        "Feedstock and reactor",
        "We plan to compare batches of known composition. The stirred reactor decomposes plastics in the absence of oxygen. A key question is how mixing affects heat transfer.",
      ],
      [
        "Condensation and sampling",
        "Some vapours condense on cooling. We propose recording sampling times, quantities, cooling and storage conditions for each oil sample. Pyrolysis oil is an intermediate product. Suitability as a marine fuel has yet to be demonstrated.",
      ],
      [
        "Process gas and heat transfer",
        "Electric bands supply heat at cold start. Once gas is available, an external burner would use part of it to transfer heat through the reactor base. Gas supply, concurrent demand and heat transfer capacity limit useful heat. The model routes excess gas to a flare and excludes that heat from useful output.",
      ],
      [
        "Power supply and validation",
        "Initial trials should measure reactor electricity use per batch. Sizing a future solar system in Nuquí also requires data on drives, cooling, heat losses and peak loads. Current energy balances are model estimates, not measured performance.",
      ],
      [
        "Safety and planning",
        "Before trials, the laboratory and project team must review gas handling, pressure monitoring, fire and explosion protection, sample transfer and disposal. The illustration is a concept, not an approved engineering drawing.",
      ],
    ],
    invite: "How could your laboratory contribute?",
    ask: "Tell us which methods you offer, the sample sizes required and potential dates. We will agree on samples and timing together.",
  },
  es: {
    back: "Volver al proceso",
    tag: "Tecnología y colaboración con laboratorios",
    title: "Del plástico",
    accent: "a la muestra.",
    lead: "Buscamos laboratorios para caracterizar nuestro primer prototipo. Nos interesa conocer el rendimiento de cada fracción, la calidad del aceite y la demanda energética por lote.",
    action: "Proponer una colaboración",
    download: "Descargar ficha técnica",
    updated: "Actualizado",
    status: "Diseño conceptual · Ensayos en preparación",
    profile: "Ficha técnica",
    specs: [
      ["Materia prima", "Polietileno (LDPE, HDPE) y polipropileno (PP)"],
      [
        "Reactor",
        "Reactor por lotes con agitación y arena como medio de transferencia térmica en el modelo",
      ],
      [
        "Separación",
        "Condensación con refrigeración por agua, separación de aceite y gas residual",
      ],
      [
        "Calentamiento",
        "Bandas eléctricas y aporte adicional de calor mediante gas de proceso",
      ],
      [
        "Etapas",
        "Prototipo sin paneles solares y futura planta piloto en Nuquí con energía fotovoltaica y almacenamiento",
      ],
    ],
    goal: "¿Qué podemos medir juntos?",
    cols: ["Objetivo", "Muestras y mediciones", "Evaluación"],
    rows: [
      [
        "Balance de masa",
        "Pesar la carga, el condensado y los sólidos. Medir el volumen y la composición del gas.",
        "Comparar rendimientos por lote e indicar la diferencia entre la masa inicial y los productos recuperados.",
      ],
      [
        "Calidad del aceite",
        "Medir densidad, viscosidad, punto de inflamación, poder calorífico y contenido de agua y halógenos.",
        "Comparar mezclas de plásticos y determinar las necesidades de tratamiento posterior.",
      ],
      [
        "Demanda térmica",
        "Relacionar el consumo eléctrico y la temperatura con la producción de gas y su poder calorífico a lo largo del tiempo.",
        "Evaluar por separado el calentamiento inicial y la reacción. Contrastar el modelo con mediciones.",
      ],
    ],
    method: "Proceso y límites del balance",
    sections: [
      [
        "Materia prima y reactor",
        "Queremos comparar lotes de composición conocida. En el reactor con agitación, los plásticos se descomponen en ausencia de oxígeno. Nos interesa evaluar cómo influye la agitación en la transferencia de calor.",
      ],
      [
        "Condensación y muestreo",
        "Al enfriarse, parte de los vapores se condensa. Proponemos registrar la hora de muestreo, la cantidad y las condiciones de enfriamiento y almacenamiento de cada muestra. El aceite de pirólisis es un producto intermedio. Aún hay que evaluar su uso como combustible para embarcaciones.",
      ],
      [
        "Gas de proceso y transferencia de calor",
        "En el arranque en frío se utilizan bandas eléctricas. Cuando se genere gas, un quemador externo podrá aprovechar una parte para aportar calor por la base del reactor. El aporte útil depende del gas disponible, la demanda simultánea y la capacidad de transferencia térmica. El modelo contempla una antorcha para el excedente y excluye ese calor del balance útil.",
      ],
      [
        "Electricidad y validación",
        "Los primeros ensayos permitirán estimar el consumo eléctrico del reactor por lote. Para dimensionar el sistema solar en Nuquí se deben considerar también los motores, la refrigeración, las pérdidas térmicas y los picos de demanda. Los balances actuales son estimaciones del modelo, no mediciones.",
      ],
      [
        "Seguridad y planificación",
        "Antes de los ensayos, el laboratorio y el equipo deberán revisar la gestión de gases, el control de presión, la protección contra incendios y explosiones, la entrega de muestras y la eliminación de residuos. El gráfico es conceptual y no constituye un plano aprobado.",
      ],
    ],
    invite: "¿Cómo puede colaborar su laboratorio?",
    ask: "Indíquenos los métodos disponibles, la cantidad de muestra requerida y las posibles fechas. Acordaremos de antemano las muestras y el calendario.",
  },
};
