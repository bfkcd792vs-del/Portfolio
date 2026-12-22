import type { StaticImageData } from "next/image";
import type { Lang } from "@/locales";
import erp from "../../public/assets/projects-screenshots/erp-pme/tableau-de-bord.png";
import garage from "../../public/assets/projects-screenshots/garage-management/planning.png";
import camera from "../../public/assets/projects-screenshots/pantilt-face-tracker/1.png";

type ProjectText = { title: string; need: string; made: string; status: string; alt: string };

export type Project = {
  id: "devis-atelier-planning" | "erp-pme" | "garage" | "camera";
  /** Sans image, le projet affiche l'exemple des trois outils. */
  image?: StaticImageData;
} & Record<Lang, ProjectText>;

const projects: Project[] = [
  {
    id: "devis-atelier-planning",
    fr: {
      title: "Savoir ce que coûte vraiment un meuble",
      need: "Une PME de mobilier haut de gamme fait ses devis sans savoir combien d'heures ses ateliers y passent réellement.",
      made: "Trois outils reliés : le devis, le relevé des heures sur tablette, et le planning qui dit si l'on peut accepter une commande de plus.",
      status: "Projet d'école à trois, en cours.",
      alt: "",
    },
    en: {
      title: "Knowing what a piece of furniture really costs",
      need: "A high-end furniture company writes its quotes without knowing how many hours its workshops actually spend.",
      made: "Three linked tools: the quote, hours logged on a tablet, and a schedule that says whether one more order can be accepted.",
      status: "School project in a team of three, ongoing.",
      alt: "",
    },
  },
  {
    id: "erp-pme",
    image: erp,
    fr: {
      title: "Un logiciel pour piloter une petite entreprise",
      need: "Dans un petit atelier, les ventes, le stock et les factures sont souvent éparpillés entre plusieurs fichiers.",
      made: "Un seul logiciel (un ERP) qui réunit tout. L'IA prépare les devis et les commandes, une personne les valide.",
      status: "En développement.",
      alt: "Tableau de bord : chiffre d'affaires, marge, commandes et factures en retard, données de démonstration",
    },
    en: {
      title: "Software to run a small company",
      need: "In a small workshop, sales, stock and invoices are often scattered across several files.",
      made: "One piece of software (an ERP) that brings it all together. AI prepares quotes and orders, a person approves them.",
      status: "In development.",
      alt: "Dashboard in French: revenue, margin, orders and late invoices, demo data",
    },
  },
  {
    id: "garage",
    image: garage,
    fr: {
      title: "Un logiciel pour les garages automobiles",
      need: "Pendant mon apprentissage, j'ai vu des garages travailler avec des outils lourds et mal adaptés.",
      made: "Un logiciel qui suit la voiture de son arrivée à la facture : rendez-vous, devis, pièces, planning des mécaniciens. On peut aussi lui parler.",
      status: "En développement.",
      alt: "Planning du jour : chaque ligne est un mécanicien, chaque bloc une voiture, données de démonstration",
    },
    en: {
      title: "Software for car garages",
      need: "During my apprenticeship, I saw garages working with heavy, ill-suited tools.",
      made: "Software that follows the car from arrival to invoice: appointments, quotes, parts, mechanics' schedule. You can also talk to it.",
      status: "In development.",
      alt: "Daily schedule in French: each row is a mechanic, each block a car, demo data",
    },
  },
  {
    id: "camera",
    image: camera,
    fr: {
      title: "Une caméra qui suit les visages",
      need: "Garder une personne au centre de l'image, même quand elle bouge, avec un tout petit ordinateur.",
      made: "Une caméra motorisée qui repère un visage et tourne toute seule pour le suivre.",
      status: "Prototype personnel, en cours.",
      alt: "Caméra motorisée reliée à un Raspberry Pi, sur un établi",
    },
    en: {
      title: "A camera that follows faces",
      need: "Keeping a person in the centre of the frame, even when they move, with a very small computer.",
      made: "A motorised camera that spots a face and turns by itself to follow it.",
      status: "Personal prototype, ongoing.",
      alt: "Motorised camera connected to a Raspberry Pi, on a workbench",
    },
  },
];

export default projects;
