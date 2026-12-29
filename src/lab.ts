export const lab = {
  de: {
    back: "Zur Prozessgrafik",
    tag: "Technik & Laborpartnerschaften",
    title: "Vom Kunststoff",
    accent: "zur Probe.",
    lead: "Wir sind BASOLA, ein studentisches Team von Enactus Karlsruhe. Für Nuquí an der kolumbianischen Pazifikküste entwickeln wir eine Anlage, die geeignete Kunststoffabfälle vor Ort in Pyrolyseöl umwandeln soll. Wir bereiten die ersten Versuche vor.",
    action: "Mit dem Team sprechen",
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
    goal: "Drei Beispiele für erste Versuche",
    cols: ["Thema", "Mögliche Messgrößen", "Fragen zur Auswertung"],
    rows: [
      [
        "Stoffbilanz",
        "Massen von Einsatzmaterial, Kondensat und Feststoff sowie Gasmenge und Gaszusammensetzung",
        "Wie unterscheiden sich die Ausbeuten je Charge? Wie viel der eingesetzten Masse findet sich in den Produkten wieder?",
      ],
      [
        "Ölqualität",
        "Dichte, Viskosität, Flammpunkt, Heizwert sowie Wasser- und Halogengehalt",
        "Wie beeinflusst die Kunststoffmischung die Ölqualität? Welche weitere Aufbereitung wäre sinnvoll?",
      ],
      [
        "Wärmebedarf",
        "Zeitlicher Verlauf von Stromverbrauch, Temperatur, Gasmenge und Heizwert des Gases",
        "Wie viel Energie brauchen Aufheizung und Reaktion jeweils? Wie gut stimmen Messwerte und Modell überein?",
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
    invite: "Lernen wir uns kennen",
    ask: "Vielleicht beschäftigt sich Ihr Labor mit ganz anderen Fragen. Wir sind neugierig, was Sie an BASOLA spannend finden und welche Ideen Sie aus Ihrem Fachgebiet mitbringen. Auch wenn Sie erst einmal nur mehr über das Projekt erfahren möchten, freuen wir uns über eine Nachricht.",
  },
  en: {
    back: "Back to the process",
    tag: "Engineering & laboratory partnerships",
    title: "From plastic",
    accent: "to sample.",
    lead: "We are BASOLA, a student team at Enactus Karlsruhe. For Nuquí on Colombia’s Pacific coast, we are developing a system to turn selected plastic waste into pyrolysis oil locally. We are preparing our first trials.",
    action: "Talk to the team",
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
    goal: "Three ideas for early trials",
    cols: ["Topic", "Possible measurements", "Research questions"],
    rows: [
      [
        "Mass balance",
        "Mass of feed, condensate and solids, gas volume and composition",
        "How do yields vary between batches? How much of the input mass is recovered in the products?",
      ],
      [
        "Oil quality",
        "Density, viscosity, flash point, heating value, water and halogen content",
        "How does the mix of plastics affect oil quality? What further treatment might be useful?",
      ],
      [
        "Heat demand",
        "Electricity use, temperature, gas volume and gas heating value over time",
        "How much energy do heating and reaction each require? How closely do measurements match the model?",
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
    invite: "Let’s get to know each other",
    ask: "Your lab may be exploring entirely different questions. We’d love to hear what caught your eye about BASOLA or what ideas come to mind from your field. If you’re simply curious about the project, we’d be happy to tell you more.",
  },
  es: {
    back: "Volver al proceso",
    tag: "Tecnología y colaboración con laboratorios",
    title: "Del plástico",
    accent: "a la muestra.",
    lead: "Somos BASOLA, un equipo estudiantil de Enactus Karlsruhe. Para Nuquí, en la costa pacífica colombiana, estamos desarrollando una planta que permita transformar residuos plásticos seleccionados en aceite de pirólisis en la propia comunidad. Preparamos los primeros ensayos.",
    action: "Contactar con el equipo",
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
    goal: "Tres ideas para los primeros ensayos",
    cols: ["Tema", "Posibles mediciones", "Preguntas de análisis"],
    rows: [
      [
        "Balance de masa",
        "Masa de la carga, del condensado y de los sólidos, volumen y composición del gas",
        "¿Cómo varían los rendimientos entre lotes? ¿Qué parte de la masa inicial se recupera en los productos?",
      ],
      [
        "Calidad del aceite",
        "Densidad, viscosidad, punto de inflamación, poder calorífico y contenido de agua y halógenos",
        "¿Cómo influye la mezcla de plásticos en la calidad del aceite? ¿Qué tratamiento adicional sería útil?",
      ],
      [
        "Demanda térmica",
        "Evolución del consumo eléctrico, la temperatura, el volumen de gas y su poder calorífico",
        "¿Cuánta energía requieren el calentamiento y la reacción por separado? ¿En qué medida coinciden los datos con el modelo?",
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
    invite: "Conozcámonos",
    ask: "Quizá en su laboratorio investiguen temas muy distintos. Nos encantaría saber qué les llamó la atención de BASOLA o qué ideas se les ocurren desde su campo de trabajo. Si por ahora solo quieren conocer mejor el proyecto, escríbannos. Nos dará gusto conversar.",
  },
};
