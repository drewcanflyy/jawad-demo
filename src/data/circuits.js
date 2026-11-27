// Circuits & Treks data for Jawad Atlas Maroc
export const WHATSAPP_PHONE = "+212668741160";
export const WHATSAPP_RAW = "212668741160";

export const CIRCUITS_DATA = [
  {
    id: "toubkal-summit",
    category: "sommet",
    categoryLabel: "Sommet & Aventure",
    title: "Ascension du Mont Toubkal (4 167 m)",
    subtitle: "Le plus haut sommet d'Afrique du Nord, accessible et sécurisé avec Jawad.",
    duration: "2 à 3 Jours",
    altitude: "4 167 m",
    difficulty: "Modéré / Soutenu",
    difficultyColor: "badge-terracotta",
    startingPoint: "Imlil (Transfert Marrakech inclus)",
    priceIndicative: "À partir de 1 600 DH / pers.",
    image: "https://plus.unsplash.com/premium_photo-1674156433236-2338418ec4d9?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Lever de soleil inoubliable sur les crêtes de l'Atlas",
      "Équipe locale de muletiers et cuisinier d'Imlil",
      "Nuitée au Refuge du Toubkal (3 207 m)",
      "Rythme adapté pour une acclimatation douce et sans danger"
    ],
    itinerary: [
      {
        day: "Jour 1",
        title: "Marrakech → Imlil (1 740 m) → Refuge du Toubkal (3 207 m)",
        desc: "Départ matinal de Marrakech en 4x4 ou minibus. Rencontre avec l'équipe de muletiers à Imlil. Montée le long de la vallée de l'Aït Mizane, halte au marabout de Sidi Chamarouch, déjeuner frais préparé au bord de la rivière. Arrivée au refuge en fin d'après-midi (environ 5h de marche)."
      },
      {
        day: "Jour 2",
        title: "Ascension du Sommet (4 167 m) → Descente à Imlil / Marrakech",
        desc: "Départ à la lueur des lampes frontales (5h du matin). Montée progressive du vallon sud. Sommet atteint au lever du soleil avec un panorama à 360° jusqu'au Sahara. Descente au refuge pour un thé réconfortant et retour à Imlil."
      }
    ],
    included: ["Guide certifié d'État", "Muletiers & transport des bagages", "Repas complets cuisinés frais", "Nuitée en refuge", "Transfert A/R Marrakech"],
    whatsappMessage: "Salam Jawad ! Je suis intéressé(e) par l'Ascension du Toubkal (4 167 m). Nous serions [X] personnes pour la période [Date]. Pouvez-vous m'envoyer les détails et disponibilités ?"
  },
  {
    id: "ounila-valley-telouet",
    category: "culture",
    categoryLabel: "Culture & Kasbahs",
    title: "La Vallée d'Ounila & La Kasbah du Glaoui à Telouet",
    subtitle: "Sur l'ancienne route des caravanes de sel, le fief natal de Jawad.",
    duration: "1 à 2 Jours",
    altitude: "1 850 m",
    difficulty: "Accessible / Familial",
    difficultyColor: "badge-green",
    startingPoint: "Telouet (Départ Marrakech ou Ouarzazate)",
    priceIndicative: "À partir de 850 DH / pers.",
    image: "https://upload.wikimedia.org/wikipedia/commons/1/1e/T%C3%A9louet.JPG",
    highlights: [
      "Visite guidée exclusive de la Kasbah de Telouet (chef-d'œuvre arabo-andalou)",
      "Randonnée à travers les villages ocres de pisé d'Anmiter et Tamdakht",
      "Déjeuner traditionnel chez une famille berbère amie d'enfance de Jawad",
      "Jonction finale vers le célèbre Ksar d'Aït Ben Haddou (UNESCO)"
    ],
    itinerary: [
      {
        day: "Jour 1",
        title: "Marrakech → Col du Tichka (2 260 m) → Telouet & Vallée d'Ounila",
        desc: "Traversée du spectaculaire col du Tizi n'Tichka. Arrivée à Telouet, visite de la Kasbah du Glaoui avec Jawad qui raconte les récits de son grand-père. Randonnée paisible le long des vergers d'amandiers et de l'oued ocre."
      },
      {
        day: "Jour 2 (Option 2J)",
        title: "Anmiter → Tamdakht → Aït Ben Haddou",
        desc: "Descente à pied dans les gorges étroites d'Ounila, exploration des greniers troglodytiques dans la falaise et arrivée triomphale devant les forteresses de terre d'Aït Ben Haddou."
      }
    ],
    included: ["Guide officiel natif de Telouet", "Entrées des Kasbahs", "Déjeuner berbère au feu de bois", "Transport privatisé climatisé"],
    whatsappMessage: "Bonjour Jawad, je souhaite découvrir votre région natale de Telouet et la Vallée de l'Ounila. Nous sommes [X] personnes. Avez-vous de la disponibilité pour [Date] ?"
  },
  {
    id: "berber-villages-zat",
    category: "immersion",
    categoryLabel: "Immersion & Nature",
    title: "Le Tour Secret des Villages Berbères du Haut Atlas",
    subtitle: "Randonnée immersive de village en village, nuits chez l'habitant & hospitalité pure.",
    duration: "4 à 5 Jours",
    altitude: "1 600 m - 2 600 m",
    difficulty: "Modéré (Accessible à tous randonneurs réguliers)",
    difficultyColor: "badge-amber",
    startingPoint: "Imlil ou Vallée du Zat",
    priceIndicative: "À partir de 2 900 DH / pers.",
    image: "https://plus.unsplash.com/premium_photo-1733493684006-98cbed5d5cbb?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Rencontres chaleureuses et partages de repas avec les familles locales",
      "Sentiers sauvages préservés du tourisme de masse",
      "Pains cuits au four traditionnel Tafarnout et tajines de montagne",
      "Immersion dans les traditions agropastorales séculaires de l'Atlas"
    ],
    itinerary: [
      {
        day: "Jour 1 & 2",
        title: "Vallée d'Imlil → Tacheddirt → Col de Tizi n'Tamatert",
        desc: "Montée vers les plus hauts villages perchés de l'Atlas. Panorama sur les terrasses verdoyantes irriguées par les seguias ancestrales. Nuitée en gîte chez l'habitant avec thé de bienvenue."
      },
      {
        day: "Jour 3 & 4",
        title: "Plateau du Yagour & Gravures Rupestres → Vallée du Zat",
        desc: "Découverte des estives pastorales du Yagour et des gravures préhistoriques de guerriers et de disques solaires. Soirée musicale autour du feu."
      }
    ],
    included: ["Guide de montagne breveté", "Muletiers & intendance", "Hébergement en gîtes de charme chez l'habitant", "Tous les repas & collations"],
    whatsappMessage: "Salam Jawad, nous rêvons d'une immersion dans les villages berbères de 4-5 jours avec nos proches. Pouvez-vous nous proposer un programme adapté pour [Mois/Date] ?"
  },
  {
    id: "mgoun-traversee",
    category: "sommet",
    categoryLabel: "Grande Aventure",
    title: "Grande Traversée du Massif du M'Goun (4 068 m)",
    subtitle: "Des crêtes vertigineuses aux gorges aquatiques d'Achaabou les pieds dans l'eau.",
    duration: "6 Jours",
    altitude: "4 068 m",
    difficulty: "Sportif & Aventure",
    difficultyColor: "badge-terracotta",
    startingPoint: "Vallée des Aït Bougmez (La Vallée Heureuse)",
    priceIndicative: "À partir de 4 600 DH / pers.",
    image: "https://plus.unsplash.com/premium_photo-1697729885210-41d99b8a8688?auto=format&fit=crop&w=1200&q=80",
    highlights: [
      "Ascension de la longue crête spectaculaire du M'Goun à plus de 4 000 m",
      "Descente les pieds dans l'eau des spectaculaires gorges d'Achaabou",
      "Bivouacs sous la voie lactée la plus pure du Maroc",
      "La Vallée Heureuse des Aït Bougmez et ses greniers fortifiés"
    ],
    itinerary: [
      {
        day: "Jour 1 - 2",
        title: "Aït Bougmez → Bergeries d'Arouss → Plateau de Tarkeddit",
        desc: "Randonnée le long des vergers de pommiers puis montée vers le refuge de Tarkeddit face à la barrière du M'Goun."
      },
      {
        day: "Jour 3 - 6",
        title: "Crête du M'Goun (4 068 m) → Gorges d'Achaabou → Vallée des Roses",
        desc: "Journée reine sur la crête calcaire, puis canyoning doux dans les eaux cristallines des gorges avant d'atteindre la verdoyante vallée des Roses."
      }
    ],
    included: ["Guide accompagnateur officiel", "Équipe complète de muletiers & cuisinier", "Matériel de bivouac & tentes", "Tous transferts"],
    whatsappMessage: "Bonjour Jawad, je suis intéressé par la Grande Traversée du M'Goun (6 jours). Nous sommes [X] randonneurs confirmés. Est-ce possible en [Mois] ?"
  }
];

export const TESTIMONIALS_DATA = [
  {
    name: "Thomas & Élodie Martin",
    origin: "Lyon, France",
    trek: "Ascension du Toubkal (3 Jours)",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "Octobre 2024",
    text: "Partir avec Jawad, ce n'est pas faire une rando avec une agence impersonnelle. C'est être accueilli comme un membre de sa famille. Il connaît chaque pierre du Toubkal, chaque rafale de vent. Au sommet, on pleurait d'émotion. Et le tajine préparé par son équipe au refuge était le meilleur de tout notre séjour au Maroc !"
  },
  {
    name: "Dr. Marc Vandenameele",
    origin: "Bruxelles, Belgique",
    trek: "Vallée d'Ounila & Telouet (2 Jours)",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "Septembre 2024",
    text: "Jawad est un puit de science sur l'histoire de Telouet et du Glaoui. Se promener avec lui dans son village natal ouvre des portes qu'aucun touriste ordinaire ne peut franchir. Le thé à la menthe chez l'habitant avec le pain tout chaud sorti du four restera un de mes plus beaux souvenirs de voyage."
  },
  {
    name: "Sarah Jenkins & friends",
    origin: "Bristol, UK",
    trek: "Berber Villages Trek (4 Days)",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80",
    rating: 5,
    date: "Mai 2024",
    text: "Unbeatable experience. Jawad managed every single detail with immense calm and warmth. The pace was gentle, the mountain scenery breathtaking, and knowing our payment goes 100% to local muleteers and village homes instead of a multinational middleman made all the difference."
  }
];

export const FAQS_DATA = [
  {
    q: "Faut-il être un alpiniste chevronné pour gravir le Toubkal ?",
    a: "Non, en période estivale et automnale (mai à octobre), le Toubkal est un trek de randonnée pédestre en haute altitude sans difficulté technique d'escalade. Il requiert une bonne condition physique générale (5 à 7h de marche par jour avec dénivelé). Jawad adapte toujours le tempo de marche pour favoriser une excellente acclimatation."
  },
  {
    q: "Pourquoi réserver en direct avec Jawad plutôt que sur une plateforme en ligne ?",
    a: "En réservant directement avec Jawad : 1) Vous évitez les 25 à 35% de commissions des intermédiaires, 2) 100% de votre argent rémunère dignement les muletiers, cuisiniers et gîtes de la région de Telouet et de l'Atlas, 3) Vous dialoguez dès la première minute avec votre vrai guide, pas avec un standard téléphonique à Paris ou Londres."
  },
  {
    q: "Comment sont organisés les repas et l'eau durant le trek ?",
    a: "Notre cuisinier de montagne prépare des repas frais et équilibrés : salades marocaines composées le midi, soupes revigorantes (harira, chorba) et tajines mijotés le soir. Les régimes végétariens, sans gluten ou autres sont pris en charge avec plaisir sur simple demande préalable."
  },
  {
    q: "Où se passe le rendez-vous pour le départ ?",
    a: "Jawad organise votre prise en charge directe à votre hôtel ou Riad à Marrakech, à l'aéroport Marrakech-Ménara, ou directement à Ouarzazate selon votre circuit. Les transferts s'effectuent en véhicules touristiques agréés et climatisés."
  }
];
