import type { Locale } from "@/lib/i18n";
import { insightsI18n } from "./insights-i18n";

/**
 * Insights (blog / news). Sample articles written for the redesign.
 *
 * `reviewed: false` = placeholder copy that marketing has not approved yet. Those pages render
 * with noindex and stay out of the sitemap until the flag is flipped. Author is the editorial
 * team, never a named person, until real authors are agreed.
 */
type L<T = string> = Record<Locale, T>;

export const insightCategories = ["teams", "ai-data", "modernisation", "nearshore"] as const;
export type InsightCategory = (typeof insightCategories)[number];

export type Block = { type: "p"; text: string } | { type: "h2"; text: string } | { type: "ul"; items: string[] } | { type: "quote"; text: string };

export type Insight = {
  slug: string;
  reviewed: boolean;
  category: InsightCategory;
  /** ISO date, yyyy-mm-dd. */
  date: string;
  readMinutes: number;
  title: L;
  excerpt: L;
  body: L<Block[]>;
};

/** Articles are written in Dutch and English here; French and German live in insights-i18n.ts. */
type InsightBase = Omit<Insight, "title" | "excerpt" | "body"> & {
  title: Pick<L, "nl" | "en">;
  excerpt: Pick<L, "nl" | "en">;
  body: Pick<L<Block[]>, "nl" | "en">;
};

const baseInsights: InsightBase[] = [
  {
    slug: "nearshore-or-offshore",
    reviewed: false,
    category: "nearshore",
    date: "2026-12-02",
    readMinutes: 6,
    title: {
      nl: "Nearshore, offshore of een hybride team: wat past bij jouw organisatie?",
      en: "Nearshore, offshore or a hybrid team: what fits your organisation?",
    },
    excerpt: {
      nl: "Uitbesteden draait niet om het laagste uurtarief. Het draait om hoe snel een team begrijpt wat jij bedoelt. Zo maak je de afweging.",
      en: "Outsourcing is not about the lowest hourly rate. It is about how quickly a team understands what you mean. Here is how to weigh it up.",
    },
    body: {
      nl: [
        { type: "p", text: "Wie software laat bouwen buiten de eigen organisatie, krijgt al snel drie modellen voorgeschoteld: nearshore, offshore of een mengvorm. Op papier verschillen ze vooral in tarief en tijdzone. In de praktijk verschillen ze in iets anders: hoeveel vertaalwerk er nodig is tussen jouw vraag en de code die terugkomt." },
        { type: "h2", text: "Waar uitbesteden meestal misgaat" },
        { type: "p", text: "Projecten lopen zelden vast op technische kennis. Ze lopen vast op aannames die niemand uitspreekt: wat 'af' betekent, wie beslist als de planning schuift, en hoe direct je feedback mag geven. Hoe groter de afstand in cultuur en communicatie, hoe vaker die aannames botsen." },
        { type: "ul", items: ["Onduidelijke acceptatiecriteria, waardoor werk twee keer gebeurt", "Geen vast aanspreekpunt dat zowel de business als de techniek begrijpt", "Kwaliteit die pas zichtbaar wordt bij de oplevering, niet tijdens de sprint"] },
        { type: "h2", text: "Drie vragen om je keuze te maken" },
        { type: "p", text: "Begin niet bij het model, maar bij je eigen situatie. Heb je intern een sterke productowner en technisch leiderschap? Dan kan een team op afstand direct aansluiten. Mist die rol, dan heb je iemand nodig die de brug slaat." },
        { type: "ul", items: ["Wie bewaakt de architectuur en de kwaliteit, en spreekt die persoon jouw taal?", "Hoeveel overlap in werktijden heb je nodig voor dagelijkse afstemming?", "Kun je het team zelf samenstellen, of krijg je wie er beschikbaar is?"] },
        { type: "quote", text: "Het goedkoopste team is het team dat in één keer begrijpt wat je bedoelt." },
        { type: "h2", text: "Het hybride model" },
        { type: "p", text: "Bij Helios Benelux staat er altijd een Nederlandse technisch architect en projectmanager tussen jou en het engineeringteam. Jij houdt één aanspreekpunt dat de context kent, het team werkt in jouw tools en sprints, en je stelt de samenstelling zelf samen. Zo combineer je de schaal van een team op afstand met de regie die je van een lokale partner verwacht." },
      ],
      en: [
        { type: "p", text: "Anyone who has software built outside their own organisation is quickly offered three models: nearshore, offshore or a mix. On paper they differ mainly in rate and time zone. In practice they differ in something else: how much translation is needed between your question and the code that comes back." },
        { type: "h2", text: "Where outsourcing usually goes wrong" },
        { type: "p", text: "Projects rarely stall on technical knowledge. They stall on assumptions nobody voices: what 'done' means, who decides when the plan slips, and how direct feedback can be. The larger the gap in culture and communication, the more often those assumptions collide." },
        { type: "ul", items: ["Unclear acceptance criteria, so work is done twice", "No fixed point of contact who understands both business and technology", "Quality that only becomes visible at delivery, not during the sprint"] },
        { type: "h2", text: "Three questions to make your choice" },
        { type: "p", text: "Do not start with the model, start with your own situation. Do you have a strong product owner and technical leadership in-house? Then a remote team can plug in directly. If that role is missing, you need someone to bridge the gap." },
        { type: "ul", items: ["Who guards architecture and quality, and does that person speak your language?", "How much overlap in working hours do you need for daily alignment?", "Can you choose the team yourself, or do you get whoever is available?"] },
        { type: "quote", text: "The cheapest team is the one that understands what you mean the first time." },
        { type: "h2", text: "The hybrid model" },
        { type: "p", text: "At Helios Benelux a Dutch technical architect and project manager always sit between you and the engineering team. You keep one point of contact who knows the context, the team works in your tools and sprints, and you choose the line-up yourself. That combines the scale of a remote team with the control you expect from a local partner." },
      ],
    },
  },
  {
    slug: "first-90-days-with-a-remote-team",
    reviewed: false,
    category: "teams",
    date: "2026-11-18",
    readMinutes: 5,
    title: {
      nl: "De eerste 90 dagen met een remote engineeringteam",
      en: "The first 90 days with a remote engineering team",
    },
    excerpt: {
      nl: "Een goede start bepaalt het ritme voor de rest van de samenwerking. Een praktische indeling van onboarding tot eerste release.",
      en: "A good start sets the rhythm for the rest of the partnership. A practical breakdown from onboarding to first release.",
    },
    body: {
      nl: [
        { type: "p", text: "Een nieuw team aan boord halen voelt vaak als een investering die zich pas later terugbetaalt. Met een duidelijke indeling van de eerste drie maanden wordt dat moment een stuk eerder bereikt." },
        { type: "h2", text: "Dag 1 tot 30: context voor code" },
        { type: "p", text: "Laat het team in de eerste weken vooral begrijpen. Toegang tot repositories en omgevingen is stap één, maar de echte versneller is context: waarom het product bestaat, wie de gebruikers zijn en welke beslissingen er al genomen zijn." },
        { type: "ul", items: ["Een architectuuroverzicht en de belangrijkste ontwerpbeslissingen", "Een kleine, afgebakende eerste opdracht die volledig wordt opgeleverd", "Vaste momenten voor stand-up, refinement en demo"] },
        { type: "h2", text: "Dag 31 tot 60: eigenaarschap opbouwen" },
        { type: "p", text: "Geef het team nu een eigen stuk van het product. Eigenaarschap over een module of feature werkt beter dan losse tickets uit verschillende hoeken, en het maakt kwaliteit meetbaar." },
        { type: "h2", text: "Dag 61 tot 90: samen sneller" },
        { type: "p", text: "Na twee maanden hoort het team mee te denken over de roadmap. Evalueer samen wat werkt: doorlooptijd, het aantal bevindingen na review, en hoe vaak er opnieuw afgestemd moet worden." },
        { type: "quote", text: "Meet niet hoe druk het team is. Meet hoe vaak werk in één keer goed is." },
        { type: "p", text: "In ons hybride model begeleidt de Nederlandse tech lead deze fases. Die zorgt dat context niet verloren gaat en dat jij op elk moment weet waar het team staat." },
      ],
      en: [
        { type: "p", text: "Bringing a new team on board often feels like an investment that only pays back later. With a clear plan for the first three months, that point arrives a lot sooner." },
        { type: "h2", text: "Days 1 to 30: context before code" },
        { type: "p", text: "In the first weeks, let the team mainly understand. Access to repositories and environments is step one, but the real accelerator is context: why the product exists, who its users are and which decisions have already been made." },
        { type: "ul", items: ["An architecture overview and the key design decisions", "A small, well-defined first assignment that is delivered end to end", "Fixed moments for stand-up, refinement and demo"] },
        { type: "h2", text: "Days 31 to 60: building ownership" },
        { type: "p", text: "Now give the team its own part of the product. Ownership of a module or feature works better than loose tickets from different directions, and it makes quality measurable." },
        { type: "h2", text: "Days 61 to 90: faster together" },
        { type: "p", text: "After two months the team should be thinking along about the roadmap. Review together what works: lead time, the number of findings after review, and how often work needs re-aligning." },
        { type: "quote", text: "Do not measure how busy the team is. Measure how often work is right the first time." },
        { type: "p", text: "In our hybrid model the Dutch tech lead guides these phases. They make sure context is not lost and that you always know where the team stands." },
      ],
    },
  },
  {
    slug: "ai-in-your-business-start-with-the-data",
    reviewed: false,
    category: "ai-data",
    date: "2026-10-28",
    readMinutes: 7,
    title: {
      nl: "AI in je bedrijf? Begin bij je data, niet bij het model",
      en: "AI in your business? Start with your data, not the model",
    },
    excerpt: {
      nl: "De meeste AI-projecten struikelen niet over het model, maar over de data eronder. Zo leg je een basis die wel werkt.",
      en: "Most AI projects do not trip over the model, but over the data underneath. Here is how to lay a foundation that works.",
    },
    body: {
      nl: [
        { type: "p", text: "Generatieve AI maakt het verleidelijk om meteen met een chatbot of assistent te beginnen. Maar een assistent is zo goed als de informatie waar hij bij kan. Wie eerst de databasis op orde brengt, haalt veel sneller resultaat." },
        { type: "h2", text: "Drie signalen dat je data nog niet klaar is" },
        { type: "ul", items: ["Dezelfde vraag levert in verschillende systemen verschillende antwoorden op", "Rapportages worden handmatig samengesteld in spreadsheets", "Niemand weet precies wie eigenaar is van welke gegevens"] },
        { type: "h2", text: "Een nuchtere aanpak in vier stappen" },
        { type: "ul", items: ["Kies één bedrijfsvraag die nu veel tijd kost", "Breng de bronnen in kaart en maak één betrouwbaar datamodel", "Maak het inzicht eerst zichtbaar in een dashboard", "Voeg daarna AI toe, met menselijke controle op de uitkomsten"] },
        { type: "quote", text: "AI versnelt wat er al is. Rommelige data wordt alleen sneller rommelig." },
        { type: "h2", text: "Regels meenemen vanaf het ontwerp" },
        { type: "p", text: "Europese regelgeving zoals de AVG en de AI-verordening vraagt om transparantie over hoe gegevens en modellen worden gebruikt. Door dat vanaf het eerste ontwerp mee te nemen, voorkom je dure aanpassingen achteraf." },
        { type: "p", text: "Wil je vragen kunnen stellen aan je eigen bedrijfsdata in gewone taal? Dan is SOL BI by Helios een goed vertrekpunt. Voor maatwerk bouwen onze teams datamodellen, dashboards en AI-toepassingen die passen bij jouw situatie." },
      ],
      en: [
        { type: "p", text: "Generative AI makes it tempting to start straight away with a chatbot or assistant. But an assistant is only as good as the information it can reach. Getting the data foundation right first delivers results much faster." },
        { type: "h2", text: "Three signs your data is not ready yet" },
        { type: "ul", items: ["The same question gives different answers in different systems", "Reports are put together by hand in spreadsheets", "Nobody knows exactly who owns which data"] },
        { type: "h2", text: "A sober approach in four steps" },
        { type: "ul", items: ["Pick one business question that costs a lot of time today", "Map the sources and build one reliable data model", "Make the insight visible in a dashboard first", "Then add AI, with human checks on the outcomes"] },
        { type: "quote", text: "AI speeds up what is already there. Messy data just gets messy faster." },
        { type: "h2", text: "Build the rules in from the design" },
        { type: "p", text: "European regulation such as the GDPR and the AI Act asks for transparency about how data and models are used. Taking that into account from the first design avoids expensive changes later." },
        { type: "p", text: "Want to ask questions of your own business data in plain language? SOL BI by Helios is a good starting point. For custom work, our teams build data models, dashboards and AI applications that fit your situation." },
      ],
    },
  },
  {
    slug: "legacy-modernisation-without-a-big-bang",
    reviewed: false,
    category: "modernisation",
    date: "2026-10-07",
    readMinutes: 6,
    title: {
      nl: "Legacy moderniseren zonder big bang",
      en: "Modernising legacy without a big bang",
    },
    excerpt: {
      nl: "Een complete herbouw klinkt overzichtelijk, maar is zelden de snelste weg. Stap voor stap moderniseren houdt je bedrijf draaiend.",
      en: "A complete rebuild sounds tidy, but is rarely the fastest route. Modernising step by step keeps your business running.",
    },
    body: {
      nl: [
        { type: "p", text: "Veel organisaties draaien op software die ooit precies deed wat nodig was, maar nu de groei remt. De reflex is vaak: alles opnieuw bouwen. Dat betekent maanden of jaren waarin twee systemen naast elkaar bestaan en er weinig nieuws bij komt." },
        { type: "h2", text: "Het alternatief: stap voor stap vervangen" },
        { type: "p", text: "Bij geleidelijke modernisering zet je nieuwe onderdelen naast het bestaande systeem en verplaats je functionaliteit stukje voor stukje. Gebruikers merken vooral dat het beter wordt, niet dat er iets omgaat." },
        { type: "ul", items: ["Begin met het onderdeel dat de meeste pijn of kosten veroorzaakt", "Leg koppelingen vast in duidelijke API's, zodat oud en nieuw kunnen samenwerken", "Automatiseer testen en uitrollen voordat je grote stukken verplaatst"] },
        { type: "h2", text: "Cloud waar het iets oplevert" },
        { type: "p", text: "Serverless en microservices kunnen kosten verlagen en schalen makkelijker maken, maar niet elk onderdeel heeft er baat bij. Kies per onderdeel wat de beste plek is, en meet het effect." },
        { type: "quote", text: "Moderniseren is geen project met een einddatum. Het is een manier van werken." },
        { type: "p", text: "Onze architecten maken eerst een plan op basis van je bestaande landschap. Daarna voert een team op afstand het uit, met een Nederlandse tech lead die bewaakt dat de dagelijkse operatie gewoon doorloopt." },
      ],
      en: [
        { type: "p", text: "Many organisations run on software that once did exactly what was needed, but now holds growth back. The reflex is often: rebuild everything. That means months or years of two systems side by side and little new being added." },
        { type: "h2", text: "The alternative: replace step by step" },
        { type: "p", text: "With gradual modernisation you place new components next to the existing system and move functionality piece by piece. Users mainly notice that things get better, not that something is being switched over." },
        { type: "ul", items: ["Start with the part that causes the most pain or cost", "Define integrations as clear APIs, so old and new can work together", "Automate testing and deployment before moving large pieces"] },
        { type: "h2", text: "Cloud where it pays off" },
        { type: "p", text: "Serverless and microservices can lower costs and make scaling easier, but not every component benefits. Choose the best place for each part, and measure the effect." },
        { type: "quote", text: "Modernisation is not a project with an end date. It is a way of working." },
        { type: "p", text: "Our architects first draw up a plan based on your existing landscape. A remote team then carries it out, with a Dutch tech lead who makes sure day-to-day operations keep running." },
      ],
    },
  },
];

export const insights: Insight[] = baseInsights.map((i) => {
  const t = insightsI18n[i.slug];
  if (!t) throw new Error(`Insight "${i.slug}" needs a French and a German version (src/content/insights-i18n.ts).`);
  return {
    ...i,
    title: { ...i.title, fr: t.fr.title, de: t.de.title },
    excerpt: { ...i.excerpt, fr: t.fr.excerpt, de: t.de.excerpt },
    body: { ...i.body, fr: t.fr.body, de: t.de.body },
  };
});

export const publishedInsights = insights.filter((i) => i.reviewed);
export const getInsight = (slug: string) => publishedInsights.find((i) => i.slug === slug);

/** Newest first. */
export const sortedInsights = [...publishedInsights].sort((a, b) => b.date.localeCompare(a.date));
