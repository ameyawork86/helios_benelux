import type { CaseStudyBase } from "../case-types";

export const batchA: CaseStudyBase[] = [
  {
    slug: "web-based-email-service",
    published: true,
    industry: { nl: "IT & communicatie", en: "IT & communication" },
    service: { nl: "SaaS-productontwikkeling", en: "SaaS product engineering" },
    tech: ["React", "Ext JS", "Microsoft Exchange (MAPI)", "Scrum"],
    metric: { value: "6M+", label: { nl: "gebruikers", en: "users" } },
    title: {
      nl: "Veilige SaaS-webmail voor organisaties, gebruikt door meer dan 6 miljoen mensen",
      en: "Secure SaaS web email for organisations, used by more than 6 million people",
    },
    summary: {
      nl: "Een Nederlandse softwareaanbieder wilde veilige, betaalbare webmail met chat, video en agenda. Nu gebruiken meer dan 6 miljoen mensen de app.",
      en: "A Dutch software provider wanted secure, affordable web email with chat, video and calendar. More than 6 million people now use the app.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Nederlandse aanbieder van zakelijke communicatiesoftware een veilige SaaS-mailclient met e-mail, chat, videobellen, taken en agenda. De webapp praat via het MAPI-protocol met Microsoft Exchange, is uitbreidbaar met plug-ins en is getoetst met penetratietesten. Meer dan 6 miljoen mensen gebruiken de mailclient, die in Europa een bekende naam is.",
      en: "Helios Benelux built a secure SaaS email client for a Dutch provider of business communication software, combining email, chat, video calls, tasks and calendar. The web app talks to Microsoft Exchange over the MAPI protocol, can be extended with plug-ins and was hardened through penetration testing. More than 6 million people use it, and it is well known across Europe.",
    },
    client: { nl: "Nederlandse aanbieder van zakelijke communicatiesoftware", en: "Dutch provider of business communication software" },
    challenge: {
      nl: "De klant wilde organisaties een veilige manier van communiceren bieden tegen een betaalbare prijs: e-mail, videobellen en chat in één webapp, plus taken toewijzen en afspraken plannen in een agenda. De mailclient moest via het MAPI-protocol met Microsoft Exchange communiceren en penetratietesten doorstaan. Daarnaast moest de bestaande software naar moderne technologie, en ging het om een zeer grote webapplicatie die goed gepland en geschat moest worden.",
      en: "The client wanted to give organisations a secure way to communicate at an affordable price: email, video conferencing and chat in one web app, plus task assignment and meeting scheduling in a calendar. The email client had to talk to Microsoft Exchange over the MAPI protocol and pass penetration testing. The existing software also had to move to modern technology, and the sheer size of the web application made planning and estimation a challenge in itself.",
    },
    requirements: {
      nl: [
        "E-mailservice als SaaS",
        "Plug-in-architectuur voor vergaand maatwerk",
        "Penetratietesten voor een zeer veilige mailclient",
        "Eenvoudige gebruikerservaring",
        "Migratie naar de nieuwste technologie",
        "Afstemming met het Nederlandse team dat de backend (Exchange-server) beheert",
      ],
      en: [
        "An email service delivered as SaaS",
        "A plug-in architecture for extensive customisation",
        "Penetration testing for a highly secure email client",
        "A simple user experience",
        "Migration to the latest technology",
        "Coordination with the on-shore team in the Netherlands that runs the backend (Exchange server)",
      ],
    },
    solution: {
      nl: [
        "SaaS-webapp met een eenvoudige interface voor e-mail, chat, videobellen, taken en agenda",
        "Eigen nabouw van de Microsoft-API om MAPI-communicatie met Exchange mogelijk te maken",
        "Losgekoppelde plug-in-architectuur, met technische documentatie, zodat klanten functies kunnen aanpassen",
        "Overstap van waterval naar Scrum: van mijlpalen via alfa- en bètaversies naar sprints",
        "Vernieuwing van de interface van webaccess naar Ext JS, met React voor de volgende stap",
        "Penetratietesten om het platform veilig te maken",
      ],
      en: [
        "A SaaS web app with a simple interface for email, chat, video calls, tasks and calendar",
        "Our own replication of the Microsoft API to enable MAPI communication with Exchange",
        "A loosely coupled plug-in architecture, with technical documentation, so customers can tailor features",
        "A move from waterfall to Scrum: from milestones through alpha and beta releases to sprints",
        "A front-end upgrade from web access to Ext JS, with React as the next step",
        "Penetration testing to secure the platform",
      ],
    },
    outcomes: {
      nl: [
        "Meer dan 6 miljoen gebruikers; de mailclient is een bekende naam in Europa",
        "Veilig delen van bestanden en gegevens",
        "E-mail als vastgelegde communicatie, naast chat en videobellen",
        "Agenda en taaktoewijzing in dezelfde omgeving",
        "Product dat per klant aan te passen is",
      ],
      en: [
        "More than 6 million users; the email client is well known across Europe",
        "Secure sharing of files and data",
        "Email as recorded communication, alongside chat and video calls",
        "Calendar and task assignment in the same environment",
        "A product that can be customised per customer",
      ],
    },
    role: {
      nl: "Helios Benelux is al ruim 11 jaar de vaste offshore ontwikkelpartner van deze klant en werkt nauw samen met het Nederlandse team dat de Exchange-backend beheert.",
      en: "Helios Benelux has been this client's trusted offshore engineering partner for more than 11 years, working closely with the on-shore team in the Netherlands that runs the Exchange backend.",
    },
    faq: {
      nl: [
        {
          q: "Wat is MAPI en waarom was het belangrijk voor deze webmail?",
          a: "MAPI (Messaging Application Programming Interface) is de interface van Microsoft waarmee software berichten uitwisselt met Microsoft Exchange. Voor de SaaS-mailclient van deze Nederlandse klant was MAPI nodig om rechtstreeks met de Exchange-server te praten. Helios Benelux heeft daarvoor de benodigde Microsoft-API zelf nagebouwd, in afstemming met het Nederlandse team dat de Exchange-backend beheert.",
        },
        {
          q: "Hoe maak je een webmailclient veilig genoeg voor zakelijk gebruik?",
          a: "Bij deze SaaS-mailclient was beveiliging een harde eis. Helios Benelux toetste het platform met penetratietesten: gecontroleerde aanvallen die zwakke plekken opsporen voordat anderen dat doen. Daarnaast ondersteunt de mailclient het veilig delen van bestanden en gegevens, en legt e-mail de communicatie vast. Zo kunnen organisaties vertrouwelijk communiceren, en dat voor een betaalbare prijs.",
        },
        {
          q: "Kunnen organisaties de mailclient aanpassen aan hun eigen werkwijze?",
          a: "Ja. Helios Benelux bouwde de mailclient op een losgekoppelde plug-in-architectuur. Functies zijn losse onderdelen die je kunt toevoegen of aanpassen zonder de rest van de applicatie te raken. Voor deze architectuur schreef het team technische documentatie, zodat uitbreidingen goed te onderhouden blijven. Daardoor is het product per klant aan te passen, terwijl e-mail, chat, video en agenda in één omgeving blijven.",
        },
      ],
      en: [
        {
          q: "What is MAPI and why did it matter for this web email service?",
          a: "MAPI (Messaging Application Programming Interface) is Microsoft's interface that lets software exchange messages with Microsoft Exchange. The Dutch client's SaaS email client needed MAPI to talk directly to the Exchange server. Helios Benelux replicated the required Microsoft API itself, coordinating with the on-shore team in the Netherlands that runs the Exchange backend.",
        },
        {
          q: "How do you make a web email client secure enough for business use?",
          a: "For this SaaS email client, security was a hard requirement. Helios Benelux tested the platform through penetration testing: controlled attacks that find weak spots before anyone else does. The email client also supports secure sharing of files and data, and email keeps a record of communication. Organisations can communicate confidentially, at an affordable price.",
        },
        {
          q: "Can organisations tailor the email client to the way they work?",
          a: "Yes. Helios Benelux built the email client on a loosely coupled plug-in architecture. Features are separate components that can be added or changed without touching the rest of the application. The team wrote technical documentation for this architecture so extensions stay maintainable. As a result, the product can be customised per customer while email, chat, video and calendar stay in one environment.",
        },
      ],
    },
  },
  {
    slug: "cloud-based-solution-for-staff-augmentation-process",
    published: true,
    industry: { nl: "Detachering & HR", en: "Staffing & HR" },
    service: { nl: "Legacy-modernisering & cloud", en: "Legacy modernisation & cloud" },
    tech: [".NET", "C#", "Angular"],
    title: {
      nl: "Cloudplatform voor detachering: van on-premise software naar multi-tenant SaaS",
      en: "Cloud platform for staff augmentation: from on-premise software to multi-tenant SaaS",
    },
    summary: {
      nl: "Een Nederlands detacheringsbureau verving zijn oude systeem door een SaaS-platform voor vacatures, kandidaten, huisvesting, vervoer en salarissen.",
      en: "A Dutch staffing consultancy replaced its old system with a SaaS platform for vacancies, candidates, housing, transport and payroll.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Nederlands detacheringsbureau een multi-tenant cloudplatform ter vervanging van verouderde on-premise software. Het platform beheert vacatures, kandidaten met hun skills en beschikbaarheid, huisvesting, vervoer, contracten en salarissen volgens de belastingregels van het lopende jaar. Het resultaat: minder handmatige fouten, lagere kosten en een beter bijgehouden administratie.",
      en: "Helios Benelux built a multi-tenant cloud platform for a Dutch staff augmentation consultancy to replace outdated on-premise software. The platform manages vacancies, candidates with their skills and availability, housing, transport, contracts and payroll using the current year's tax rules. The result: fewer manual errors, lower costs and better-maintained records.",
    },
    client: { nl: "Nederlands detacheringsbureau", en: "Dutch staff augmentation consultancy" },
    challenge: {
      nl: "Het bureau beheerde klantvragen, de inzet van medewerkers en hun huisvesting en vervoer in bestaande on-premise software. Die wilde het vervangen door een cloudplatform met meer functies, betere prestaties en een betere interface. Lastig was dat het om een omvangrijke applicatie ging die toch goed moest werken op elk scherm, met veel functies die onderling op elkaar aansluiten.",
      en: "The consultancy managed client requests, staff assignments and the housing and transport of its staff in existing on-premise software. It wanted to replace it with a cloud platform with more features, better performance and a better user interface. The difficulty: a large application that still had to work well on every screen, with many functions that depend on each other.",
    },
    requirements: {
      nl: [
        "SaaS-platform dat meerdere detacheringsbureaus onafhankelijk van elkaar kunnen gebruiken",
        "Skillmatrix met alle gegevens van kandidaten en hun beschikbaarheid",
        "Bedrijfsprofielen om vacatures en gevraagde skills bij te houden",
        "Login voor kandidaten om hun cv, skills en persoonlijke gegevens te uploaden",
        "Huisvesting en vervoer toewijzen en bijhouden",
      ],
      en: [
        "A SaaS platform that several staffing consultancies can use independently",
        "A skills matrix with all candidate details and their availability",
        "Company profiles to track job postings and required skills",
        "A candidate login to upload CVs, skills and personal details",
        "Assigning and tracking housing and transport",
      ],
    },
    solution: {
      nl: [
        "Multi-tenant SaaS-platform dat alle taken rond detachering voor alle klanten bundelt",
        "Mobielvriendelijke applicatie die online en offline werkt",
        "Kandidaten beheren hun eigen profiel en volgen hun sollicitaties; bedrijven beheren vacatures en contracten",
        "Salarisberekening inclusief de inkomstenbelastingregels van het lopende jaar",
        "Rapportages per kandidaat en per klantbedrijf",
        "Sms-meldingen waar nodig",
      ],
      en: [
        "A multi-tenant SaaS platform that brings all staff augmentation tasks for all clients together",
        "A mobile-friendly application that works online and offline",
        "Candidates manage their own profile and track applications; companies manage requirements and contracts",
        "Payroll calculation including the income tax rules for the current year",
        "Reports for every candidate and every client company",
        "SMS notifications where needed",
      ],
    },
    outcomes: {
      nl: [
        "Geen handmatige fouten meer in de administratie",
        "Tijdwinst en lagere kosten",
        "Informatie is makkelijk te vinden",
        "Overzichtelijke, goed bijgehouden dossiers",
        "Hogere productiviteit en efficiëntie",
      ],
      en: [
        "Manual errors eliminated from administration",
        "Time saved and costs reduced",
        "Information is easy to access",
        "Streamlined, well-maintained records",
        "Higher productivity and efficiency",
      ],
    },
    faq: {
      nl: [
        {
          q: "Wat is een multi-tenant SaaS-platform voor detachering?",
          a: "Een multi-tenant SaaS-platform is één cloudapplicatie die meerdere organisaties tegelijk gebruiken, elk met hun eigen afgeschermde gegevens. Helios Benelux bouwde zo’n platform voor een Nederlands detacheringsbureau. Meerdere detacheringsbureaus kunnen het onafhankelijk van elkaar gebruiken voor vacatures, kandidaten, huisvesting, vervoer, contracten en salarissen, zonder eigen servers of installatie.",
        },
        {
          q: "Kan een detacheringsplatform ook salarissen berekenen?",
          a: "Ja. Het cloudplatform dat Helios Benelux voor een Nederlands detacheringsbureau bouwde, berekent salarissen inclusief de inkomstenbelastingregels die voor het lopende jaar gelden. Omdat kandidaten, contracten en inzet in hetzelfde systeem staan, hoeft niemand gegevens over te typen. Dat was een van de redenen waarom het bureau na de overstap minder handmatige fouten en lagere administratiekosten had.",
        },
        {
          q: "Werkt het detacheringsplatform ook op mobiel en zonder internet?",
          a: "Ja. Helios Benelux bouwde het platform als mobielvriendelijke applicatie die zowel online als offline werkt. Dat was een uitdaging, omdat het om een omvangrijke applicatie gaat met veel functies die onderling samenwerken. Kandidaten kunnen er hun profiel beheren en sollicitaties volgen, en het platform stuurt waar nodig sms-meldingen. Het platform is gebouwd met .NET, C# en Angular.",
        },
      ],
      en: [
        {
          q: "What is a multi-tenant SaaS platform for staff augmentation?",
          a: "A multi-tenant SaaS platform is a single cloud application used by several organisations at once, each with its own separated data. Helios Benelux built such a platform for a Dutch staff augmentation consultancy. Several staffing consultancies can use it independently for vacancies, candidates, housing, transport, contracts and payroll, without their own servers or installation.",
        },
        {
          q: "Can a staff augmentation platform also calculate payroll?",
          a: "Yes. The cloud platform Helios Benelux built for a Dutch staffing consultancy calculates salaries including the income tax rules that apply in the current year. Because candidates, contracts and assignments live in the same system, nobody has to retype data. That is one reason the consultancy saw fewer manual errors and lower administration costs after the switch.",
        },
        {
          q: "Does the staff augmentation platform work on mobile and offline?",
          a: "Yes. Helios Benelux built the platform as a mobile-friendly application that works both online and offline. That was a challenge, because it is a large application with many functions working in sync. Candidates can manage their profile and track applications, and the platform sends SMS notifications where needed. It is built with .NET, C# and Angular.",
        },
      ],
    },
  },
  {
    slug: "smart-bike-renting-system",
    published: true,
    industry: { nl: "Mobiliteit & logistiek", en: "Mobility & logistics" },
    service: { nl: "SaaS-productontwikkeling", en: "SaaS product engineering" },
    tech: [".NET", "Angular"],
    title: {
      nl: "White-label platform voor online fietsverhuur voor een verhuurder in Amsterdam",
      en: "White-label online bike rental platform for a rental company in Amsterdam",
    },
    summary: {
      nl: "Een fietsverhuurder in Amsterdam wilde online reserveren en verhuren, en het platform als SaaS aanbieden aan andere eigenaren van fietsvloten.",
      en: "An Amsterdam bike rental company wanted online booking and rental, and to offer the platform as SaaS to other bicycle fleet owners.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een fietsverhuurbedrijf in Amsterdam een white-label SaaS-platform voor online fietsverhuur. Klanten reserveren vooraf, betalen via meerdere betaalmethoden en leveren de fiets overal in. Eigenaren van fietsvloten richten er hun eigen verhuurportaal mee in. De eerste versie moest binnen zeer korte tijd klaar zijn; klachten worden nu sneller afgehandeld.",
      en: "Helios Benelux built a white-label SaaS platform for online bike rental for a bike rental company in Amsterdam. Customers book in advance, pay through several payment methods and return bikes anywhere. Bicycle fleet owners use it to set up their own rental portal. The first version had to be ready within a very short time; complaints are now handled faster.",
    },
    client: { nl: "Fietsverhuurbedrijf in Amsterdam (bestaande klant)", en: "Bike rental company in Amsterdam (existing client)" },
    challenge: {
      nl: "De fietsverhuurder wilde dat klanten fietsen online kunnen boeken, huren en vooraf reserveren. Het doel was een white-label SaaS-oplossing waarmee ook andere eigenaren van fietsvloten hun eigen verhuurportaal kunnen inrichten. De eerste versie van de webapplicatie moest binnen een zeer korte termijn opgeleverd worden.",
      en: "The bike rental company wanted customers to be able to book, rent and reserve bikes online in advance. The goal was a white-label SaaS solution that other bicycle fleet owners could also use to set up their own rental portal. The first version of the web application had to be delivered within a very short time.",
    },
    requirements: {
      nl: [
        "Webapp om fietsen online te boeken en te huren",
        "Veilige betaalomgeving met meerdere betaalmethoden",
        "Eenvoudig inleveren van gehuurde fietsen",
        "Online facturen maken en nog niet gefactureerde ritten opsporen",
        "Vragen en problemen van klanten afhandelen en volgen",
      ],
      en: [
        "A web app to book and rent bikes online",
        "A secure payment gateway with multiple payment methods",
        "Easy return of rented bikes",
        "Online invoicing and tracing of unbilled invoices",
        "Handling and tracking customer queries and issues",
      ],
    },
    solution: {
      nl: [
        "Webapp voor online boeken, vooraf reserveren en huren van fietsen",
        "White-label SaaS-portaal dat elke vlooteigenaar naar eigen wens inricht",
        "Veilige betaalomgeving met meerdere betaalmethoden",
        "Inleveren van fietsen op elke locatie",
        "Backoffice voor administratie, facturen en openstaande betalingen",
        "Registratie en opvolging van klantvragen en klachten",
      ],
      en: [
        "A web app for booking, reserving in advance and renting bikes online",
        "A white-label SaaS portal that each fleet owner sets up their own way",
        "A secure payment gateway with multiple payment methods",
        "Bikes can be returned at any location",
        "A back office for records, invoices and pending payments",
        "Logging and follow-up of customer queries and complaints",
      ],
    },
    outcomes: {
      nl: [
        "Klanten boeken eenvoudig een fiets en leveren hem overal in",
        "Klachten worden sneller ingediend en vragen sneller beantwoord",
        "Eenvoudiger backoffice voor administratie, facturen en openstaande betalingen",
        "Ruimte voor kortingen en loyaliteitsvoordelen om klanten te binden",
      ],
      en: [
        "Customers book a bike easily and return it anywhere",
        "Complaints are filed faster and queries answered sooner",
        "A simpler back office for records, invoices and pending payments",
        "Room for discounts and loyalty benefits to keep customers engaged",
      ],
    },
    role: {
      nl: "De fietsverhuurder was al klant van Helios Benelux en vroeg het team om dit verhuurplatform te bouwen.",
      en: "The bike rental company was already a Helios Benelux client and asked the team to build this rental platform.",
    },
    faq: {
      nl: [
        {
          q: "Wat is een white-label verhuurplatform?",
          a: "Een white-label verhuurplatform is verhuursoftware die andere bedrijven onder hun eigen naam en huisstijl gebruiken. Helios Benelux bouwde zo’n platform als SaaS voor een fietsverhuurder in Amsterdam. Eigenaren van fietsvloten kunnen er hun eigen verhuurportaal mee inrichten, zonder zelf software te ontwikkelen. De verhuurder kan het platform zo ook aan andere vlooteigenaren aanbieden.",
        },
        {
          q: "Welke functies heeft een online fietsverhuurplatform nodig?",
          a: "Het fietsverhuurplatform dat Helios Benelux voor een Amsterdamse verhuurder bouwde, combineert online boeken en vooraf reserveren, een veilige betaalomgeving met meerdere betaalmethoden en inleveren op elke locatie. In de backoffice maak je online facturen, spoor je niet gefactureerde ritten op en zie je openstaande betalingen. Daarnaast registreert het platform klantvragen en klachten, zodat het team die sneller afhandelt.",
        },
        {
          q: "Met welke technologie is het fietsverhuurplatform gebouwd?",
          a: "Helios Benelux bouwde het white-label fietsverhuurplatform met .NET voor de backend en Angular voor de webapplicatie. .NET is het ontwikkelplatform van Microsoft voor betrouwbare zakelijke applicaties; Angular is een framework van Google voor interactieve webapps. Met deze combinatie kon de eerste versie binnen de zeer korte termijn worden opgeleverd die de Amsterdamse fietsverhuurder had gesteld.",
        },
      ],
      en: [
        {
          q: "What is a white-label rental platform?",
          a: "A white-label rental platform is rental software that other companies use under their own name and branding. Helios Benelux built such a platform as SaaS for a bike rental company in Amsterdam. Bicycle fleet owners can use it to set up their own rental portal without developing software themselves, and the rental company can offer the platform to other fleet owners.",
        },
        {
          q: "What features does an online bike rental platform need?",
          a: "The bike rental platform Helios Benelux built for an Amsterdam rental company combines online booking and advance reservations, a secure payment gateway with multiple payment methods, and returns at any location. In the back office, staff create invoices online, trace unbilled rentals and see pending payments. The platform also logs customer queries and complaints so the team can resolve them faster.",
        },
        {
          q: "Which technology was the bike rental platform built with?",
          a: "Helios Benelux built the white-label bike rental platform with .NET for the backend and Angular for the web application. .NET is Microsoft's development platform for dependable business applications; Angular is Google's framework for interactive web apps. This combination made it possible to deliver the first version within the very short timeline the Amsterdam rental company had set.",
        },
      ],
    },
  },
  {
    slug: "patient-identificatie-en-data-management-via-gebruik-van-blockchain",
    published: true,
    industry: { nl: "Zorg", en: "Healthcare" },
    service: { nl: "Interoperabiliteit & databeveiliging", en: "Interoperability & data security" },
    tech: ["Angular", "Ethereum"],
    title: {
      nl: "Patiëntidentificatie en veilige gegevensdeling tussen zorgverleners met blockchain",
      en: "Patient identification and secure data sharing between care providers with blockchain",
    },
    summary: {
      nl: "Patiëntgegevens zaten vast in losse systemen van zorgverleners. Helios bouwde een blockchainplatform waarop de patiënt zelf bepaalt wie meekijkt.",
      en: "Patient data was stuck in separate care-provider systems. Helios built a blockchain platform where patients decide who may see their data.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Europese aanbieder van zorgoplossingen een blockchainplatform voor patiëntidentificatie en gegevensbeheer. Diagnoses worden centraal en beveiligd opgeslagen, en de patiënt geeft zorgverleners zelf tijdelijk toegang. Artsen, ziekenhuizen en zorginstellingen registreren zich op het platform. Zo hebben behandelaars met toegang de gegevens beschikbaar en blijft gevoelige informatie afgeschermd voor anderen.",
      en: "Helios Benelux built a blockchain platform for patient identification and data management for a European healthcare solutions provider. Diagnoses are stored centrally and securely, and patients grant care providers temporary access themselves. Doctors, hospitals and care institutions register on the platform. Practitioners with access have the data they need, while sensitive information stays shielded from everyone else.",
    },
    client: { nl: "Europese aanbieder van zorgoplossingen", en: "European healthcare solutions provider" },
    challenge: {
      nl: "Interoperabiliteit, het uitwisselen van gegevens tussen systemen, is een van de grote uitdagingen in de zorg. Patiëntgegevens reizen niet mee met de patiënt, maar blijven in de databases van zorgverleners. Zo ontstaan informatie-eilanden en kunnen zorgverleners niet altijd bij alle gegevens wanneer dat nodig is. De klant wilde gegevens centraal opslaan met blockchain en patiënten zelf tijdelijk toegang laten geven.",
      en: "Interoperability, the exchange of data between systems, is one of the big challenges in healthcare. Patient data does not travel with the patient but stays in each care provider's database. This creates information islands, and providers cannot always reach all of a patient's data when they need it. The client wanted to store data centrally with blockchain and let patients grant temporary access themselves.",
    },
    requirements: {
      nl: [
        "Patiënten kunnen hun eigen dossier inzien",
        "De patiënt bepaalt met wie zijn gegevens worden gedeeld",
        "Gegevens zijn niet beschikbaar voor zorgverleners zonder toestemming",
        "Interoperabiliteit tussen zorgverleners",
      ],
      en: [
        "Patients can view their own records",
        "Patients control who their data is shared with",
        "Data is not available to care providers without permission",
        "Interoperability between care providers",
      ],
    },
    solution: {
      nl: [
        "Centrale opslag van de relevante patiëntgegevens met blockchaintechnologie",
        "Diagnoses gedeeld via een blockchain-kluis",
        "Tijdelijke toegang die de patiënt zelf aan zorgverleners verleent",
        "Registratie voor artsen, ziekenhuizen en medische instellingen",
        "Meldingssysteem dat zorgverleners, centra en patiënten op de hoogte houdt",
        "Toegangsbeheer voor ziekenhuizen en artsen",
      ],
      en: [
        "Central storage of the relevant patient data using blockchain technology",
        "Diagnoses shared through a blockchain vault",
        "Temporary access that patients grant to care providers themselves",
        "Registration for doctors, hospitals and medical institutions",
        "A notification system that keeps providers, centres and patients informed",
        "Access management for hospitals and doctors",
      ],
    },
    outcomes: {
      nl: [
        "Makkelijke toegang tot diagnoses",
        "Sterke beveiliging van patiëntgegevens",
        "Gevoelige informatie blijft afgeschermd",
        "Gegevens beschikbaar voor alle behandelaars die toegang krijgen",
      ],
      en: [
        "Easy access to diagnoses",
        "Strong security for patient data",
        "Sensitive information stays protected",
        "Data available to every practitioner who is granted access",
      ],
    },
    faq: {
      nl: [
        {
          q: "Waarom blockchain gebruiken voor patiëntgegevens?",
          a: "Een blockchain is een gedeeld register waarin vastgelegde gegevens niet ongemerkt te wijzigen zijn. Voor een Europese aanbieder van zorgoplossingen gebruikte Helios Benelux blockchain om patiëntgegevens centraal en beveiligd op te slaan, in plaats van verspreid over de databases van losse zorgverleners. Diagnoses worden gedeeld via een blockchain-kluis, zodat behandelaars met toestemming dezelfde gegevens zien.",
        },
        {
          q: "Hoe bepaalt de patiënt wie zijn medische gegevens mag zien?",
          a: "Op het blockchainplatform dat Helios Benelux bouwde, kan de patiënt zijn eigen dossier inzien en zorgverleners zelf tijdelijk toegang geven. Zonder die toestemming zijn de gegevens niet beschikbaar voor andere zorgverleners. Artsen, ziekenhuizen en medische instellingen registreren zich op het platform, en een meldingssysteem houdt patiënten en zorgverleners op de hoogte van nieuwe diagnoses en toegangsverzoeken.",
        },
        {
          q: "Met welke technologie is het platform voor patiëntgegevens gebouwd?",
          a: "Helios Benelux bouwde het platform voor patiëntidentificatie en gegevensbeheer met Angular en Ethereum. Angular is een framework van Google voor interactieve webapplicaties en vormt de interface voor patiënten en zorgverleners. Ethereum is een blockchainplatform waarop afspraken als code kunnen draaien; het zorgt hier voor de beveiligde opslag van diagnoses en het toegangsbeheer voor ziekenhuizen en artsen.",
        },
      ],
      en: [
        {
          q: "Why use blockchain for patient data?",
          a: "A blockchain is a shared ledger in which recorded data cannot be changed unnoticed. For a European healthcare solutions provider, Helios Benelux used blockchain to store patient data centrally and securely, instead of spreading it across the databases of individual care providers. Diagnoses are shared through a blockchain vault, so practitioners with permission see the same data.",
        },
        {
          q: "How does the patient decide who may see their medical data?",
          a: "On the blockchain platform Helios Benelux built, patients can view their own records and grant care providers temporary access themselves. Without that permission, the data is not available to other providers. Doctors, hospitals and medical institutions register on the platform, and a notification system keeps patients and providers informed about new diagnoses and access requests.",
        },
        {
          q: "Which technology was the patient data platform built with?",
          a: "Helios Benelux built the platform for patient identification and data management with Angular and Ethereum. Angular is Google's framework for interactive web applications and provides the interface for patients and care providers. Ethereum is a blockchain platform that can run agreements as code; here it handles the secure storage of diagnoses and access management for hospitals and doctors.",
        },
      ],
    },
  },
  {
    slug: "data-visualisation-using-powerbi",
    published: true,
    industry: { nl: "Industrie", en: "Industry" },
    service: { nl: "Data & BI", en: "Data & BI" },
    tech: ["Power BI", "Power Query", "DAX", "Azure SQL Database"],
    title: {
      nl: "Realtime Power BI-dashboards voor voorspellend onderhoud aan liften",
      en: "Real-time Power BI dashboards for predictive lift maintenance",
    },
    summary: {
      nl: "Een aanbieder van liftdiagnose had zijn liften via IoT aan de cloud gekoppeld, maar miste overzicht. Power BI-rapporten geven technici nu direct inzicht.",
      en: "A lift diagnostics provider had connected its lifts to the cloud through IoT but lacked overview. Power BI reports now give technicians instant insight.",
    },
    tldr: {
      nl: "Helios Benelux zette Power BI in voor een aanbieder van liftdiagnose, monitoring op afstand en voorspellend onderhoud. De IoT-data uit liften gaf geen helder beeld van de KPI’s. Het team loste de data-inconsistentie op, koppelde Power BI aan Azure SQL Database en bouwde interactieve rapporten op realtime liftdata. Technici zien nu reparatiepunten voordat een storing optreedt.",
      en: "Helios Benelux implemented Power BI for a provider of lift diagnostics, remote monitoring and predictive maintenance. IoT data from the lifts gave no clear picture of the KPIs. The team resolved data inconsistencies, connected Power BI to Azure SQL Database and built interactive reports on real-time lift data. Technicians now spot points of repair before a breakdown occurs.",
    },
    client: { nl: "Aanbieder van liftdiagnose, monitoring op afstand en voorspellend onderhoud", en: "Provider of lift diagnostics, remote monitoring and predictive maintenance" },
    challenge: {
      nl: "De klant koppelt liften via IoT aan de cloud, verzamelt sensordata en zet die om in bedrijfsinzichten. Toch ontbrak een helder beeld van de liftprestaties: KPI’s waren lastig te monitoren en te rapporteren, en de data was inconsistent. De klant zocht een business-intelligencetool voor datavisualisatie en analyse.",
      en: "The client connects lifts to the cloud through IoT, gathers sensor data and turns it into business insights. Yet it lacked a clear picture of lift operations: KPIs were hard to monitor and report, and the data was inconsistent. The client was looking for a business intelligence tool for data visualisation and analytics.",
    },
    requirements: {
      nl: [
        "Problemen met inconsistente data oplossen",
        "Een business-intelligencetool integreren voor datavisualisatie en analyse",
        "KPI’s eenvoudig en nauwkeurig monitoren en rapporteren",
      ],
      en: [
        "Resolve data inconsistency issues",
        "Integrate a business intelligence tool for data visualisation and analytics",
        "Easy, accurate KPI monitoring and reporting",
      ],
    },
    solution: {
      nl: [
        "Walkthrough en uitleg van Power BI voor het team van de klant",
        "Interactieve rapporten op maat met realtime liftdata, via een directe koppeling met Azure SQL Database",
        "Data inladen met Power Query",
        "Analyse- en rekenvraagstukken opgelost met DAX, waaronder de verwerking van UTC-tijden",
        "Power BI-rapporten als pdf, die automatisch worden verzonden",
      ],
      en: [
        "A Power BI walkthrough and explanation for the client's team",
        "Custom interactive reports on real-time lift data, through a direct connection to Azure SQL Database",
        "Data loading with Power Query",
        "Analysis and calculation problems solved with DAX, including UTC time handling",
        "Power BI reports as PDFs, sent automatically",
      ],
    },
    outcomes: {
      nl: [
        "Technici kunnen direct diagnosticeren en zien reparatiepunten voordat een storing optreedt",
        "Intuïtieve rapporten op maat",
        "Datavisualisatie voor helder inzicht in KPI’s",
        "Betere prestaties van de liften",
      ],
      en: [
        "Technicians can diagnose instantly and spot points of repair before a breakdown",
        "Intuitive custom reports",
        "Data visualisation for a clear view of KPIs",
        "Better lift performance",
      ],
    },
    role: {
      nl: "De klant werkte voor de invoering van Power BI samen met Helios Solutions, het moederbedrijf van Helios Benelux.",
      en: "The client partnered with Helios Solutions, the parent company of Helios Benelux, to implement Power BI.",
    },
    faq: {
      nl: [
        {
          q: "Wat is Power BI en wat heb je eraan bij onderhoudsdata?",
          a: "Power BI is het business-intelligenceplatform van Microsoft waarmee je data uit verschillende bronnen combineert in interactieve rapporten en dashboards. Voor een aanbieder van liftdiagnose en voorspellend onderhoud gebruikte Helios Benelux Power BI om IoT-data uit liften zichtbaar te maken. KPI’s zijn nu eenvoudig te monitoren en te rapporteren, en technici zien de status van liften direct.",
        },
        {
          q: "Hoe helpen Power BI-dashboards bij voorspellend onderhoud aan liften?",
          a: "Voorspellend onderhoud betekent dat je reparaties plant op basis van data, voordat er iets kapotgaat. De interactieve Power BI-rapporten die Helios Benelux bouwde, gebruiken realtime liftdata uit Azure SQL Database. Daardoor kunnen technici direct diagnosticeren en reparatiepunten herkennen voordat een storing optreedt. Pdf-rapporten worden automatisch verzonden, zodat iedereen dezelfde cijfers ziet.",
        },
        {
          q: "Hoe koppel je Power BI aan IoT-data in Azure?",
          a: "Bij deze liftcase loste Helios Benelux eerst de inconsistenties in de data op. Daarna koppelde het team Power BI rechtstreeks aan Azure SQL Database, de clouddatabase van Microsoft waarin de sensordata staat. Met Power Query wordt de data ingeladen en met DAX, de formuletaal van Power BI, worden berekeningen gemaakt, waaronder de juiste verwerking van UTC-tijden.",
        },
      ],
      en: [
        {
          q: "What is Power BI and how does it help with maintenance data?",
          a: "Power BI is Microsoft's business intelligence platform for combining data from different sources into interactive reports and dashboards. For a provider of lift diagnostics and predictive maintenance, Helios Benelux used Power BI to make IoT data from lifts visible. KPIs are now easy to monitor and report, and technicians see the status of lifts instantly.",
        },
        {
          q: "How do Power BI dashboards support predictive lift maintenance?",
          a: "Predictive maintenance means planning repairs based on data, before something breaks. The interactive Power BI reports Helios Benelux built use real-time lift data from Azure SQL Database. Technicians can diagnose instantly and recognise points of repair before a breakdown occurs. PDF reports are sent automatically, so everyone works from the same figures.",
        },
        {
          q: "How do you connect Power BI to IoT data in Azure?",
          a: "In this lift case, Helios Benelux first resolved the inconsistencies in the data. The team then connected Power BI directly to Azure SQL Database, Microsoft's cloud database that holds the sensor data. Power Query loads the data, and DAX, the formula language of Power BI, handles the calculations, including correct handling of UTC times.",
        },
      ],
    },
    relatedProduct: "solbi",
  },
];
