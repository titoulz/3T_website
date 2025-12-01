const carsData = [
    {
        id: 1,
        name: "Audi R8",
        category: "Supercar",
        price: "946€",
        priceUnit: "/mois",
        image: "assets/audi.png",
        specs: {
            power: "570 ch",
            acceleration: "0-100: 3.4s",
            transmission: "Automatique",
            seats: "2 places",
            fuel: "Essence"
        },
        description: "L'Audi R8 incarne la sportivité à l'état pur. Avec son moteur V10 atmosphérique rugissant, elle offre des sensations de conduite inégalées. Son design affûté et sa technologie de pointe en font une véritable bête de course homologuée pour la route.",
        features: ["Moteur V10", "Virtual Cockpit", "Transmission Quattro", "Sièges baquets"]
    },
    {
        id: 2,
        name: "BMW M3",
        category: "Berline Sportive",
        price: "495€",
        priceUnit: "/mois",
        image: "assets/bm.png",
        specs: {
            power: "510 ch",
            acceleration: "0-100: 3.9s",
            transmission: "Automatique",
            seats: "5 places",
            fuel: "Essence"
        },
        description: "La BMW M3 est la référence des berlines sportives. Alliant polyvalence au quotidien et performances sur circuit, elle séduit par son agilité et son moteur 6 cylindres en ligne biturbo. Un équilibre parfait entre confort et radicalité.",
        features: ["M Drive Professional", "Sièges M Carbon", "Affichage tête haute", "Différentiel M Sport"]
    },
    {
        id: 3,
        name: "Lamborghini Huracan STO",
        category: "Supercar",
        price: "Sur devis",
        priceUnit: "/jour",
        image: "assets/lambo.png",
        specs: {
            power: "640 ch",
            acceleration: "0-100: 3.0s",
            transmission: "Automatique",
            seats: "2 places",
            fuel: "Essence"
        },
        description: "La Lamborghini Huracán STO (Super Trofeo Omologata) est une voiture de course homologuée pour la route. Inspirée de l'héritage de la course automobile de Lamborghini Squadra Corse, elle offre une aérodynamique extrême et une dynamique de conduite ultra-précise.",
        features: ["Aérodynamique active", "Freins CCM-R", "Mode de conduite STO", "Carrosserie carbone"]
    },
    {
        id: 4,
        name: "Mercedes G63 AMG",
        category: "SUV Légendaire",
        price: "3284€",
        priceUnit: "/mois",
        image: "assets/multipla.png",
        specs: {
            power: "585 ch",
            acceleration: "0-100: 4.5s",
            transmission: "Automatique",
            seats: "5 places",
            fuel: "Essence"
        },
        description: "L'icône du tout-terrain. Le Mercedes-AMG G 63 impressionne par sa puissance expressive et son design intemporel. Son moteur V8 biturbo AMG de 4,0 litres délivre une puissance phénoménale, tandis que son intérieur offre un luxe moderne et une technologie de pointe.",
        features: ["Échappement AMG Performance", "Blocages de différentiel", "Widescreen Cockpit", "Sièges multicontours"]
    },
    {
        id: 5,
        name: "Bentley Continental GT",
        category: "Grand Tourisme",
        price: "1533€",
        priceUnit: "/mois",
        image: "assets/audi.png",
        specs: {
            power: "550 ch",
            acceleration: "0-100: 4.0s",
            transmission: "Automatique",
            seats: "4 places",
            fuel: "Essence"
        },
        description: "La Bentley Continental GT est la définition même du Grand Tourisme. Elle allie un savoir-faire artisanal exceptionnel à des performances de supercar. Chaque détail a été pensé pour offrir un confort absolu et une expérience de conduite exaltante.",
        features: ["Cuir capitonné", "Placages bois précieux", "Système audio Naim", "Écran rotatif Bentley"]
    },
    {
        id: 6,
        name: "Ferrari Roma",
        category: "Coupé Sport",
        price: "2100€",
        priceUnit: "/mois",
        image: "assets/ferrari.png",
        specs: {
            power: "620 ch",
            acceleration: "0-100: 3.4s",
            transmission: "Automatique",
            seats: "2+2 places",
            fuel: "Essence"
        },
        description: "La Ferrari Roma, avec son design intemporel et raffiné, incarne la 'Dolce Vita' contemporaine. Ce coupé 2+2 à moteur central avant offre des performances de premier ordre et une élégance pure, typique de la marque au cheval cabré.",
        features: ["Manettino 5 positions", "Écran passager", "Phares Matrix LED", "Cockpit numérique"]
    },
    {
        id: 7,
        name: "Audi RS3",
        category: "Sportive Compacte",
        price: "850€",
        priceUnit: "/mois",
        image: "assets/RS3.png",
        specs: {
            power: "400 ch",
            acceleration: "0-100: 3.8s",
            transmission: "Automatique",
            seats: "5 places",
            fuel: "Essence"
        },
        description: "L'Audi RS3 Sportback est la référence absolue de sa catégorie. Son légendaire moteur 5 cylindres 2.5 TFSI offre une sonorité unique et des performances explosives, le tout avec la polyvalence d'une compacte 5 portes.",
        features: ["Moteur 5 cylindres", "RS Torque Splitter", "Virtual Cockpit RS", "Matrix LED"]
    },
    {
        id: 8,
        name: "Volkswagen Golf 8 R",
        category: "Compacte Sportive",
        price: "650€",
        priceUnit: "/mois",
        image: "assets/golf8r.png",
        specs: {
            power: "320 ch",
            acceleration: "0-100: 4.7s",
            transmission: "Automatique",
            seats: "5 places",
            fuel: "Essence"
        },
        description: "La Volkswagen Golf 8 R est la plus puissante des Golf de série. Avec sa transmission intégrale 4MOTION et son mode Drift, elle offre une efficacité redoutable et un plaisir de conduite intense, tout en restant parfaitement utilisable au quotidien.",
        features: ["Transmission 4MOTION", "Mode Drift", "Digital Cockpit Pro", "Échappement Akrapovič"]
    },
    {
        id: 9,
        name: "Mercedes-AMG C63 S",
        category: "Berline Hybride Performance",
        price: "1200€",
        priceUnit: "/mois",
        image: "assets/C63AMG.png",
        specs: {
            power: "680 ch",
            acceleration: "0-100: 3.4s",
            transmission: "Automatique",
            seats: "5 places",
            fuel: "Hybride"
        },
        description: "La nouvelle Mercedes-AMG C 63 S E PERFORMANCE change la donne. Avec sa technologie hybride issue de la Formule 1, elle combine un moteur 4 cylindres le plus puissant au monde avec un moteur électrique pour une puissance système phénoménale de 680 ch.",
        features: ["Technologie E PERFORMANCE", "Roues arrière directrices", "AMG Real Performance Sound", "MBUX"]
    }
];
