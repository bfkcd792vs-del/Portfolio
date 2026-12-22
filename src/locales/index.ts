const fr = {
  faces: { label: "Face du site", work: "Métier", life: "Passions" },
  nav: { label: "Sections", projects: "Projets", path: "Parcours", tools: "Outils", contact: "Contact" },
  language: { label: "Switch to English", short: "EN" },
  hero: {
    work: "Étudiant ingénieur à Mines Nancy",
    life: "Garage, football, montagne, photo",
    watch: "Montre squelette en trois dimensions. Un clic la retourne et change de face.",
  },
  links: { cvFr: "CV en français", cvEn: "Resume in English", linkedin: "LinkedIn", email: "E-mail" },
  scales: [
    { title: "La pièce", text: "Stellantis. Un disque de frein, un nouveau matériau, des essais." },
    { title: "La chaîne", text: "Chanel Horlogerie & Joaillerie. Environ 200 fournisseurs et leurs risques." },
    { title: "L'entreprise", text: "Mes projets. Du devis à l'atelier, des outils qui se parlent." },
  ],
  loadPlan: {
    label: "Exemple : quatre affaires sur trois ateliers, la quatrième dépasse la capacité",
    workshops: ["Menuiserie", "Finitions", "Tapisserie"],
  },
  experience: {
    title: "Expérience",
    entries: [
      { period: "2026", title: "Transformation des achats", place: "Chanel", detail: "Horlogerie & Joaillerie, G&F Châtelain" },
      { period: "2025", title: "Assistant ingénieur R&D", place: "Stellantis", detail: "Belchamp" },
      { period: "2018–2023", title: "Apprenti mécanicien", place: "Garage Feneis", detail: "aussi au Garage André" },
    ],
  },
  education: {
    title: "Formation",
    entries: [
      { period: "2024–2027", title: "Diplôme d'ingénieur", place: "Mines Nancy, Génie Industriel & Matériaux" },
      { period: "2026–2027", title: "Master Management et Administration des Entreprises", place: "IAE Nancy, double diplôme" },
      { period: "2023–2024", title: "Classe préparatoire ATS", place: "Lycée Louis Armand, Mulhouse" },
      { period: "2021–2023", title: "BTS Maintenance des véhicules", place: "Lycée Émile Mathis, Schiltigheim" },
    ],
  },
  tools: {
    title: "Mes outils",
    hover: "Passe sur une touche.",
    touch: "Touche le clavier.",
    label: "Clavier en trois dimensions, une touche par outil",
  },
  album: {
    engine: { alt: "Victor penché sur un moteur", title: "Le garage familial", note: "Cinq ans d'apprentissage" },
    under: { alt: "Victor sous une voiture levée" },
    duo: { alt: "Victor et son coéquipier devant la voiture du concours", title: "Premier prix, Challenge Écoles BMW", note: "À deux, avril 2023" },
    prize: { alt: "Cadre du premier prix, catégorie BTS MV, moteur B48" },
    football: { alt: "Victor frappe un ballon sous le maillot de Mines Nancy", title: "Le football", note: "Mines Nancy" },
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
  nav: { label: "Sections", projects: "Projects", path: "Background", tools: "Tools", contact: "Contact" },
  language: { label: "Passer en français", short: "FR" },
  hero: {
    work: "Engineering student at Mines Nancy",
    life: "Garage, football, mountains, photography",
    watch: "Three-dimensional skeleton watch. A click turns it over and switches sides.",
  },
  links: { cvFr: "CV en français", cvEn: "Resume in English", linkedin: "LinkedIn", email: "Email" },
  scales: [
    { title: "The part", text: "Stellantis. A brake disc, a new material, tests." },
    { title: "The chain", text: "Chanel Watchmaking & Jewelry. About 200 suppliers and their risks." },
    { title: "The company", text: "My projects. From quote to workshop, tools that talk to each other." },
  ],
  loadPlan: {
    label: "Example: four jobs across three workshops, the fourth exceeds capacity",
    workshops: ["Joinery", "Finishing", "Upholstery"],
  },
  experience: {
    title: "Experience",
    entries: [
      { period: "2026", title: "Purchasing transformation", place: "Chanel", detail: "Watchmaking & Jewelry, G&F Châtelain" },
      { period: "2025", title: "R&D engineering intern", place: "Stellantis", detail: "Belchamp" },
      { period: "2018–2023", title: "Apprentice mechanic", place: "Garage Feneis", detail: "also at Garage André" },
    ],
  },
  education: {
    title: "Education",
    entries: [
      { period: "2024–2027", title: "Engineering degree", place: "Mines Nancy, Industrial Engineering & Materials" },
      { period: "2026–2027", title: "Master in Management and Business Administration", place: "IAE Nancy, dual degree" },
      { period: "2023–2024", title: "ATS preparatory class", place: "Lycée Louis Armand, Mulhouse" },
      { period: "2021–2023", title: "BTS in Automotive Maintenance", place: "Lycée Émile Mathis, Schiltigheim" },
    ],
  },
  tools: {
    title: "My tools",
    hover: "Hover over a key.",
    touch: "Tap the keyboard.",
    label: "Three-dimensional keyboard, one key per tool",
  },
  album: {
    engine: { alt: "Victor leaning over an engine", title: "The family garage", note: "Five years of apprenticeship" },
    under: { alt: "Victor under a lifted car" },
    duo: { alt: "Victor and his teammate in front of the competition car", title: "First prize, BMW Challenge Écoles", note: "As a pair, April 2023" },
    prize: { alt: "Framed first prize, BTS MV category, B48 engine" },
    football: { alt: "Victor striking a ball in the Mines Nancy shirt", title: "Football", note: "Mines Nancy" },
    mountain: { alt: "Victor on skis facing the mountains", title: "The mountains" },
    hiking: { alt: "Victor sitting down on a hike", title: "Hiking" },
    photo: { alt: "Victor in a forest, camera to his eye", title: "Photography" },
  },
  contact: { copy: "Copy address", copied: "Address copied", failed: "Could not copy" },
  notFound: { title: "This page does not exist", back: "Back to the home page" },
};

export const translations = { fr, en };

export type Lang = keyof typeof translations;
