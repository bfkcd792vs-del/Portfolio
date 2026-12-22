const fr = {
  faces: { label: "Face du site", work: "Métier", life: "Passions" },
  nav: { label: "Sections", path: "Expériences", education: "Formation", projects: "Projets", tools: "Outils", contact: "Contact" },
  language: { label: "Switch to English", short: "EN" },
  hero: {
    work: "Étudiant ingénieur à Mines Nancy",
    life: "Garage, sports collectifs, montagne, photo",
    watch: "Montre squelette en trois dimensions. Un clic la retourne et change de face.",
  },
  links: { cvFr: "CV en français", cvEn: "Resume in English", linkedin: "LinkedIn", email: "E-mail" },
  intro: {
    title: "Du garage familial à l'école d'ingénieurs",
    paragraphs: [
      "J'ai commencé comme apprenti mécanicien. Aujourd'hui, je termine mes études d'ingénieur à Mines Nancy, avec un diplôme de management en parallèle.",
      "Ce que j'aime : comprendre comment une entreprise travaille, puis créer les outils qui lui simplifient la vie.",
    ],
  },
  experience: {
    title: "Expériences",
    entries: [
      { place: "Jaeger-LeCoultre", role: "Stage en production", text: "", period: "À partir du 15 mars 2027, pendant 6 mois" },
      {
        place: "Chanel",
        role: "Stage aux achats, Horlogerie & Joaillerie (G&F Châtelain)",
        text: "J'ai créé un outil qui repère les fournisseurs à risque, parmi environ 200, et les tableaux de bord qui suivent les dépenses.",
        period: "Avril à août 2026",
      },
      {
        place: "Stellantis",
        role: "Stage en recherche et développement, centre technique de Belchamp",
        text: "J'ai préparé et analysé les essais d'un nouveau disque de frein.",
        period: "Mars à août 2025",
      },
      {
        place: "Garage Feneis",
        role: "Apprenti mécanicien, au garage familial et au Garage André",
        text: "Cinq ans à diagnostiquer et réparer des voitures, et un premier prix au concours national des apprentis BMW.",
        period: "2018 à 2023",
      },
    ],
  },
  education: {
    title: "Formation",
    main: [
      {
        school: "Mines Nancy",
        degree: "Diplôme d'ingénieur",
        text: "Génie industriel et matériaux : organiser une production, l'améliorer, choisir les bons procédés.",
        period: "2024 à 2027",
      },
      {
        school: "IAE Nancy",
        degree: "Master Management et Administration des Entreprises",
        text: "Double diplôme : finance, contrôle de gestion, stratégie et droit.",
        period: "2026 à 2027",
      },
    ],
    before: [
      { degree: "Classe préparatoire ATS", school: "Lycée Louis Armand, Mulhouse", period: "2023 à 2024" },
      { degree: "BTS Maintenance des véhicules, en apprentissage", school: "Lycée Émile Mathis, Schiltigheim", period: "2021 à 2023" },
    ],
  },
  projects: {
    title: "Projets",
    need: "Le besoin",
    made: "Ce que je construis",
    status: "Où ça en est",
    loop: {
      label: "Exemple fictif d'une commande suivie par les trois outils",
      note: "Exemple fictif",
      steps: [
        { title: "Le devis", text: "Une bibliothèque sur mesure", value: "40 h", unit: "prévues" },
        { title: "L'atelier", text: "Les heures notées sur tablette", value: "46 h", unit: "passées" },
        { title: "Le planning", text: "Une nouvelle commande en mars ?", value: "Oui", unit: "il reste 60 h" },
      ],
    },
    parts: { camera: "La caméra cherche un visage", motors: "Les moteurs la font tourner", computer: "Le mini-ordinateur décide" },
  },
  tools: {
    title: "Mes outils",
    hover: "Passe sur une touche.",
    touch: "Touche le clavier.",
    label: "Clavier en trois dimensions, une touche par outil",
  },
  album: {
    award: "Première place au concours national BMW",
    engine: { alt: "Victor penché sur un moteur", title: "Le garage familial", note: "Cinq ans d'apprentissage" },
    under: { alt: "Victor sous une voiture levée" },
    duo: { alt: "Victor et son coéquipier devant la voiture du concours", title: "Challenge Écoles BMW", note: "Avril 2023" },
    prize: { alt: "Cadre du premier prix, catégorie BTS MV, moteur B48", title: "Le trophée" },
    football: { alt: "Victor frappe un ballon sous le maillot de Mines Nancy", title: "Les sports collectifs", note: "Mines Nancy" },
    mountain: { alt: "Victor à ski face aux montagnes", title: "La montagne" },
    hiking: { alt: "Victor assis en randonnée", title: "La marche" },
    photo: { alt: "Victor en forêt, l'appareil photo à l'œil", title: "La photo" },
  },
  contact: { copy: "Copier l'adresse", copied: "Adresse copiée", failed: "Copie impossible" },
  notFound: { title: "Cette page n'existe pas", back: "Revenir à l'accueil" },
};

export type Translations = typeof fr;

const en: Translations = {
  faces: { label: "Side of the site", work: "Work", life: "Passions" },
  nav: { label: "Sections", path: "Experience", education: "Education", projects: "Projects", tools: "Tools", contact: "Contact" },
  language: { label: "Passer en français", short: "FR" },
  hero: {
    work: "Engineering student at Mines Nancy",
    life: "Garage, team sports, mountains, photography",
    watch: "Three-dimensional skeleton watch. A click turns it over and switches sides.",
  },
  links: { cvFr: "CV en français", cvEn: "Resume in English", linkedin: "LinkedIn", email: "Email" },
  intro: {
    title: "From the family garage to engineering school",
    paragraphs: [
      "I started out as an apprentice mechanic. Today I am finishing my engineering degree at Mines Nancy, with a management degree alongside.",
      "What I enjoy: understanding how a company works, then building the tools that make its life easier.",
    ],
  },
  experience: {
    title: "Experience",
    entries: [
      { place: "Jaeger-LeCoultre", role: "Production internship", text: "", period: "From 15 March 2027, for 6 months" },
      {
        place: "Chanel",
        role: "Purchasing internship, Watchmaking & Jewelry (G&F Châtelain)",
        text: "I built a tool that spots at-risk suppliers among about 200, and the dashboards that track spending.",
        period: "April to August 2026",
      },
      {
        place: "Stellantis",
        role: "Research and development internship, Belchamp technical centre",
        text: "I prepared and analysed the tests of a new brake disc.",
        period: "March to August 2025",
      },
      {
        place: "Garage Feneis",
        role: "Apprentice mechanic, at the family garage and Garage André",
        text: "Five years diagnosing and repairing cars, and first prize in the BMW national apprentice competition.",
        period: "2018 to 2023",
      },
    ],
  },
  education: {
    title: "Education",
    main: [
      {
        school: "Mines Nancy",
        degree: "Engineering degree",
        text: "Industrial engineering and materials: organising production, improving it, choosing the right processes.",
        period: "2024 to 2027",
      },
      {
        school: "IAE Nancy",
        degree: "Master in Management and Business Administration",
        text: "Dual degree: finance, management control, strategy and law.",
        period: "2026 to 2027",
      },
    ],
    before: [
      { degree: "ATS preparatory class", school: "Lycée Louis Armand, Mulhouse", period: "2023 to 2024" },
      { degree: "BTS in Automotive Maintenance, apprenticeship", school: "Lycée Émile Mathis, Schiltigheim", period: "2021 to 2023" },
    ],
  },
  projects: {
    title: "Projects",
    need: "The need",
    made: "What I am building",
    status: "Where it stands",
    loop: {
      label: "Fictional example of an order followed by the three tools",
      note: "Fictional example",
      steps: [
        { title: "The quote", text: "A made-to-measure bookcase", value: "40 h", unit: "planned" },
        { title: "The workshop", text: "Hours logged on a tablet", value: "46 h", unit: "worked" },
        { title: "The schedule", text: "Room for a new order in March?", value: "Yes", unit: "60 h left" },
      ],
    },
    parts: { camera: "The camera looks for a face", motors: "The motors turn it", computer: "The mini computer decides" },
  },
  tools: {
    title: "My tools",
    hover: "Hover over a key.",
    touch: "Tap the keyboard.",
    label: "Three-dimensional keyboard, one key per tool",
  },
  album: {
    award: "First place in the BMW national competition",
    engine: { alt: "Victor leaning over an engine", title: "The family garage", note: "Five years of apprenticeship" },
    under: { alt: "Victor under a lifted car" },
    duo: { alt: "Victor and his teammate in front of the competition car", title: "BMW Challenge Écoles", note: "April 2023" },
    prize: { alt: "Framed first prize, BTS MV category, B48 engine", title: "The trophy" },
    football: { alt: "Victor striking a ball in the Mines Nancy shirt", title: "Team sports", note: "Mines Nancy" },
    mountain: { alt: "Victor on skis facing the mountains", title: "The mountains" },
    hiking: { alt: "Victor sitting down on a hike", title: "Hiking" },
    photo: { alt: "Victor in a forest, camera to his eye", title: "Photography" },
  },
  contact: { copy: "Copy address", copied: "Address copied", failed: "Could not copy" },
  notFound: { title: "This page does not exist", back: "Back to the home page" },
};

export const translations = { fr, en };

export type Lang = keyof typeof translations;
