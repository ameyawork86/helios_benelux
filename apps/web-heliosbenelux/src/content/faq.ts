import type { CaseFaq, L } from "./case-types";
import { clientCountries, company, facts } from "@/lib/site";
import { faqI18n } from "./faq-i18n";

/**
 * Frequently asked questions per page (AEO/GEO, docs/seo-aeo-geo-guide.md section 6).
 * Each answer is self-contained (it names Helios Benelux and the subject) so it can be quoted on its
 * own by a search snippet or an AI assistant. Facts come from src/lib/site.ts and the original site;
 * no new numbers. Rendered by <FaqSection>, which also emits the FAQPage markup.
 */
export type FaqKey = "home" | "approach" | "contact" | "team" | "advice" | "ai" | "modernisation";

const weeks = facts.startWeeks.value;
const city = company.address.city;
const list = (items: string[], and: string) => `${items.slice(0, -1).join(", ")} ${and} ${items[items.length - 1]}`;

const baseFaqs: Record<FaqKey, Pick<L<CaseFaq[]>, "nl" | "en">> = {
  home: {
    nl: [
      {
        q: "Wat doet Helios Benelux?",
        a: `Helios Benelux uit ${city} levert software-ontwikkeling met Nederlandse regie: een Nederlandse technisch architect en projectmanager sturen een remote engineeringteam aan dat jij zelf samenstelt. Daarnaast geeft Helios Benelux technisch advies, bouwt het AI- en datatoepassingen en moderniseert het verouderde software. Helios Benelux is onderdeel van de internationale Helios-groep.`,
      },
      {
        q: "Wat is het hybride model van Helios Benelux?",
        a: `Het hybride model combineert een Nederlandse technisch architect en projectmanager met een remote ontwikkelteam dat jij samenstelt. De Nederlandse tech lead overbrugt de verschillen in cultuur, communicatie en kwaliteit die uitbesteden vaak lastig maken. Jij hebt één aanspreekpunt in je eigen taal en tijdzone, het team levert de capaciteit.`,
      },
      {
        q: "Hoe snel kan een ontwikkelteam van Helios Benelux starten?",
        a: `Een team van Helios Benelux kan binnen ${weeks} weken na de kennismaking starten. Je kiest de rollen en het aantal mensen, spreekt de kandidaten zelf, en de Nederlandse tech lead zorgt dat het team vanaf de eerste sprint meedraait in jouw planning en tools.`,
      },
      {
        q: "Welke rollen kan ik in mijn team opnemen?",
        a: "In een team van Helios Benelux kun je onder meer een business analist, UI/UX-designer, technisch architect, backend-, frontend- en full-stack developer, tester, DevOps-engineer en mobiele developer opnemen. Je bepaalt zelf de mix en het aantal, en schaalt per sprint op of af wanneer je behoefte verandert.",
      },
      {
        q: "Werkt het team op afstand, op locatie of allebei?",
        a: "Helios Benelux werkt op afstand, op locatie of hybride, afhankelijk van wat je project vraagt. Het ontwikkelteam werkt meestal remote; de Nederlandse technisch architect en projectmanager komen langs voor kick-offs, workshops en overleg, en zijn op werkdagen gewoon bereikbaar.",
      },
      {
        q: "Voor welke sectoren werkt Helios Benelux?",
        a: "Helios Benelux en de Helios-groep bouwden software voor onder meer de zorg, maakindustrie, bouw, mobiliteit en logistiek, retail en e-commerce, IT en communicatie, onderwijs, verzekeringen, fintech en detachering. De cases op de pagina Ons werk laten per sector zien wat er is gebouwd en met welke technologie.",
      },
      {
        q: "Waar werkt het ontwikkelteam van Helios Benelux?",
        a: `Het ontwikkelteam werkt vanuit het engineeringcentrum van de Helios-groep in Vadodara, India, waar Helios sinds 2006 software bouwt. De Nederlandse technisch architect en projectmanager werken vanuit ${city} en zijn je vaste aanspreekpunt. India loopt 3,5 uur (zomer) tot 4,5 uur (winter) voor op Nederland, dus de werkdagen overlappen elke ochtend en vroege middag.`,
      },
      {
        q: "Werkt Helios Benelux ook voor bedrijven in België en Luxemburg?",
        a: `Ja. Helios Benelux werkt voor opdrachtgevers in Nederland, België en Luxemburg. Kennismaken kan op kantoor in ${city}, bij jou op locatie of online. Het team en de werkwijze zijn hetzelfde: een Nederlandse tech lead en een ontwikkelteam dat jij samenstelt, binnen ${weeks} weken van start.`,
      },
      {
        q: "Is Helios Benelux onderdeel van een groter bedrijf?",
        a: `Ja. ${company.legalName} is onderdeel van de Helios-groep, in 2006 opgericht in Vadodara, India. De groep telt ${facts.engineers.value} engineers en specialisten en heeft bedrijven in India, Nederland, Finland, Zwitserland en de Verenigde Staten. Klanten van de groep zitten in ${list(clientCountries.nl, "en")}.`,
      },
    ],
    en: [
      {
        q: "What does Helios Benelux do?",
        a: `Helios Benelux, based in ${city} in the Netherlands, delivers software development with Dutch leadership: a Dutch technical architect and project manager lead a remote engineering team that you put together yourself. Helios Benelux also provides technical advice, builds AI and data solutions and modernises legacy software. It is part of the international Helios group.`,
      },
      {
        q: "What is the Helios Benelux hybrid model?",
        a: "The hybrid model combines a Dutch technical architect and project manager with a remote development team that you put together. The Dutch tech lead bridges the differences in culture, communication and quality that often make outsourcing hard. You get one point of contact in your own language and time zone; the team provides the capacity.",
      },
      {
        q: "How quickly can a Helios Benelux development team start?",
        a: `A Helios Benelux team can start within ${weeks} weeks of the first meeting. You choose the roles and the number of people, interview the candidates yourself, and the Dutch tech lead makes sure the team works in your planning and tools from the first sprint.`,
      },
      {
        q: "Which roles can I add to my team?",
        a: "A Helios Benelux team can include a business analyst, UI/UX designer, technical architect, backend, frontend and full-stack developers, testers, DevOps engineers and mobile developers. You decide the mix and the size, and scale up or down per sprint as your needs change.",
      },
      {
        q: "Does the team work remotely, on site or both?",
        a: "Helios Benelux works remotely, on site or in a hybrid set-up, depending on what the project needs. The development team usually works remotely; the Dutch technical architect and project manager come over for kick-offs, workshops and meetings, and are available throughout the working day.",
      },
      {
        q: "Which sectors does Helios Benelux work for?",
        a: "Helios Benelux and the Helios group have built software for healthcare, manufacturing, construction, mobility and logistics, retail and e-commerce, IT and communication, education, insurance, fintech and staffing, among others. The case studies under Our work show per sector what was built and with which technology.",
      },
      {
        q: "Where does the Helios Benelux development team work?",
        a: `The development team works from the Helios group's engineering centre in Vadodara, India, where Helios has built software since 2006. The Dutch technical architect and project manager work from ${city} and are your fixed point of contact. India is 3.5 hours (summer) to 4.5 hours (winter) ahead of the Netherlands, so working days overlap every morning and early afternoon.`,
      },
      {
        q: "Does Helios Benelux also work for companies in Belgium and Luxembourg?",
        a: `Yes. Helios Benelux works for clients in the Netherlands, Belgium and Luxembourg. You can meet us at the office in ${city}, at your location or online. The team and the way of working are the same: a Dutch tech lead and a development team you put together, ready to start within ${weeks} weeks.`,
      },
      {
        q: "Is Helios Benelux part of a larger company?",
        a: `Yes. ${company.legalName} is part of the Helios group, founded in 2006 in Vadodara, India. The group has ${facts.engineers.value} engineers and specialists and companies in India, the Netherlands, Finland, Switzerland and the United States. Group clients are based in ${list(clientCountries.en, "and")}.`,
      },
    ],
  },

  approach: {
    nl: [
      {
        q: "Waarom loopt uitbesteden van software-ontwikkeling vaak mis?",
        a: "Uitbesteden loopt meestal mis op communicatie, cultuur en kwaliteit: onduidelijke verwachtingen, andere werkgewoonten en te laat zicht op problemen. Helios Benelux lost dat op met een Nederlandse technisch architect en projectmanager die tussen jou en het remote team staan en verantwoordelijk zijn voor planning, kwaliteit en communicatie.",
      },
      {
        q: "Wat doet de Nederlandse tech lead precies?",
        a: "De Nederlandse tech lead van Helios Benelux vertaalt je doelen naar werk voor het team, bewaakt de architectuur en de codekwaliteit, plant de sprints en rapporteert de voortgang. Hij of zij is je vaste aanspreekpunt, in je eigen taal en tijdzone, en grijpt in voordat kleine problemen groot worden.",
      },
      {
        q: "Hoe kies ik de mensen in mijn team?",
        a: `Bij Helios Benelux stel je zelf je team samen: je kiest de rollen, het aantal en de vaardigheden, ontvangt profielen en spreekt de kandidaten voordat ze starten. Met de teambouwer op de site zie je direct wat een samenstelling inhoudt. Een team kan binnen ${weeks} weken beginnen.`,
      },
      {
        q: "Kan ik het team later uitbreiden of verkleinen?",
        a: "Ja. Een team van Helios Benelux schaal je per sprint op of af. Meer capaciteit voor een release, een extra tester of juist tijdelijk minder mensen: de Nederlandse tech lead regelt de wissel, zodat de kennis in het team blijft en je planning doorloopt.",
      },
    ],
    en: [
      {
        q: "Why does outsourcing software development often go wrong?",
        a: "Outsourcing usually goes wrong on communication, culture and quality: unclear expectations, different working habits and seeing problems too late. Helios Benelux solves this with a Dutch technical architect and project manager who sit between you and the remote team and are responsible for planning, quality and communication.",
      },
      {
        q: "What exactly does the Dutch tech lead do?",
        a: "The Helios Benelux Dutch tech lead turns your goals into work for the team, guards the architecture and code quality, plans the sprints and reports progress. They are your fixed point of contact, in your own language and time zone, and step in before small problems become big ones.",
      },
      {
        q: "How do I choose the people in my team?",
        a: `At Helios Benelux you put your own team together: you choose the roles, numbers and skills, receive profiles and interview the candidates before they start. The team builder on the site shows straight away what a line-up involves. A team can start within ${weeks} weeks.`,
      },
      {
        q: "Can I grow or shrink the team later?",
        a: "Yes. You scale a Helios Benelux team up or down per sprint. More capacity for a release, an extra tester or temporarily fewer people: the Dutch tech lead arranges the change, so knowledge stays in the team and your planning keeps moving.",
      },
    ],
  },

  contact: {
    nl: [
      {
        q: "Waar zit Helios Benelux?",
        a: `Het kantoor van Helios Benelux staat aan de ${company.address.street}, ${company.address.postalCode} ${city}, vlak bij Utrecht en goed bereikbaar via de A2, A12 en A27. Je bent welkom voor een kop koffie; een online gesprek plannen kan ook.`,
      },
      {
        q: "Hoe snel reageert Helios Benelux op een aanvraag?",
        a: "Helios Benelux reageert binnen één werkdag op een aanvraag via het contactformulier. Liever teruggebeld? Laat je nummer achter en een van de architecten belt je op een moment dat jou uitkomt.",
      },
      {
        q: "Wat kan ik in een eerste gesprek verwachten?",
        a: "Een eerste gesprek met Helios Benelux is vrijblijvend. Een architect bespreekt je vraag, je huidige situatie en je planning, en geeft aan welke aanpak past: een team op afstand, technisch advies, AI en data of modernisering. Daarna ontvang je een voorstel met rollen, profielen en een inschatting.",
      },
    ],
    en: [
      {
        q: "Where is Helios Benelux located?",
        a: `The Helios Benelux office is at ${company.address.street}, ${company.address.postalCode} ${city}, the Netherlands, close to Utrecht and easy to reach via the A2, A12 and A27 motorways. You are welcome to drop by for coffee, or to book an online call.`,
      },
      {
        q: "How quickly does Helios Benelux respond?",
        a: "Helios Benelux replies to a request through the contact form within one working day. Prefer a call back? Leave your number and one of the architects will call you at a time that suits you.",
      },
      {
        q: "What can I expect from a first conversation?",
        a: "A first conversation with Helios Benelux is free of obligation. An architect discusses your question, your current situation and your planning, and suggests the approach that fits: a remote team, technical advice, AI and data or modernisation. You then receive a proposal with roles, profiles and an estimate.",
      },
    ],
  },

  team: {
    nl: [
      {
        q: "Wat is een team op afstand van Helios Benelux?",
        a: "Een team op afstand van Helios Benelux is een remote engineeringteam van developers, testers en designers dat jij samenstelt, aangestuurd door een Nederlandse technisch architect en projectmanager. Het team werkt mee in jouw sprints, stand-ups en tools, alsof het je eigen afdeling is.",
      },
      {
        q: "Wat is het verschil met gewone detachering of freelancers?",
        a: "Bij detachering of freelancers stuur je zelf iedere persoon aan. Bij een team op afstand van Helios Benelux blijft de Nederlandse tech lead verantwoordelijk voor kwaliteit, planning en communicatie, en wordt het team als geheel geleverd en vervangen. Jij houdt de regie over het product zonder het dagelijkse teammanagement.",
      },
      {
        q: "Hoe snel is een team op afstand inzetbaar?",
        a: `Een team op afstand van Helios Benelux kan binnen ${weeks} weken starten. Je kiest de rollen, ontvangt profielen, spreekt de kandidaten en het team begint aan de eerste sprint met de Nederlandse tech lead als vast aanspreekpunt.`,
      },
      {
        q: "Werkt het team in mijn tools en processen?",
        a: "Ja. Een team op afstand van Helios Benelux werkt in jouw tools, zoals je ticketsysteem, repository en chat, en volgt jouw sprintritme en definitie van klaar. De Nederlandse tech lead zorgt dat afspraken, codestandaarden en rapportage aansluiten bij hoe jouw organisatie werkt.",
      },
    ],
    en: [
      {
        q: "What is a Helios Benelux remote team?",
        a: "A Helios Benelux remote team is a remote engineering team of developers, testers and designers that you put together, led by a Dutch technical architect and project manager. The team works in your sprints, stand-ups and tools, as if it were your own department.",
      },
      {
        q: "How is this different from staff augmentation or freelancers?",
        a: "With staff augmentation or freelancers you manage every person yourself. With a Helios Benelux remote team, the Dutch tech lead stays responsible for quality, planning and communication, and the team is delivered and replaced as a whole. You keep control of the product without the day-to-day team management.",
      },
      {
        q: "How quickly can a remote team start?",
        a: `A Helios Benelux remote team can start within ${weeks} weeks. You choose the roles, receive profiles, interview the candidates, and the team begins its first sprint with the Dutch tech lead as your fixed point of contact.`,
      },
      {
        q: "Does the team work in my tools and processes?",
        a: "Yes. A Helios Benelux remote team works in your tools, such as your ticketing system, repository and chat, and follows your sprint rhythm and definition of done. The Dutch tech lead makes sure agreements, coding standards and reporting fit the way your organisation works.",
      },
    ],
  },

  advice: {
    nl: [
      {
        q: "Wanneer heb ik technisch advies nodig in plaats van een team?",
        a: "Technisch advies van Helios Benelux past wanneer je vooral de juiste keuzes wilt maken: een architectuur voor een nieuw product, een plan om IT-kosten te verlagen of een route naar de cloud. Een ervaren architect kijkt naar je product, kosten en planning en geeft advies dat je eigen team direct kan uitvoeren.",
      },
      {
        q: "Hoe helpt Helios Benelux om sneller naar de markt te gaan?",
        a: "Helios Benelux versnelt de go-to-market met Backend-as-a-Service, low-code en no-code waar dat verantwoord is, en met integraties met bestaande tools en platforms van derden. Zo bouw je alleen maatwerk waar het je product onderscheidt, en blijft de oplossing schaalbaar.",
      },
      {
        q: "Hoe verlaagt Helios Benelux IT-kosten?",
        a: "Helios Benelux verlaagt IT-kosten door monolithische applicaties waar zinvol om te zetten naar serverless of microservices, door DevOps-diensten in te richten en door CI/CD voor je platform of product te implementeren. Daardoor betaal je voor wat je gebruikt en gaan nieuwe versies vaker en veiliger live.",
      },
      {
        q: "Wat is CI/CD en waarom is het belangrijk?",
        a: "CI/CD (continuous integration en continuous delivery) betekent dat elke codewijziging automatisch wordt gebouwd, getest en klaargezet voor livegang. Helios Benelux richt CI/CD in zodat releases kleiner, vaker en voorspelbaarder worden, fouten eerder opvallen en je team minder tijd kwijt is aan handmatig uitrollen.",
      },
    ],
    en: [
      {
        q: "When do I need technical advice rather than a team?",
        a: "Helios Benelux technical advice fits when you mainly need to make the right choices: an architecture for a new product, a plan to cut IT costs or a route to the cloud. An experienced architect looks at your product, costs and planning, and gives advice your own team can act on straight away.",
      },
      {
        q: "How does Helios Benelux help you get to market faster?",
        a: "Helios Benelux speeds up go-to-market with Backend-as-a-Service, low-code and no-code where that is responsible, and with integrations with existing third-party tools and platforms. That way you only build custom software where it sets your product apart, and the solution stays scalable.",
      },
      {
        q: "How does Helios Benelux reduce IT costs?",
        a: "Helios Benelux reduces IT costs by moving monolithic applications to serverless or microservices where it makes sense, by setting up DevOps services and by implementing CI/CD for your platform or product. You pay for what you use, and new versions go live more often and more safely.",
      },
      {
        q: "What is CI/CD and why does it matter?",
        a: "CI/CD (continuous integration and continuous delivery) means every code change is automatically built, tested and prepared for release. Helios Benelux sets up CI/CD so releases become smaller, more frequent and more predictable, errors surface earlier and your team spends less time on manual deployments.",
      },
    ],
  },

  ai: {
    nl: [
      {
        q: "Waar begin ik als ik AI in mijn bedrijf wil inzetten?",
        a: "Helios Benelux begint bij je vraag en je data, niet bij het model. Eerst bepalen we welk besluit of proces beter moet, daarna of de data daarvoor klopt en bereikbaar is. Pas als die basis staat, bouwen we dashboards, dataplatforms of AI-toepassingen die meetbaar iets opleveren.",
      },
      {
        q: "Welke data- en AI-oplossingen bouwt Helios Benelux?",
        a: "Helios Benelux bouwt AI-agents en generatieve AI-toepassingen die werken met je eigen documenten en data, datamodellen en dataplatforms in Azure, Power BI-dashboards voor dagelijks gebruik en AI-toepassingen zoals voorspellend onderhoud, computer vision en rijgedragsanalyse. De cases laten onder meer realtime Power BI-dashboards voor liftonderhoud en IoT- en AI-software voor CNC-machines zien.",
      },
      {
        q: "Hoe gaat Helios Benelux om met AVG, NIS2 en de AI-verordening?",
        a: "Helios Benelux neemt privacy en regelgeving vanaf het ontwerp mee. Dat betekent dataminimalisatie en duidelijke toegangsrechten onder de AVG, aandacht voor beveiliging en logging in lijn met NIS2, en documentatie en menselijk toezicht voor AI-toepassingen zoals de Europese AI-verordening vraagt.",
      },
      {
        q: "Wat is het voordeel van Power BI-dashboards?",
        a: "Power BI-dashboards brengen data uit verschillende systemen samen in één actueel overzicht dat je team zelf kan filteren en delen. Helios Benelux ontwerpt de datamodellen eronder, zodat de cijfers kloppen, snel laden en iedereen met dezelfde definities werkt, van management tot de werkvloer.",
      },
      {
        q: "Wat levert een AI-audit van Helios Benelux op?",
        a: "Een AI-audit van Helios Benelux brengt in kaart waar AI tijd of geld bespaart en wat daarvoor nodig is. We bekijken processen, data, beveiliging en de AI-tools die je al gebruikt. Je krijgt een rapport met de beste toepassingen, de risico's onder de AVG en de AI-verordening, en een plan met kosten en planning.",
      },
      {
        q: "Kan Helios Benelux AI toevoegen aan software die we al hebben?",
        a: "Ja. Helios Benelux voegt AI-functies toe aan bestaande web-, mobiele en bedrijfsapplicaties via API's, zonder alles opnieuw te bouwen. Denk aan slim zoeken, samenvattingen, gegevens uit formulieren halen en een assistent die antwoordt uit je eigen documenten, met je bestaande toegangsrechten.",
      },
    ],
    en: [
      {
        q: "Where do I start if I want to use AI in my business?",
        a: "Helios Benelux starts with your question and your data, not with the model. First we decide which decision or process needs to improve, then whether the data for it is right and accessible. Only when that foundation is in place do we build dashboards, data platforms or AI solutions with measurable results.",
      },
      {
        q: "Which data and AI solutions does Helios Benelux build?",
        a: "Helios Benelux builds AI agents and generative AI applications that work with your own documents and data, data models and data platforms in Azure, Power BI dashboards for daily use and AI solutions such as predictive maintenance, computer vision and driver behaviour analysis. The case studies include real-time Power BI dashboards for lift maintenance and IoT and AI software for CNC machines.",
      },
      {
        q: "How does Helios Benelux handle GDPR, NIS2 and the EU AI Act?",
        a: "Helios Benelux builds privacy and regulation in from the design stage. That means data minimisation and clear access rights under the GDPR, attention to security and logging in line with NIS2, and documentation and human oversight for AI solutions as the EU AI Act requires.",
      },
      {
        q: "What are the benefits of Power BI dashboards?",
        a: "Power BI dashboards bring data from different systems together in one up-to-date view that your team can filter and share themselves. Helios Benelux designs the data models underneath, so the figures are right, load quickly and everyone works with the same definitions, from management to the shop floor.",
      },
      {
        q: "What does an AI audit from Helios Benelux deliver?",
        a: "An AI audit from Helios Benelux shows where AI saves time or money and what it takes. We review processes, data, security and the AI tools you already use. You get a report with the best use cases, the risks under the GDPR and the EU AI Act, and a plan with cost and timeline.",
      },
      {
        q: "Can Helios Benelux add AI to software we already have?",
        a: "Yes. Helios Benelux adds AI features to existing web, mobile and business applications through APIs, without a rebuild. Think of smart search, summaries, data extraction from forms and an assistant that answers from your own documents, with your existing access rights.",
      },
    ],
  },

  modernisation: {
    nl: [
      {
        q: "Hoe moderniseer je verouderde software zonder stilstand?",
        a: "Helios Benelux moderniseert stap voor stap: nieuwe onderdelen worden naast het bestaande systeem gebouwd en nemen functies één voor één over, tot het oude systeem uitgefaseerd kan worden. Zo blijft je bedrijf draaien en gaat elke stap met geautomatiseerd testen en uitrollen veilig live.",
      },
      {
        q: "Waarom geen complete herbouw in één keer?",
        a: "Een complete herbouw in één keer (big bang) duurt lang, levert pas aan het eind iets op en brengt veel risico mee. Helios Benelux kiest daarom voor gefaseerde modernisering met een migratieplan op basis van je bestaande landschap, zodat je eerder resultaat ziet en risico's klein blijven.",
      },
      {
        q: "Kan Helios Benelux mijn applicatie naar de cloud brengen?",
        a: "Ja. Helios Benelux brengt applicaties naar de cloud, bijvoorbeeld door een on-premise systeem om te bouwen tot een multi-tenant SaaS-platform, zoals bij een Nederlands detacheringsbureau. Waar het past, zetten we monolithische software om naar services of serverless, met CI/CD voor veilige releases.",
      },
      {
        q: "Waar begint een moderniseringstraject?",
        a: "Een moderniseringstraject bij Helios Benelux begint met een inventarisatie van je huidige landschap: welke systemen, koppelingen en data er zijn, en wat het meeste oplevert om als eerste te vervangen. Daarna volgt een migratieplan met duidelijke stappen, prioriteiten en mijlpalen.",
      },
    ],
    en: [
      {
        q: "How do you modernise legacy software without downtime?",
        a: "Helios Benelux modernises step by step: new components are built alongside the existing system and take over functions one by one, until the old system can be retired. Your business keeps running, and every step goes live safely with automated testing and deployment.",
      },
      {
        q: "Why not rebuild everything in one go?",
        a: "Rebuilding everything in one go (a big bang) takes a long time, only delivers at the end and carries a lot of risk. Helios Benelux therefore chooses phased modernisation with a migration plan based on your existing landscape, so you see results sooner and risks stay small.",
      },
      {
        q: "Can Helios Benelux move my application to the cloud?",
        a: "Yes. Helios Benelux moves applications to the cloud, for example by rebuilding an on-premise system as a multi-tenant SaaS platform, as it did for a Dutch staffing consultancy. Where it fits, we move monolithic software to services or serverless, with CI/CD for safe releases.",
      },
      {
        q: "Where does a modernisation project start?",
        a: "A Helios Benelux modernisation project starts with an inventory of your current landscape: which systems, integrations and data exist, and what pays off most to replace first. That is followed by a migration plan with clear steps, priorities and milestones.",
      },
    ],
  },
};

/** All page FAQs in every site language: Dutch and English above, French and German in faq-i18n.ts. */
export const faqs: Record<FaqKey, L<CaseFaq[]>> = Object.fromEntries(
  (Object.keys(baseFaqs) as FaqKey[]).map((key) => [key, { ...baseFaqs[key], ...faqI18n[key] }]),
) as Record<FaqKey, L<CaseFaq[]>>;
