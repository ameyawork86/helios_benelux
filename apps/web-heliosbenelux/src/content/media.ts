import type { Locale, ServiceKey } from "@/lib/i18n";
import type { InsightCategory } from "./insights";

/**
 * Stock photography from Unsplash (free to use under the Unsplash License, no attribution required).
 * Every id below was checked to resolve before it was added. Served through next/image, which resizes
 * and converts them (images.unsplash.com is allowed in next.config.ts).
 *
 * Case studies use illustrative photos of the field (not of the client's project); swap in real project
 * imagery once clients agree.
 */
export type Photo = { src: string; alt: Record<Locale, string> };

const unsplash = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2000&q=80`;

export const servicePhotos: Record<ServiceKey, Photo> = {
  team: {
    src: unsplash("1522071820081-009f0129c71c"),
    alt: { nl: "Een team werkt samen aan laptops aan een grote tafel", en: "A team working together on laptops at a large table", fr: "Une équipe qui travaille sur des ordinateurs portables autour d'une grande table", de: "Ein Team arbeitet gemeinsam an Laptops an einem großen Tisch" },
  },
  advice: {
    src: unsplash("1600132806370-bf17e65e942f"),
    alt: { nl: "Schetsen van een software-architectuur op papier", en: "Sketches of a software architecture on paper", fr: "Des croquis d'une architecture logicielle sur papier", de: "Skizzen einer Softwarearchitektur auf Papier" },
  },
  ai: {
    src: unsplash("1551288049-bebda4e38f71"),
    alt: { nl: "Een dashboard met grafieken en kerncijfers op een scherm", en: "A dashboard with charts and key figures on a screen", fr: "Un tableau de bord avec graphiques et indicateurs clés sur un écran", de: "Ein Dashboard mit Diagrammen und Kennzahlen auf einem Bildschirm" },
  },
  modernisation: {
    src: unsplash("1558494949-ef010cbdcc31"),
    alt: { nl: "Serverkasten met netwerkkabels in een datacenter", en: "Server racks with network cables in a data centre", fr: "Des baies de serveurs et des câbles réseau dans un centre de données", de: "Serverschränke mit Netzwerkkabeln in einem Rechenzentrum" },
  },
};

/** Overview pages (services, approach). */
export const pagePhotos = {
  services: {
    src: unsplash("1531482615713-2afd69097998"),
    alt: { nl: "Twee collega's overleggen achter een laptop", en: "Two colleagues discussing work at a laptop", fr: "Deux collègues qui échangent devant un ordinateur portable", de: "Zwei Kollegen besprechen sich an einem Laptop" },
  },
  approach: {
    src: unsplash("1552664730-d307ca884978"),
    alt: { nl: "Een team plant een sprint met sticky notes op een wand", en: "A team planning a sprint with sticky notes on a wall", fr: "Une équipe qui planifie un sprint avec des post-it sur un mur", de: "Ein Team plant einen Sprint mit Haftnotizen an einer Wand" },
  },
  faster: {
    src: unsplash("1517245386807-bb43f82c33c4"),
    alt: { nl: "Twee mensen bespreken een plan achter een laptop", en: "Two people discussing a plan at a laptop", fr: "Deux personnes qui discutent d'un plan devant un ordinateur portable", de: "Zwei Personen besprechen einen Plan an einem Laptop" },
  },
  builder: {
    src: unsplash("1522202176988-66273c2fd55f"),
    alt: { nl: "Drie collega's werken lachend samen aan laptops", en: "Three colleagues working together at laptops, smiling", fr: "Trois collègues souriants qui travaillent ensemble sur des ordinateurs portables", de: "Drei lächelnde Kollegen arbeiten gemeinsam an Laptops" },
  },
  work: {
    src: unsplash("1556761175-b413da4baf72"),
    alt: { nl: "Een ontwikkelteam overlegt in een open kantoor", en: "A development team talking in an open-plan office", fr: "Une équipe de développement qui discute dans un open space", de: "Ein Entwicklerteam im Gespräch in einem Großraumbüro" },
  },
  insights: {
    src: unsplash("1499750310107-5fef28a66643"),
    alt: { nl: "Een laptop, notitieblok en koffie op een houten bureau", en: "A laptop, notepad and coffee on a wooden desk", fr: "Un ordinateur portable, un carnet et un café sur un bureau en bois", de: "Ein Laptop, ein Notizblock und Kaffee auf einem Holzschreibtisch" },
  },
  partner: {
    src: unsplash("1521791136064-7986c2920216"),
    alt: { nl: "Twee mensen schudden elkaar de hand", en: "Two people shaking hands", fr: "Deux personnes qui se serrent la main", de: "Zwei Personen geben sich die Hand" },
  },
  contact: {
    src: unsplash("1497366811353-6870744d04b2"),
    alt: { nl: "Een licht kantoor met grote ramen en een vergadertafel", en: "A bright office with large windows and a meeting table", fr: "Un bureau lumineux avec de grandes fenêtres et une table de réunion", de: "Ein helles Büro mit großen Fenstern und einem Besprechungstisch" },
  },
} satisfies Record<string, Photo>;

/** Floating photos on the "why teams start faster" stage (decorative, shown with a duotone treatment). */
export const stagePhotos: string[] = [unsplash("1557804506-669a67965ba0"), unsplash("1542744173-8e7e53415bb0"), unsplash("1600880292089-90a7e086ee0c")];

/** Illustrative photo per case study (the field, not the client's project), with a fallback. */
const caseBySlug: Record<string, string> = {
  "web-based-email-service": "1563986768609-322da13575f3",
  "cloud-based-solution-for-staff-augmentation-process": "1600880292203-757bb62b4baf",
  "smart-bike-renting-system": "1507035895480-2b3156c31fc8",
  "patient-identificatie-en-data-management-via-gebruik-van-blockchain": "1639762681485-074b7f938ba0",
  "data-visualisation-using-powerbi": "1504868584819-f8e8b4b6d7e3",
  "iot-ai-based-software-for-cnc-machines": "1504917595217-d4dc5ebe6122",
  "iot-based-health-telemonitoring-application": "1576091160399-112ba8d25d1d",
};

export function casePhoto(slug: string): string {
  return unsplash(caseBySlug[slug] ?? "1551434678-e076c223a692");
}

/** One photo per article, with a fallback per category for future articles. */
const insightBySlug: Record<string, string> = {
  "nearshore-or-offshore": "1451187580459-43490279c0fa",
  "first-90-days-with-a-remote-team": "1521737604893-d14cc237f11d",
  "ai-in-your-business-start-with-the-data": "1460925895917-afdab827c52f",
  "legacy-modernisation-without-a-big-bang": "1555066931-4365d14bab8c",
};
const insightByCategory: Record<InsightCategory, string> = {
  teams: "1521737604893-d14cc237f11d",
  "ai-data": "1460925895917-afdab827c52f",
  modernisation: "1555066931-4365d14bab8c",
  nearshore: "1451187580459-43490279c0fa",
};

export function insightPhoto(slug: string, category: InsightCategory): string {
  return unsplash(insightBySlug[slug] ?? insightByCategory[category]);
}

/** Exact source paths accepted by the image optimizer; arbitrary Unsplash URLs are rejected. */
export const allowedImagePaths = [...new Set([
  ...Object.values(servicePhotos).map((p) => p.src), ...Object.values(pagePhotos).map((p) => p.src), ...stagePhotos,
  ...Object.values(caseBySlug).map(unsplash), unsplash("1551434678-e076c223a692"),
  ...Object.values(insightBySlug).map(unsplash), ...Object.values(insightByCategory).map(unsplash),
].map((src) => new URL(src).pathname))];
