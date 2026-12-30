export const lab = {
  fr: {
    back: "Retour au procédé",tag:"Ingénierie et partenariats scientifiques",
    title: "Les essais prévus",accent: "en laboratoire.",
    lead:"BASOLA est une équipe étudiante d’Enactus Karlsruhe. À Nuquí, sur la côte pacifique colombienne, nous voulons transformer sur place certains déchets plastiques en huile de pyrolyse. Nous préparons les premiers essais.",
    action:"Contacter l’équipe",download:"Télécharger la fiche technique",updated:"Mise à jour",status:"Conception · Préparation des essais",profile:"Aperçu technique",
    specs:[
     ["Matières","Polyéthylène basse et haute densité (PEBD, PEHD) et polypropylène (PP)"],
     ["Réacteur","Réacteur discontinu agité avec du sable comme caloporteur dans le modèle"],
     ["Séparation","Condensation par refroidissement à l’eau, séparation de l’huile et du gaz résiduel"],
     ["Chauffage","Colliers chauffants électriques et apport de chaleur par combustion du gaz de pyrolyse"],
     ["Développement","Prototype sans panneaux photovoltaïques, puis projet pilote solaire avec stockage à Nuquí"]
    ],
    goal: "Ce que nous allons mesurer",cols:["Sujet","Mesures possibles","Questions de recherche"],
    rows:[
     ["Bilan de masse","Masse de la charge, du condensat et des solides, volume et composition du gaz","Comment les rendements varient-ils entre les lots ? Quelle fraction de la masse initiale retrouve-t-on dans les produits ?"],
     ["Qualité de l’huile","Masse volumique, viscosité, point d’éclair, pouvoir calorifique, teneurs en eau et en halogènes","Comment le mélange de plastiques influe-t-il sur la qualité ? Quels traitements envisager ?"],
     ["Besoins thermiques","Suivi de la consommation électrique, de la température, du volume et du pouvoir calorifique du gaz","Quelle énergie faut-il pour la chauffe et la réaction ? Les mesures concordent-elles avec le modèle ?"]
    ],
    method:"Procédé et périmètre de l’étude",
    sections:[
     ["Matières et réacteur","Nous souhaitons comparer des lots de composition connue. Dans le réacteur, les plastiques se décomposent sous l’effet de la chaleur, en l’absence d’oxygène. Comment le brassage modifie-t-il le transfert de chaleur ?"],
     ["Condensation et prélèvements","Une partie des vapeurs se condense au refroidissement. Pour chaque prélèvement, nous proposons de consigner l’heure, la quantité et les conditions de refroidissement et de stockage. L’huile de pyrolyse est un produit intermédiaire. Son utilisation comme carburant marin reste à démontrer."],
     ["Gaz et transfert thermique","Au démarrage, des colliers chauffants électriques portent le réacteur à la température voulue. Un brûleur externe pourrait ensuite utiliser une partie du gaz pour chauffer le fond du réacteur. La quantité de chaleur utilisable dépend du débit de gaz, des besoins du réacteur à cet instant et de la capacité du système à transmettre la chaleur. Le modèle prévoit de brûler l’excédent à la torche sans comptabiliser cette chaleur comme énergie utile."],
     ["Alimentation et validation","Les premiers essais doivent mesurer la consommation électrique du réacteur par lot. Pour dimensionner l’installation solaire à Nuquí, il nous faut aussi des données sur les moteurs, le refroidissement, les pertes et les pointes de puissance. Les bilans actuels proviennent de simulations."],
     ["Sécurité et préparation","Avant les essais, le laboratoire et l’équipe doivent examiner la gestion des gaz, le contrôle de pression, la prévention des incendies et explosions, le transfert des échantillons et l’élimination des déchets. Le schéma illustre un concept et ne constitue pas un plan technique approuvé."],
      ["Évaluer l’impact environnemental", "Lorsque les plastiques peuvent être recyclés sur place pour fabriquer de nouveaux produits, nous privilégions cette solution. Pour les autres déchets, nous voulons comparer la pyrolyse aux pratiques actuelles à Nuquí. À quantité égale de plastique, nous étudierons le transport, les besoins en énergie, les émissions et les résidus jusqu’à l’utilisation de l’huile."],
    ],
    invite: "Travailler avec BASOLA",ask: "Vous travaillez sur la pyrolyse ou l’analyse des huiles ? Nous aimerions discuter de vos méthodes. Vous pouvez aussi nous proposer une autre piste de recherche."
  },
  de: {
    back: "Zur Prozessgrafik",
    tag: "Technik & Laborpartnerschaften",
    title: "Geplante",
    accent: "Laborversuche.",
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
    goal: "Drei Schwerpunkte für die ersten Versuche",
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
        "Wir vergleichen Kunststoffmischungen mit bekannter Zusammensetzung. Im Reaktor zerfallen die Kunststoffe bei hoher Temperatur ohne Sauerstoff. Wie beeinflusst das Rühren die Wärmeübertragung?",
      ],
      [
        "Kondensation und Probenahme",
        "Beim Abkühlen kondensiert ein Teil der Dämpfe. Für vergleichbare Analysen sollen Entnahmezeitpunkt, Probenmenge, Kühlbedingungen und Lagerung jeder Ölprobe dokumentiert werden. Pyrolyseöl ist ein Zwischenprodukt. Die Eignung als Bootskraftstoff ist damit noch nicht belegt.",
      ],
      [
        "Prozessgas und Wärmeübertragung",
        "Beim Kaltstart liefern elektrische Heizbänder die Wärme. Sobald Gas anfällt, soll ein externer Brenner einen Teil davon nutzen und Wärme über den Reaktorboden übertragen. Wie viel Wärme wir nutzen können, hängt davon ab, wie viel Gas entsteht, wie viel Wärme der Reaktor gerade braucht und wie viel davon sich übertragen lässt. Für Überschussgas sieht das Modell eine Fackel vor. Die dort frei werdende Wärme zählt nicht als Nutzwärme.",
      ],
      [
        "Stromversorgung und Validierung",
        "Die erste Versuchsreihe soll den Strombedarf des Reaktors je Charge erfassen. Um die Solaranlage für Nuquí auszulegen, müssen zusätzlich Antriebe, Kühlung, Wärmeverluste und Lastspitzen berücksichtigt werden. Die bisherigen Energiebilanzen sind Modellrechnungen, keine Messwerte.",
      ],
      [
        "Sicherheit und Versuchsplanung",
        "Vor Versuchen sind mit dem Labor unter anderem Gasführung, Drucküberwachung, Brand- und Explosionsschutz sowie Probenübergabe und Entsorgung abzustimmen. Die Konzeptzeichnung ist kein freigegebenes Anlagenschema.",
      ],
      ["Wie wir die Umweltwirkung bewerten wollen", "Lassen sich aus dem Kunststoff direkt neue Produkte herstellen, hat das Vorrang. Für die übrigen Reste wollen wir die Pyrolyse mit der heutigen Entsorgung in Nuquí vergleichen. Wir betrachten jeweils die gleiche Menge Kunststoff und berücksichtigen Transporte, Energiebedarf, Emissionen und Rückstände bis hin zur Nutzung des Öls."],
    ],
    invite: "Mit BASOLA forschen",
    ask: "Sie untersuchen Kunststoffe oder analysieren Öle? Wir würden gerne erfahren, welche Messverfahren Sie für unsere ersten Proben empfehlen. Auch andere Forschungsideen sind willkommen.",
  },
  en: {
    back: "Back to the process",
    tag: "Engineering & laboratory partnerships",
    title: "Planned",
    accent: "lab tests.",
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
    goal: "What we plan to measure",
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
        "Electric heating bands warm up the reactor at start-up. Once gas is available, an external burner would use part of it to transfer heat through the reactor base. How much heat we can use depends on the gas available, how much heat the reactor needs at the time and how much the system can transfer. The model routes excess gas to a flare and excludes that heat from useful output.",
      ],
      [
        "Power supply and validation",
        "Initial trials should measure reactor electricity use per batch. Designing a solar power system in Nuquí also requires data on drives, cooling, heat losses and peak loads. Current energy balances are model estimates, not measured performance.",
      ],
      [
        "Safety and planning",
        "Before trials, the laboratory and project team must review gas handling, pressure monitoring, fire and explosion protection, sample transfer and disposal. The illustration is a concept, not an approved engineering drawing.",
      ],
      ["Assessing environmental impact", "Where local recyclers can turn plastic directly into new products, we give that option priority. For the remaining waste, we plan to compare pyrolysis with current disposal practices in Nuquí. For equal amounts of plastic we will account for transport, energy use, emissions and residues through to the use of the oil."],
    ],
    invite: "Work with BASOLA",
    ask: "Do you work with plastics or analyse oils? We’d like to hear which methods you’d recommend for our first samples. We’re open to other research ideas, too.",
  },
  es: {
    back: "Volver al proceso",
    tag: "Tecnología y colaboración con laboratorios",
    title: "Ensayos de laboratorio",
    accent: "previstos.",
    lead: "Somos BASOLA, un equipo estudiantil de Enactus Karlsruhe. Para Nuquí, en la costa pacífica colombiana, estamos desarrollando una planta que permita transformar residuos plásticos seleccionados en aceite de pirólisis en la propia comunidad. Preparamos los primeros ensayos.",
    action: "Habla con el equipo",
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
        "Resistencias de banda y calor adicional del gas de pirólisis",
      ],
      [
        "Etapas",
        "Prototipo sin paneles solares y futura planta piloto en Nuquí con energía fotovoltaica y almacenamiento",
      ],
    ],
    goal: "Mediciones previstas",
    cols: ["Tema", "Posibles mediciones", "Preguntas de investigación"],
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
        "Al arrancar, unas resistencias eléctricas de banda calientan el reactor. Cuando se genere gas, un quemador externo podrá aprovechar una parte para aportar calor por la base del reactor. El calor aprovechable depende de cuánto gas se produzca, cuánto calor necesite el reactor en ese momento y cuánto se pueda transferir. El modelo contempla una antorcha para el excedente y excluye ese calor del balance útil.",
      ],
      [
        "Electricidad y validación",
        "Los primeros ensayos permitirán estimar el consumo eléctrico del reactor por lote. Para dimensionar el sistema solar en Nuquí se deben considerar también los motores, la refrigeración, las pérdidas térmicas y los picos de demanda. Los balances actuales son estimaciones del modelo, no mediciones.",
      ],
      [
        "Seguridad y planificación",
        "Antes de los ensayos, el laboratorio y el equipo deberán revisar la gestión de gases, el control de presión, la protección contra incendios y explosiones, la entrega de muestras y la eliminación de residuos. El gráfico es conceptual y no constituye un plano aprobado.",
      ],
      ["Cómo evaluaremos el impacto ambiental", "Si en la comunidad se puede reciclar el plástico para fabricar nuevos productos, damos prioridad a esa opción. Para los residuos restantes queremos comparar la pirólisis con la gestión actual en Nuquí. Para una misma cantidad de plástico tendremos en cuenta el transporte, el consumo de energía, las emisiones y los residuos hasta el uso del aceite."],
    ],
    invite: "Colabora con BASOLA",
    ask: "¿Trabajas con plásticos o analizas aceites? Nos interesa saber qué métodos recomendarías para las primeras muestras. También nos puedes proponer otras líneas de investigación.",
  },
};
