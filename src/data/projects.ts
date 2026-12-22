import type { StaticImageData } from "next/image";
import type { Lang } from "@/locales";
import erp from "../../public/assets/projects-screenshots/erp-pme/1.png";
import garage from "../../public/assets/projects-screenshots/garage-management/1.png";
import camera from "../../public/assets/projects-screenshots/pantilt-face-tracker/1.png";

type ProjectText = { title: string; status: string; text: string; alt: string };

export type Project = {
  id: string;
  /** Sans image, le projet affiche l'exemple de plan de charge. */
  image?: StaticImageData;
  /** Capture d'écran : agrandie et recadrée sur téléphone pour rester lisible. */
  screenshot?: boolean;
} & Record<Lang, ProjectText>;

const projects: Project[] = [
  {
    id: "plan-de-charge",
    fr: {
      title: "Coût de revient et plan de charge",
      status: "Mobilier haut de gamme, en cours",
      text: "Trois outils en boucle : le chiffrage, les heures en atelier, la charge. On sait ce que coûte une affaire, et si l'on peut accepter la suivante.",
      alt: "",
    },
    en: {
      title: "Job costing and capacity plan",
      status: "High-end furniture, ongoing",
      text: "Three tools in a loop: quoting, workshop hours, capacity. You know what a job costs, and whether you can take the next one.",
      alt: "",
    },
  },
  {
    id: "erp-pme",
    image: erp,
    screenshot: true,
    fr: {
      title: "ERP pour PME",
      status: "En développement",
      text: "Un poste de pilotage pour ceux qui fabriquent à la commande. L'IA prépare les brouillons, un humain valide.",
      alt: "Tableau de bord de l'ERP, données de démonstration",
    },
    en: {
      title: "ERP for small manufacturers",
      status: "In development",
      text: "One control room for make-to-order companies. AI prepares the drafts, a human validates.",
      alt: "ERP dashboard, demo data",
    },
  },
  {
    id: "garage",
    image: garage,
    screenshot: true,
    fr: {
      title: "Logiciel de garage",
      status: "En développement",
      text: "De la réception du véhicule à la facture, avec commande vocale. Né de mes années d'atelier.",
      alt: "Planning du logiciel de garage, données de démonstration",
    },
    en: {
      title: "Garage software",
      status: "In development",
      text: "From vehicle check-in to invoice, with voice control. Born from my years in the workshop.",
      alt: "Garage software schedule, demo data",
    },
  },
  {
    id: "camera",
    image: camera,
    fr: {
      title: "Caméra suiveuse",
      status: "Robotique embarquée",
      text: "Un Raspberry Pi, deux moteurs, et un visage qui reste au centre de l'image.",
      alt: "Caméra motorisée et Raspberry Pi sur un établi",
    },
    en: {
      title: "Face-tracking camera",
      status: "Embedded robotics",
      text: "A Raspberry Pi, two motors, and a face that stays in the centre of the frame.",
      alt: "Motorised camera and Raspberry Pi on a workbench",
    },
  },
];

export default projects;
