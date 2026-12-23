import type { CaseStudyBase } from "../case-types";

export const batchD: CaseStudyBase[] = [
  {
    slug: "e-commerce-platform-for-local-artisans",
    published: true,
    industry: { nl: "Retail & e-commerce", en: "Retail & e-commerce" },
    service: { nl: "E-commerce", en: "E-commerce" },
    tech: ["PHP", "Symfony", "MySQL", "SQLite", "Android", "iOS"],
    title: {
      nl: "Online marktplaats en apps voor lokale ambachtelijke producenten in Zwitserland",
      en: "Online marketplace and apps for local artisan producers in Switzerland",
    },
    summary: {
      nl: "Een Zwitserse handelaar in ambachtelijke specialiteiten kreeg een webplatform en mobiele apps waarop lokale makers hun producten verkopen.",
      en: "A Swiss trader in artisan specialities got a web platform and mobile apps where local makers sell and promote their products.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Zwitserse handelaar in ambachtelijke specialiteiten een online marktplaats met web- en mobiele apps. Lokale makers, zoals boeren, bakkers, slagers, brouwers en distilleerders, registreren zich eenvoudig en verkopen hun producten. Klanten kopen bij meerdere makers op één plek. Het resultaat: lagere transactiekosten, betere e-commerce-analyses en meer inkomen voor de makers.",
      en: "Helios Benelux built an online marketplace with web and mobile apps for a Swiss trader in artisan specialities. Local makers such as farmers, bakers, butchers, brewers and distillers register easily and sell their goods. Customers buy from several makers in one place. The result: lower transaction costs, better e-commerce analytics and higher income for the makers.",
    },
    client: {
      nl: "Zwitserse handelaar in ambachtelijke specialiteiten",
      en: "Swiss trader in artisan speciality goods",
    },
    challenge: {
      nl: "De klant wilde lokale makers een eenvoudig online platform geven om ambachtelijke en handgemaakte producten te verkopen en te promoten. De zoekfunctie en de conversie van productpagina’s moesten beter. De deadline was relatief kort en de eisen veranderden tijdens het project regelmatig.",
      en: "The client wanted to give local makers a simple online platform to sell and promote artisanal and handcrafted goods. Search and the conversion rate of product pages needed to improve. The deadline was relatively short and the requirements shifted regularly during the project.",
    },
    requirements: {
      nl: [
        "Een online marktplaats voor de aan- en verkoop van ambachtelijke en handgemaakte producten",
        "Een intuïtieve, interactieve gebruikersinterface",
        "Koppelingen met meerdere betaalproviders",
        "Een model met meerdere partijen: klant, maker en beheerder",
        "E-commerce-tracking",
      ],
      en: [
        "An online marketplace for buying and selling artisanal and handcrafted goods",
        "An intuitive, interactive user interface",
        "Integration with multiple payment gateways",
        "A multi-stakeholder model: customer, artisan and admin",
        "E-commerce tracking",
      ],
    },
    solution: {
      nl: [
        "Webapp en mobiele apps (Android en iOS) voor het kopen en verkopen van ambachtelijke producten",
        "Drie rollen in één platform: klant, maker en back-office-beheerder",
        "Overzichtelijke e-commerce-dashboards voor elke rol",
        "Koppelingen met meerdere betaalproviders",
        "Eenvoudige registratie en stevige authenticatie voor makers",
        "Delen via sociale kanalen zoals WhatsApp, Facebook en Instagram",
      ],
      en: [
        "Web app and mobile apps (Android and iOS) for buying and selling artisanal goods",
        "Three roles in one platform: customer, artisan and back-office admin",
        "Clear e-commerce dashboards for each role",
        "Integration with multiple payment gateways",
        "Easy registration and robust authentication for artisans",
        "Social sharing through channels such as WhatsApp, Facebook and Instagram",
      ],
    },
    outcomes: {
      nl: [
        "Eén plek voor lokale ambachtelijke producten",
        "Een aantrekkelijke gebruikersinterface en gebruikservaring",
        "Effectieve tracking van e-commerce-analyses",
        "Lagere transactiekosten",
        "Meer klanten en een beter inkomen voor lokale makers",
      ],
      en: [
        "One place to find local artisanal goods",
        "An appealing user interface and user experience",
        "Effective e-commerce analytics tracking",
        "Lower transaction costs",
        "A larger customer base and better income for local artisans",
      ],
    },
    role: {
      nl: "Het team van Helios ontwikkelde de webapp en de mobiele apps waarmee mensen unieke producten van meerdere makers kopen.",
      en: "The Helios team developed the web and mobile apps that let people buy unique products from multiple artisans.",
    },
    faq: {
      nl: [
        {
          q: "Wat is een marktplaats met meerdere partijen voor ambachtelijke producten?",
          a: "Een marktplaats met meerdere partijen brengt kopers, verkopers en een beheerder samen in één platform. Bij dit Zwitserse project bouwde Helios Benelux drie rollen: klanten die producten kopen, ambachtelijke makers die zich registreren en hun aanbod beheren, en een back-office-beheerder. Elke rol heeft een eigen e-commerce-dashboard, zodat iedereen alleen ziet wat voor hem of haar relevant is.",
        },
        {
          q: "Met welke technologie is het ambachtelijke e-commerceplatform gebouwd?",
          a: "Het platform voor de Zwitserse handelaar draait op PHP met het Symfony-framework en een MySQL-database. Daarnaast bouwde Helios Benelux mobiele apps voor Android en iOS, met SQLite voor lokale opslag op het toestel. Symfony is een veelgebruikt PHP-framework voor webapplicaties die moeten groeien, en MySQL en SQLite zijn breed ondersteunde databases voor respectievelijk de server en de mobiele app.",
        },
        {
          q: "Hoe helpt zo’n platform lokale makers om meer te verkopen?",
          a: "Op het platform dat Helios Benelux bouwde, registreren lokale makers zoals boeren, bakkers en brouwers zich eenvoudig en verkopen ze direct online. Ze delen hun producten via WhatsApp, Facebook en Instagram. Klanten vinden het aanbod van meerdere makers op één plek. Volgens de klant leverde dat de makers een groter klantenbestand en een beter inkomen op, bij lagere transactiekosten.",
        },
      ],
      en: [
        {
          q: "What is a multi-stakeholder marketplace for artisan products?",
          a: "A multi-stakeholder marketplace brings buyers, sellers and an operator together in one platform. For this Swiss project, Helios Benelux built three roles: customers who buy products, artisans who register and manage what they offer, and a back-office admin. Each role has its own e-commerce dashboard, so everyone sees only what is relevant to them.",
        },
        {
          q: "Which technology was used to build the artisan e-commerce platform?",
          a: "The platform for the Swiss trader runs on PHP with the Symfony framework and a MySQL database. Helios Benelux also built mobile apps for Android and iOS, using SQLite for local storage on the device. Symfony is a widely used PHP framework for web applications that need to grow, while MySQL and SQLite are well-supported databases for the server and the mobile app respectively.",
        },
        {
          q: "How does a platform like this help local makers sell more?",
          a: "On the platform Helios Benelux built, local makers such as farmers, bakers and brewers register easily and sell directly online. They share their products through WhatsApp, Facebook and Instagram. Customers find goods from several makers in one place. According to the client, this gave the artisans a larger customer base and better income, at lower transaction costs.",
        },
      ],
    },
  },
  {
    slug: "e-learning-platform",
    published: true,
    industry: { nl: "Onderwijs", en: "Education" },
    service: { nl: "Webplatform", en: "Web platform" },
    tech: [".NET", "Angular", "Joomla", "MySQL"],
    title: {
      nl: "E-learningplatform met certificering voor managementtraining in Amsterdam",
      en: "E-learning platform with certification for management training in Amsterdam",
    },
    summary: {
      nl: "Een Amsterdamse aanbieder van professionele opleidingen kreeg een e-learningplatform met zelfstudiemodules, voortgangsregistratie en QIP-certificering.",
      en: "An Amsterdam provider of professional training got an e-learning platform with self-paced modules, progress tracking and QIP certification.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Amsterdamse opleider een e-learningplatform waarop managers in hun eigen tempo leiderschaps- en managementvaardigheden ontwikkelen. Het platform combineert een leeromgeving, ledenbeheer en automatische QIP-certificering op basis van online activiteit. HR-afdelingen volgen de voortgang per medewerker. Het resultaat: leren via meerdere kanalen en dashboards met direct inzicht.",
      en: "Helios Benelux built an e-learning platform for an Amsterdam training provider where managers develop leadership and management skills at their own pace. It combines a learning environment, membership management and automatic QIP certification based on online activity. HR departments track progress per employee. The result: learning across channels and dashboards with information at a glance.",
    },
    client: {
      nl: "Aanbieder van professionele opleidingen in Amsterdam",
      en: "Professional training provider in Amsterdam",
    },
    challenge: {
      nl: "De klant bood professionele trainingen aan het hoger management en verstrekte QIP-certificaten op basis van de online activiteiten van leden. Daarvoor was een zelfstudieplatform nodig met complexe berekeningen voor de certificering. Bestaande gegevens moesten uit Joomla worden gehaald, en het team moest zich een nieuwe technologie eigen maken.",
      en: "The client offered professional training to senior management and awarded QIP certificates based on members’ online activities. This called for a self-paced platform with complex calculations for certification. Existing data had to be fetched from Joomla, and the team had to get up to speed with a new technology.",
    },
    requirements: {
      nl: [
        "Een online leerplatform",
        "Een leermanagementsysteem (LMS) voor leden",
        "Beloningen en certificering gekoppeld aan de leermodules",
        "Beheer van gebruikers-ID’s en toegangsrechten",
        "Ledenbeheer voor geregistreerde gebruikers",
      ],
      en: [
        "An online education platform",
        "A learning management system (LMS) for members",
        "Rewards and certification linked to the learning modules",
        "User ID and access management",
        "Membership management for registered users",
      ],
    },
    solution: {
      nl: [
        "Superbeheerder: inschrijving van gebruikers en voortgang per cursus volgen",
        "Instellen van QIP-certificering per gebruiker of organisatie",
        "Automatische e-mailmeldingen zodra een gebruiker een niveau afrondt",
        "HR-afdeling: voortgang per medewerker en per bedrijf, inclusief QIP-voortgang en ledenbeheer",
        "Individuele deelnemers: registratie als lid, een eigen trainingstracker en automatische kwalificatie voor QIP",
        "Deelnemers geven HR-professionals zelf toegang tot hun profiel",
      ],
      en: [
        "Super admin: user enrolment and course progress tracking",
        "QIP certification set-up per user or organisation",
        "Automatic email alerts when a user completes a level",
        "HR department: progress per employee and per company, including QIP progress and membership management",
        "Individual learners: membership registration, a personal training tracker and automatic QIP qualification",
        "Learners grant HR professionals access to their own profile",
      ],
    },
    outcomes: {
      nl: [
        "Leren via meerdere kanalen (omnichannel)",
        "Eenvoudige toegang tot informatie via dashboards",
        "Geïntegreerd, interactief leren",
        "Gecertificeerde zelfstudiemodules voor professionals en particulieren",
      ],
      en: [
        "Omnichannel learning",
        "Easy access to dashboard information",
        "Integrated, interactive learning",
        "Certified self-paced modules for professionals and individuals",
      ],
    },
    faq: {
      nl: [
        {
          q: "Hoe werkt automatische certificering in een e-learningplatform?",
          a: "In het e-learningplatform dat Helios Benelux voor een Amsterdamse opleider bouwde, berekent het systeem op basis van de online activiteiten van een deelnemer of die in aanmerking komt voor QIP-certificering. De superbeheerder stelt de certificering per gebruiker of organisatie in. Rondt iemand een niveau af, dan gaat er automatisch een e-mail uit. Deelnemers kwalificeren zich zo zonder handmatige controle.",
        },
        {
          q: "Welke technologie gebruikte Helios Benelux voor het e-learningplatform?",
          a: "Het e-learningplatform is gebouwd met .NET en Angular, met MySQL als database. De opleider gebruikte al Joomla, een bekend contentmanagementsysteem; Helios Benelux haalde de gegevens daaruit op en verwerkte ze in het nieuwe platform. Het ophalen van data uit Joomla en de complexe berekeningen voor QIP-certificering waren de belangrijkste technische uitdagingen van het project.",
        },
        {
          q: "Wat kan een HR-afdeling met zo’n leerplatform?",
          a: "Op het e-learningplatform van de Amsterdamse opleider volgt de HR-afdeling de leervoortgang per medewerker en voor het hele bedrijf. HR ziet ook hoe ver elke medewerker is met de QIP-certificering en beheert de lidmaatschappen van medewerkers. Deelnemers bepalen zelf of een HR-professional hun profiel mag inzien; die toegang geven ze vanuit hun eigen account.",
        },
      ],
      en: [
        {
          q: "How does automatic certification work in an e-learning platform?",
          a: "In the e-learning platform Helios Benelux built for an Amsterdam training provider, the system uses a learner’s online activities to calculate whether they qualify for QIP certification. The super admin sets up certification per user or organisation. When someone completes a level, an email is sent automatically. Learners therefore qualify without manual checks.",
        },
        {
          q: "Which technology did Helios Benelux use for the e-learning platform?",
          a: "The e-learning platform is built with .NET and Angular, with MySQL as the database. The training provider already used Joomla, a well-known content management system; Helios Benelux fetched the data from it and brought it into the new platform. Fetching data from Joomla and the complex QIP certification calculations were the main technical challenges of the project.",
        },
        {
          q: "What can an HR department do with a learning platform like this?",
          a: "On the Amsterdam training provider’s e-learning platform, the HR department tracks learning progress per employee and for the company as a whole. HR also sees how far each employee has got with QIP certification and manages employee memberships. Learners decide for themselves whether an HR professional may view their profile; they grant that access from their own account.",
        },
      ],
    },
  },
  {
    slug: "optimization-of-vending-machine-management-software",
    published: true,
    industry: { nl: "Retail & e-commerce", en: "Retail & e-commerce" },
    service: { nl: "Legacy-modernisering & cloud", en: "Legacy modernisation & cloud" },
    tech: [".NET", "Bootstrap", "jQuery"],
    metric: { value: "100+", label: { nl: "klanten in Frankrijk en Duitsland", en: "customers in France and Germany" } },
    title: {
      nl: "Beheersoftware voor verkoopautomaten naar de cloud, met meertalig voorraadbeheer",
      en: "Vending machine management software moved to the cloud, with multilingual inventory",
    },
    summary: {
      nl: "Een Frans IT-bedrijf liet zijn software voor automatenbeheer naar de cloud brengen en uitbreiden. Daarna namen meer dan 100 klanten een abonnement.",
      en: "A French IT company had its vending machine management software moved to the cloud and extended. Afterwards, more than 100 customers subscribed.",
    },
    tldr: {
      nl: "Helios Benelux optimaliseerde voor een Frans IT-bedrijf een webapplicatie voor het voorraadbeheer van verkoopautomaten. Het team migreerde de software naar de cloud, maakte haar multi-tenant en meertalig, herstelde de beveiliging en voegde realtime voorraadtracking toe. Daarna steeg de verkoop en nam de klant meer dan 100 abonnees in Frankrijk en Duitsland aan boord.",
      en: "Helios Benelux optimised a web application for vending machine inventory management for a French IT company. The team migrated the software to the cloud, made it multi-tenant and multilingual, fixed its security and added real-time inventory tracking. Sales then rose and the client signed up more than 100 subscribers in France and Germany.",
    },
    client: {
      nl: "Frans IT-bedrijf met software voor automatenbeheer",
      en: "French IT company with vending machine management software",
    },
    challenge: {
      nl: "Het bedrijf had een webapplicatie waarmee gebruikers de voorraad van verkoopautomaten beheren. De prestaties moesten beter, via een migratie naar de cloud, aanpassing van bestaande functies en nieuwe functies. De beveiligingsarchitectuur was gebrekkig en de voorraadstand van de automaten liep niet synchroon.",
      en: "The company had a web application that let users manage vending machine inventory. Performance had to improve through a move to the cloud, changes to existing features and new ones. The security architecture was broken and the stock levels of the machines were out of sync.",
    },
    requirements: {
      nl: [
        "Optimalisatie van de bestaande applicatie",
        "Ondersteuning voor meerdere klanten op één platform (multi-tenancy)",
        "Meertaligheid",
        "Realtime voorraadtracking",
        "Betere beveiliging",
      ],
      en: [
        "Optimisation of the existing application",
        "Support for multiple customers on one platform (multi-tenancy)",
        "Multilingual support",
        "Real-time inventory tracking",
        "Enhanced security",
      ],
    },
    solution: {
      nl: [
        "Migratie van de applicatie naar de cloud",
        "Configuratie voor multi-tenancy, zodat meerdere klanten veilig hetzelfde platform gebruiken",
        "Productbeheer waarmee je een product met één klik toevoegt of wijzigt",
        "Meertalige database in het Frans, Engels, Nederlands, Duits en Spaans",
        "Rolgebaseerd toegangsbeheer om de gebrekkige beveiligingsarchitectuur te herstellen",
        "Synchronisatie van de voorraadstand van de automaten",
      ],
      en: [
        "Migration of the application to the cloud",
        "Multi-tenancy configuration, so several customers can safely share the platform",
        "Product management that lets you add or edit a product in one click",
        "Multilingual database in French, English, Dutch, German and Spanish",
        "Role-based access control to repair the broken security architecture",
        "Synchronisation of the machines’ stock levels",
      ],
    },
    outcomes: {
      nl: [
        "Hogere verkoop na de optimalisatie",
        "Abonnementen voor meer dan 100 klanten in Frankrijk en Duitsland",
        "Centrale controle en zicht op alle kanalen",
        "Optimale voorraadniveaus dankzij realtime tracking",
        "Betere beveiliging met duidelijke verantwoordelijkheden per rol",
      ],
      en: [
        "Higher sales after the optimisation",
        "Subscriptions for more than 100 customers in France and Germany",
        "Centralised control and omnichannel visibility",
        "Optimised stock levels through real-time inventory tracking",
        "Improved security with a clear accountability structure",
      ],
    },
    faq: {
      nl: [
        {
          q: "Wat levert het op om beheersoftware voor verkoopautomaten naar de cloud te brengen?",
          a: "Voor een Frans IT-bedrijf migreerde Helios Benelux de software voor automatenbeheer naar de cloud en maakte haar geschikt voor meerdere klanten tegelijk. Daarnaast kwamen er nieuwe functies bij, zoals realtime voorraadtracking en productbeheer met één klik. Na de optimalisatie steeg de verkoop en kon de klant abonnementen leveren aan meer dan 100 klanten in Frankrijk en Duitsland.",
        },
        {
          q: "Hoe is de beveiliging van de automatensoftware verbeterd?",
          a: "De oorspronkelijke beveiligingsarchitectuur van de automatensoftware was gebrekkig. Helios Benelux voerde rolgebaseerd toegangsbeheer in: elke gebruiker ziet en doet alleen wat bij zijn of haar rol hoort. Samen met de multi-tenantopzet, waarbij klanten elkaars gegevens niet zien, leverde dat betere beveiliging op met een duidelijke structuur van verantwoordelijkheden.",
        },
        {
          q: "Welke talen ondersteunt de software en waarom is dat belangrijk?",
          a: "Helios Benelux ontwierp voor de automatensoftware een meertalige database in het Frans, Engels, Nederlands, Duits en Spaans. Voor een SaaS-product dat in meerdere Europese landen wordt verkocht, is dat een voorwaarde: gebruikers werken in hun eigen taal. De software is gebouwd met .NET, Bootstrap en jQuery en bedient klanten in onder meer Frankrijk en Duitsland.",
        },
      ],
      en: [
        {
          q: "What does moving vending machine management software to the cloud deliver?",
          a: "For a French IT company, Helios Benelux migrated its vending machine management software to the cloud and made it serve several customers at once. New features followed, such as real-time inventory tracking and one-click product management. After the optimisation, sales rose and the client was able to sell subscriptions to more than 100 customers in France and Germany.",
        },
        {
          q: "How was the security of the vending software improved?",
          a: "The original security architecture of the vending software was broken. Helios Benelux introduced role-based access control: each user sees and does only what belongs to their role. Together with the multi-tenant set-up, in which customers cannot see each other’s data, this delivered improved security with a clear accountability structure.",
        },
        {
          q: "Which languages does the software support, and why does that matter?",
          a: "Helios Benelux designed a multilingual database for the vending software in French, English, Dutch, German and Spanish. For a SaaS product sold in several European countries, this is essential: users work in their own language. The software is built with .NET, Bootstrap and jQuery and serves customers in countries including France and Germany.",
        },
      ],
    },
  },
  {
    slug: "platform-for-finding-doctors-appointment-scheduling",
    published: true,
    industry: { nl: "Zorg", en: "Healthcare" },
    service: { nl: "Webplatform", en: "Web platform" },
    tech: ["CodeIgniter", "JavaScript", "jQuery"],
    title: {
      nl: "Platform om artsen te vinden en online afspraken te maken, voor de Duitse zorg",
      en: "Platform to find doctors and book appointments online for German healthcare",
    },
    summary: {
      nl: "Een Duitse informatieaanbieder met gegevens van ruim 370.000 zorginstellingen kreeg een platform voor online afspraken, vacatures en een apotheekwebshop.",
      en: "A German information provider with data on 370,000+ institutions got a platform for online appointments, job openings and a pharmacy webshop.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Duitse adres- en informatieaanbieder met gegevens van ruim 370.000 zorg- en welzijnsinstellingen een online platform. Patiënten vinden artsen via filters op locatie, type en beoordelingen en boeken online een afspraak. Het platform koppelt een apotheekwebshop, vacatures en een gezondheidsencyclopedie. Artsen werken patiëntprofielen bij en plaatsen vacatures.",
      en: "Helios Benelux built an online platform for a German address and information provider holding data on more than 370,000 medical and social institutions. Patients find doctors with filters for location, type and reviews, and book appointments online. The platform links a pharmacy webshop, job openings and a health encyclopaedia. Doctors update patient profiles and post vacancies.",
    },
    client: {
      nl: "Duitse aanbieder van adres- en informatiegegevens over zorg- en welzijnsinstellingen",
      en: "German address and information provider for medical and social institutions",
    },
    challenge: {
      nl: "De klant beschikte over gegevens van meer dan 370.000 medische en sociale instellingen. Hij wilde een platform dat deze zorgverleners en instellingen verbindt, met uitgebreide functies voor online afspraken. Daarnaast moest er een webshop komen waar patiënten voorgeschreven medicijnen online kopen.",
      en: "The client held data on more than 370,000 medical and social institutions. It wanted a platform that connects these practitioners and institutions, with advanced online appointment booking. A webshop was also needed where patients can buy prescribed medicines online.",
    },
    requirements: {
      nl: [
        "Een platform om online artsen te vinden en afspraken te boeken",
        "Een webshop om medicijnen online te bestellen",
        "Uitgebreid zoeken met navigatie en filters, bijvoorbeeld op soort arts",
        "Gebruikers kunnen diagnoses en behandelingen uploaden",
        "Gebruikers kunnen vacatures en opleidingen bij zorginstellingen vinden",
        "Artsen kunnen vacatures publiceren en patiëntgegevens bijwerken",
      ],
      en: [
        "A platform to find doctors online and book appointments",
        "A webshop for ordering medicines online",
        "Advanced search with navigation and filters, for example by type of doctor",
        "Users can upload diagnoses and treatments",
        "Users can find jobs and training at medical institutions",
        "Doctors can publish job openings and update patient data",
      ],
    },
    solution: {
      nl: [
        "Online platform met dynamische filters op locatie, type en beoordelingen",
        "Koppeling met een externe API voor een gezondheidsencyclopedie en kennisupdates",
        "Integratie met een apotheekwebshop",
        "Integratie van vacatures in de zorg",
        "Artsen publiceren vacatures voor hun praktijk en plaatsen artikelen en kennisupdates",
        "Artsen werken patiëntprofielen bij met behandeling, recept en vervolgplan",
      ],
      en: [
        "Online platform with dynamic filters for location, type and reviews",
        "Integration with a third-party API for a health encyclopaedia and knowledge updates",
        "Integration with a pharmacy webshop",
        "Integration of healthcare job openings",
        "Doctors publish job openings at their practice and post articles and knowledge updates",
        "Doctors update patient profiles with treatment, prescription and follow-up plans",
      ],
    },
    outcomes: {
      nl: [
        "Patiënten vinden eenvoudig een arts in de buurt",
        "Zorgprofessionals vinden makkelijker een baan in de zorg",
        "Medicijnen online bestellen",
        "Meer gemak in de behandeling voor artsen",
        "Een netwerk van artsen en verpleegkundige zorg dat artsen online met patiënten verbindt",
      ],
      en: [
        "Patients easily find doctors nearby",
        "Easier job search in the healthcare sector",
        "Online ordering of medicines",
        "More convenience in treatment for doctors",
        "A network of doctors and nursing care that connects doctors with patients online",
      ],
    },
    role: {
      nl: "Helios bouwde het platform dat een netwerk vormt van artsen en verpleegkundige zorg, met vacatures en online contact tussen artsen en patiënten.",
      en: "Helios built the platform that forms a network of doctors and nursing care, with job openings and online contact between doctors and patients.",
    },
    faq: {
      nl: [
        {
          q: "Wat kan een patiënt doen op een platform om artsen te vinden?",
          a: "Op het platform dat Helios Benelux voor een Duitse informatieaanbieder bouwde, zoekt een patiënt artsen met dynamische filters op locatie, soort arts en beoordelingen, en boekt direct online een afspraak. Patiënten kunnen diagnoses en behandelingen uploaden, voorgeschreven medicijnen bestellen via de gekoppelde apotheekwebshop en informatie opzoeken in een geïntegreerde gezondheidsencyclopedie.",
        },
        {
          q: "Welke externe systemen zijn aan het zorgplatform gekoppeld?",
          a: "Helios Benelux koppelde het zorgplatform aan drie externe onderdelen: een API van een derde partij voor een gezondheidsencyclopedie en kennisupdates, een apotheekwebshop voor het online bestellen van medicijnen en een overzicht van vacatures in de zorg. Het platform zelf is gebouwd met het PHP-framework CodeIgniter, JavaScript en jQuery en ontsluit gegevens van ruim 370.000 instellingen.",
        },
        {
          q: "Wat hebben artsen aan zo’n platform?",
          a: "Artsen gebruiken het platform dat Helios Benelux bouwde om vacatures voor hun praktijk te publiceren, artikelen en kennisupdates te plaatsen en patiëntprofielen bij te werken met behandeling, recept en vervolgplan. Zo ontstaat een netwerk van artsen en verpleegkundige zorg waarin artsen online met patiënten in contact komen en makkelijker personeel vinden.",
        },
      ],
      en: [
        {
          q: "What can a patient do on a platform for finding doctors?",
          a: "On the platform Helios Benelux built for a German information provider, a patient searches for doctors with dynamic filters for location, type of doctor and reviews, and books an appointment online straight away. Patients can upload diagnoses and treatments, order prescribed medicines through the linked pharmacy webshop and look up information in an integrated health encyclopaedia.",
        },
        {
          q: "Which external systems are connected to the healthcare platform?",
          a: "Helios Benelux connected the healthcare platform to three external components: a third-party API for a health encyclopaedia and knowledge updates, a pharmacy webshop for ordering medicines online, and a listing of healthcare job openings. The platform itself is built with the PHP framework CodeIgniter, JavaScript and jQuery, and opens up data on more than 370,000 institutions.",
        },
        {
          q: "What do doctors gain from a platform like this?",
          a: "Doctors use the platform Helios Benelux built to publish job openings at their practice, post articles and knowledge updates, and update patient profiles with treatment, prescription and follow-up plans. This creates a network of doctors and nursing care in which doctors connect with patients online and find staff more easily.",
        },
      ],
    },
  },
  {
    slug: "application-for-medical-emergency-help",
    published: true,
    industry: { nl: "Zorg", en: "Healthcare" },
    service: { nl: "Mobiele apps", en: "Mobile apps" },
    tech: ["Android", "Angular", "Knockout.js"],
    title: {
      nl: "Noodhulp-app die automatisch familie waarschuwt bij een medisch noodgeval, Duitsland",
      en: "Emergency app that automatically alerts family in a medical emergency, Germany",
    },
    summary: {
      nl: "Een Duitse klant kreeg een Android-app die bij een medisch noodgeval automatisch noodcontacten belt, een bericht stuurt en de locatie deelt.",
      en: "A German client got an Android app that automatically calls emergency contacts, sends a message and shares the location in a medical emergency.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Duitse klant een Android-app voor mensen met een hoog risico op bewustzijnsverlies, zoals zwaargewonde sporters, chronisch zieken en zelfstandig wonende ouderen. Voert de gebruiker geen veiligheidscode in, dan belt de app automatisch noodcontacten, speelt een ingesproken bericht af en deelt de locatie, zonder noodknop of ingeschakelde gps.",
      en: "Helios Benelux built an Android app for a German client, aimed at people at high risk of losing consciousness, such as critically injured athletes, chronically ill patients and seniors living independently. If the user does not enter a safety code, the app calls emergency contacts, plays a recorded message and shares the location, without an emergency button or GPS switched on.",
    },
    client: {
      nl: "Duitse opdrachtgever in de zorg",
      en: "German client in healthcare",
    },
    challenge: {
      nl: "De klant wilde het waarschuwen van familie en noodcontacten automatiseren voor mensen die het bewustzijn kunnen verliezen. Een mobiele app moest bellen en berichten sturen zonder dat iemand op een noodknop drukt, een ingesproken bericht via de luidspreker afspelen en de locatie delen zonder dat gps aanstaat. Daarnaast moest het team zich nieuwe technologie zoals Angular 5 en Knockout.js eigen maken.",
      en: "The client wanted to automate alerting family and emergency contacts for people who may lose consciousness. A mobile app had to call and send messages without anyone pressing an emergency button, play a recorded message on loudspeaker and share the location without GPS switched on. The team also had to get up to speed with new technology such as Angular 5 and Knockout.js.",
    },
    requirements: {
      nl: [
        "Een mobiele app die vrienden en familie automatisch waarschuwt bij een medisch noodgeval",
        "Oproepen naar noodcontacten zonder op een noodknop te drukken",
        "De automatische oproep speelt een ingesproken audiobestand af via de luidspreker",
        "Een opgeslagen sms-bericht naar het noodcontact van de patiënt",
        "Locatie delen, zodat bekend is waar de persoon in nood zich bevindt",
      ],
      en: [
        "A mobile app that automatically notifies close friends and family in a medical emergency",
        "Calls to emergency contacts without pressing an emergency button",
        "The automatic call plays a recorded audio file on loudspeaker",
        "A saved text message sent to the patient’s emergency contact",
        "Location sharing to know the whereabouts of the person in need",
      ],
    },
    solution: {
      nl: [
        "Automatisch meldingsproces: de gebruiker bevestigt met een code dat alles in orde is",
        "Het alarm gaat af wanneer de code niet wordt ingevoerd",
        "Bij een alarm speelt de app een ingesproken bericht af via de luidspreker",
        "De locatie van de gebruiker wordt per bericht gedeeld",
        "Android-API om het ingesproken bericht automatisch uit te zenden",
        "Meertaligheid via taalinstellingen die in XML zijn vastgelegd",
      ],
      en: [
        "Automated notification process: the user confirms they are safe by entering a code",
        "The alarm is triggered when the code is not entered",
        "When the alarm goes off, the app plays a recorded message on loudspeaker",
        "The user’s location is shared by message",
        "Android API to broadcast the recorded audio automatically",
        "Multilingual support through language properties defined in XML",
      ],
    },
    outcomes: {
      nl: [
        "Medische hulp bereikte mensen met een medisch noodgeval",
        "Meertalige ondersteuning voor gebruikers in verschillende landen",
        "Gebruikers krijgen informatie over hun gezondheid en welzijn",
      ],
      en: [
        "Medical help reached people with medical emergencies",
        "Multilingual support for people in different locales worldwide",
        "Users get information about their health and wellness",
      ],
    },
    role: {
      nl: "Helios stelde mensen in een kritieke medische situatie in staat hulp in te roepen en hun locatie te delen, zonder gps aan te zetten of een noodknop in te drukken.",
      en: "Helios enabled people in a critical medical condition to call for help and share their location without turning on GPS or pressing an emergency button.",
    },
    faq: {
      nl: [
        {
          q: "Hoe werkt een noodhulp-app zonder noodknop?",
          a: "De noodhulp-app die Helios Benelux voor een Duitse klant bouwde, werkt met een veiligheidscode. De gebruiker bevestigt met een code dat alles in orde is. Wordt de code niet ingevoerd, dan gaat het alarm af: de app belt automatisch de noodcontacten, speelt een ingesproken bericht af via de luidspreker en stuurt een bericht met de locatie van de gebruiker.",
        },
        {
          q: "Voor wie is een app voor medische noodhulp bedoeld?",
          a: "De Android-app die Helios Benelux ontwikkelde, is bedoeld voor mensen met een hoog risico op bewustzijnsverlies. De Duitse klant noemde drie groepen: zwaargewonde sporters, chronisch zieke patiënten en ouderen die zelfstandig wonen. Juist zij kunnen in een noodgeval vaak zelf geen knop meer indrukken, daarom waarschuwt de app familie en vrienden automatisch.",
        },
        {
          q: "Welke technologie zit achter de noodhulp-app?",
          a: "De noodhulp-app is een Android-app. Helios Benelux gebruikte een Android-API om het ingesproken bericht automatisch via de luidspreker uit te zenden, en legde de taalinstellingen vast in XML voor meertalige ondersteuning. Daarnaast werkte het team met Angular 5 en Knockout.js. Het delen van de locatie zonder ingeschakelde gps was een van de technische uitdagingen.",
        },
      ],
      en: [
        {
          q: "How does an emergency app work without an emergency button?",
          a: "The emergency app Helios Benelux built for a German client works with a safety code. The user confirms with a code that they are safe. If the code is not entered, the alarm goes off: the app automatically calls the emergency contacts, plays a recorded message on loudspeaker and sends a message with the user’s location.",
        },
        {
          q: "Who is a medical emergency app intended for?",
          a: "The Android app Helios Benelux developed is intended for people at high risk of losing consciousness. The German client named three groups: critically injured athletes, chronically ill patients and seniors living independently. These are the people who often cannot press a button themselves in an emergency, which is why the app alerts family and friends automatically.",
        },
        {
          q: "Which technology is behind the emergency app?",
          a: "The emergency app is an Android app. Helios Benelux used an Android API to broadcast the recorded message automatically on loudspeaker, and defined language properties in XML for multilingual support. The team also worked with Angular 5 and Knockout.js. Sharing the location without GPS switched on was one of the technical challenges.",
        },
      ],
    },
  },
];
