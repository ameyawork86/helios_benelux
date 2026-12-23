import type { CaseStudyBase } from "../case-types";

export const batchC: CaseStudyBase[] = [
  {
    slug: "telematics-fleet-management",
    published: true,
    legacySlugs: [
      "mobile-application-for-optimized-fleet-management",
      "communicator-application-for-fleet-drivers-and-managers",
      "ai-led-driver-behavioral-scorecards-to-improve-safety",
    ],
    industry: { nl: "Mobiliteit & logistiek", en: "Mobility & logistics" },
    service: { nl: "Mobiele apps", en: "Mobile apps" },
    tech: ["Xamarin", "Angular", "Ext JS", "React", "Symfony", "Android", "iOS", "Swift", "JavaScript"],
    title: {
      nl: "Fleetmanagement-app, chauffeurscommunicatie en AI-rijscores voor een telematicabedrijf",
      en: "Fleet apps, driver messaging and AI driver scorecards for a telematics provider",
    },
    summary: {
      nl: "Een internationale telematica-aanbieder kreeg van Helios een fleetmanagement-app, een communicatie-app voor chauffeurs en AI-scores voor veiliger rijgedrag.",
      en: "For a global telematics provider, Helios built a fleet management app, a driver–manager communicator and AI scorecards for safer driving.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een internationale aanbieder van fleetmanagement, ELD en voertuigtelematica drie samenhangende oplossingen: native mobiele apps om wagenparken live te volgen, een communicatie-app waarmee fleetmanagers taken aan chauffeurs toewijzen, en een ELD-app met AI-camerabeelden en rijgedragscores. Resultaat: realtime inzicht, minder papierwerk, betere communicatie en meer veiligheid op de weg.",
      en: "Helios Benelux built three connected solutions for a global provider of fleet management, ELD and vehicle telematics: native mobile apps to track fleets live, a communicator app that lets fleet managers assign tasks to drivers, and an ELD app with AI camera footage and driver scorecards. The result: real-time visibility, less paperwork, better communication and safer driving.",
    },
    client: {
      nl: "Internationale aanbieder van fleetmanagement, telematica, ELD en voertuigbeveiliging, actief in Afrika, Europa en Zuidoost-Azië",
      en: "Global provider of fleet management, telematics, ELD and vehicle security services, active in Africa, Europe and South-East Asia",
    },
    challenge: {
      nl: "De klant wilde zijn bestaande webgebaseerde fleetmanagementoplossing vernieuwen, zodat vlooteigenaren hun voertuigen altijd en overal kunnen volgen. Daarnaast was er behoefte aan directe communicatie tussen fleetmanagers en chauffeurs, en aan software die gegevens uit de ELD (Electronic Logging Device) verwerkt en rij- en rusttijden bijhoudt. De bestaande API’s waren niet geschikt voor Android en iOS, en omdat de oplossing op vier servers draaide, laadden locaties traag op de kaart.",
      en: "The client wanted to renew its existing web-based fleet management solution so fleet owners could monitor their vehicles from anywhere, at any time. It also needed direct communication between fleet managers and drivers, and software that collects data from the ELD (Electronic Logging Device) and keeps track of driving and rest hours. The existing APIs were not compatible with Android and iOS, and because the solution was hosted on four servers, locations loaded slowly on the map.",
    },
    requirements: {
      nl: [
        "De bestaande webapplicatie omzetten naar native mobiele apps, met een eigen kaart die de live locatie en beweging van meerdere vloten toont",
        "Realtime communicatie met chauffeurs: taken toewijzen en de status volgen",
        "Chauffeurs accepteren taken en uploaden een digitale handtekening, op een beveiligd platform",
        "Registratie van RODS (Record of Duty Status) en HOS (Hours of Service), oftewel dienst-, rij- en rusttijden",
        "Monitoring van grote wagenparken, inclusief motor, snelheid en kilometerstand, en het volgen van klantverzoeken",
        "Minder papierwerk voor chauffeurs en fleetmanagers door automatisering",
      ],
      en: [
        "Convert the existing web application into native mobile apps, with a custom map showing the live location and movement of multiple fleets",
        "Real-time communication with drivers: assign tasks and track their status",
        "Drivers accept tasks and upload a digital signature, on a secure platform",
        "Tracking of RODS (Record of Duty Status) and HOS (Hours of Service), in other words duty, driving and rest hours",
        "Monitoring of large fleets, including engine, speed and odometer readings, and tracking of customer requests",
        "Less paperwork for drivers and fleet managers through automation",
      ],
    },
    solution: {
      nl: [
        "Native mobiele apps (Xamarin) met een eenvoudige, overzichtelijke interface, gebouwd op API’s die uit de bestaande webapplicatie zijn gehaald",
        "Een eigen kaart zonder Google Maps of Apple Maps, met realtime tracking van meerdere vloten",
        "Een wachtrij (queue) op serverniveau, zodat locaties sneller op de kaart laden",
        "GPS-monitoring van het wagenpark met directe meldingen en notificaties",
        "Een communicator-app voor Android en iOS: taken toewijzen en accepteren, status bijwerken, chatten en na acceptatie en handtekening een kaartweergave",
        "Beveiliging op orde: de SSL-certificeringseisen gehaald door het TLS-protocol te upgraden, en gebruikers op verschillende locaties herkennen via inloggegevens en locatiekeuze in hun profiel",
        "Een ELD-app die rij- en rusttijden over tijdzones heen registreert en chauffeurs hun dagplanning, nieuwe opdrachten en bewijs van afronding op één plek geeft",
        "AI-rijgedragscores en slimme camera’s die dode hoeken zichtbaar maken, met gesproken meldingen waarschuwen voor gevaar en beelden vastleggen als bewijs bij onterechte schadeclaims",
      ],
      en: [
        "Native mobile apps (Xamarin) with a simple, clear interface, built on APIs extracted from the existing web application",
        "A custom map without Google Maps or Apple Maps, with real-time tracking of multiple fleets",
        "A queue at server level so locations load faster on the map",
        "GPS fleet monitoring with instant alerts and notifications",
        "A communicator app for Android and iOS: assign and accept tasks, update status, chat, and a map view once a task is accepted and signed",
        "Security in order: SSL certification criteria met by upgrading the TLS protocol, and users in different locations identified through their login credentials and the location chosen in their profile",
        "An ELD app that records driving and rest hours across time zones and gives drivers their daily schedule, new jobs and proof of completion in one place",
        "AI driver behaviour scorecards and smart cameras that show blind spots, warn of danger through voice messages and record footage as evidence against false accident claims",
      ],
    },
    outcomes: {
      nl: [
        "Realtime volgen van voertuigen bespaart tijd en kosten en maakt het wagenparkbeheer transparant",
        "Efficiëntere workflow, betere communicatie en lagere operationele kosten",
        "Geautomatiseerde fleetprocessen: minder papierwerk en geen dubbel werk voor chauffeurs en managers",
        "Slimme, digitale registratie van rij- en rusttijden met de ELD",
        "Minder ongelukken, en chauffeurs zijn beter beschermd tegen onterechte schadeclaims",
      ],
      en: [
        "Real-time vehicle tracking saves time and cost and makes fleet management transparent",
        "More efficient workflow, better communication and lower operational costs",
        "Automated fleet operations: less paperwork and no repeated tasks for drivers and managers",
        "Smart, digital record keeping of driving and rest hours with the ELD",
        "Fewer accidents, and drivers are better protected against false accident claims",
      ],
    },
    role: {
      nl: "Helios ontwikkelde voor deze klant meerdere softwareproducten op basis van een agile samenwerkingsmodel.",
      en: "Helios developed several software products for this client under an agile engagement model.",
    },
    faq: {
      nl: [
        {
          q: "Wat is een ELD en waarom registreer je rij- en rusttijden digitaal?",
          a: "Een ELD (Electronic Logging Device) is een apparaat in het voertuig dat motor- en ritgegevens vastlegt, zoals dienst-, rij- en rusttijden. Helios Benelux bouwde voor een telematica-aanbieder een mobiele app die deze ELD-gegevens verwerkt, ook over verschillende tijdzones heen. Zo houden chauffeurs en fleetmanagers hun registratie bij zonder papierwerk en worden chauffeurs niet overbelast.",
        },
        {
          q: "Hoe maak je van een bestaande fleetmanagement-webapp een native mobiele app?",
          a: "Helios Benelux haalde de relevante API’s uit de bestaande webapplicatie, omdat die niet direct geschikt waren voor Android en iOS, en bouwde daarop native apps met Xamarin. In plaats van Google Maps of Apple Maps kwam er een eigen kaart met realtime posities van meerdere vloten. Een wachtrij op de server zorgt dat locaties snel laden, ook al draait de oplossing op vier servers.",
        },
        {
          q: "Hoe helpen AI-rijgedragscores en slimme camera’s chauffeurs?",
          a: "In de oplossing van Helios Benelux beoordelen AI-scorecards het rijgedrag van chauffeurs. Slimme camera’s maken dode hoeken zichtbaar en waarschuwen met gesproken meldingen voor gevaar. De camerabeelden worden vastgelegd, zodat een chauffeur kan aantonen dat hij niet schuldig was aan een ongeluk. Zo dragen de scores en camera’s bij aan minder ongelukken en bescherming tegen onterechte schadeclaims.",
        },
      ],
      en: [
        {
          q: "What is an ELD and why record driving hours digitally?",
          a: "An ELD (Electronic Logging Device) is an in-vehicle device that records engine and trip data, such as duty, driving and rest hours. Helios Benelux built a mobile app for a telematics provider that processes this ELD data, including across different time zones. Drivers and fleet managers keep their records without paperwork, and drivers are protected from being overworked.",
        },
        {
          q: "How do you turn an existing fleet management web app into a native mobile app?",
          a: "Helios Benelux extracted the relevant APIs from the existing web application, because they were not directly compatible with Android and iOS, and built native apps on top of them with Xamarin. Instead of Google Maps or Apple Maps, it created a custom map with real-time positions of multiple fleets. A server-side queue makes locations load quickly, even though the solution runs on four servers.",
        },
        {
          q: "How do AI driver scorecards and smart cameras help drivers?",
          a: "In the solution Helios Benelux built, AI scorecards assess drivers’ driving behaviour. Smart cameras show blind spots and warn drivers of potential danger through voice messages in real time. The footage is recorded, so a driver can prove they were not at fault in an accident. Together, the scorecards and cameras help reduce accidents and protect drivers from false claims.",
        },
      ],
    },
  },
  {
    slug: "ai-blockchain-based-platform-for-empowering-football-transfers",
    published: true,
    industry: { nl: "Sport", en: "Sports" },
    service: { nl: "Blockchain", en: "Blockchain" },
    tech: ["Hyperledger", "MySQL", "React"],
    title: {
      nl: "Blockchain- en AI-platform voor veilige, transparante voetbaltransfers",
      en: "Blockchain and AI platform for secure, transparent football transfers",
    },
    summary: {
      nl: "Een SaaS-platform op Hyperledger waarop clubs, agenten en spelers transfers veilig, transparant en volgens de regels afhandelen.",
      en: "A SaaS platform on Hyperledger where clubs, agents and players handle transfers securely, transparently and in line with the regulations.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een initiatiefnemer in de voetbalwereld een SaaS-platform op blockchain (Hyperledger) voor transfers van individuele spelers. Clubs, agenten en spelers wisselen er veilig informatie uit, volgen biedingen en transferstatus realtime en tekenen contracten digitaal. AI-analyses ondersteunen betere prestaties. Het resultaat: transfers die eenvoudiger, transparanter en aantoonbaar volgens de regels verlopen.",
      en: "Helios Benelux built a SaaS platform on blockchain (Hyperledger) for individual football player transfers, for a founder with a vision for football leagues. Clubs, agents and players exchange information securely, follow bids and transfer status in real time and sign contracts digitally. AI analytics support better performance. The result: transfers that are simpler, more transparent and demonstrably compliant.",
    },
    client: {
      nl: "Initiatiefnemer van een transferplatform voor voetbalcompetities",
      en: "Founder of a transfer platform for football leagues",
    },
    challenge: {
      nl: "In 2018 kwam de klant met het idee voor software waarmee voetbalcompetities transfers van individuele spelers eenvoudig en volgens de regels via blockchain kunnen afhandelen. De afstemming tussen clubs moest efficiënter, en spelers moesten meer transparantie en vertrouwen krijgen in het proces. Alle communicatie tussen competities, clubs en agenten moest daarbij zeer goed beveiligd zijn.",
      en: "In 2018 the client came up with the idea for software that lets football leagues handle individual player transfers simply and compliantly through blockchain. Coordination between clubs had to become more efficient, and players needed more transparency and confidence in the process. All interaction between leagues, clubs and agents also had to be highly secure.",
    },
    requirements: {
      nl: [
        "Een SaaS-platform voor voetbalprofessionals, competities en transfers",
        "Beveiligde communicatie op basis van blockchain, met hoge beveiliging voor contact tussen competities",
        "Een soepele overgang van een speler van de ene club naar de andere",
        "Transparante, onveranderlijke gegevens met aantoonbare herkomst (provenance) en redundantie",
        "AI-gestuurde voorspellende analyses om prestaties te verbeteren",
        "Een mobiele app bij het platform",
      ],
      en: [
        "A SaaS platform for football professionals, leagues and transfers",
        "Secure blockchain-based communication, with high security for interactions between leagues",
        "A smooth transfer of a player from one club to another",
        "Transparent, immutable data with provenance and redundancy",
        "AI-driven predictive analytics to improve performance",
        "A mobile app for the platform",
      ],
    },
    solution: {
      nl: [
        "Een SaaS-platform dat transfers vereenvoudigt, met snelle prijsvorming en beveiligde voetbalcontracten",
        "Biedingsinteresse wordt alleen geaccepteerd van gecertificeerde clubs, na authenticatie",
        "Realtime updates van transferprijs en -status voor clubs, en een dashboard met de gedetailleerde transferstatus voor spelers",
        "Digitale handtekening voor contracten en veilige, toegankelijke opslag van geverifieerde contracten",
        "Agenten beheren transferprocessen en communiceren veilig met clubs; een mobiele app verbindt spelers en clubleden",
        "Bevestiging dat elke transfer aan de regelgeving voldoet",
      ],
      en: [
        "A SaaS platform that simplifies transfers, with rapid price discovery and secure football contracts",
        "Bidding interest is only accepted from certified clubs, after authentication",
        "Real-time updates of transfer price and status for clubs, and a dashboard with detailed transfer status for players",
        "Digital signatures for contracts and secure, accessible storage of verified contracts",
        "Agents manage transfer processes and interact securely with clubs; a mobile app connects players and club members",
        "Confirmation that every transfer meets regulatory requirements",
      ],
    },
    outcomes: {
      nl: [
        "Informatie wordt veilig uitgewisseld tussen clubs, agenten en spelers",
        "Betere communicatie tussen spelers en clubs",
        "Transfers verlopen transparant, met onveranderlijke en controleerbare gegevens",
        "Naleving van de regelgeving wordt per transfer bevestigd",
      ],
      en: [
        "Information is exchanged securely between clubs, agents and players",
        "Better communication between players and clubs",
        "Transfers are transparent, with immutable and verifiable data",
        "Regulatory compliance is confirmed for each transfer",
      ],
    },
    role: {
      nl: "Het AI-team van Helios werkte samen met blockchainspecialisten om deze oplossing te bouwen.",
      en: "Helios’s AI team worked alongside blockchain experts to build this solution.",
    },
    faq: {
      nl: [
        {
          q: "Waarom gebruik je blockchain voor voetbaltransfers?",
          a: "Blockchain is een gedeeld register waarin gegevens niet ongemerkt kunnen worden gewijzigd. Voor voetbaltransfers betekent dat: elke stap, van bieding tot ondertekend contract, is vastgelegd en controleerbaar voor alle partijen. In het platform dat Helios Benelux bouwde, zorgt blockchain voor transparantie, onveranderlijke gegevens, aantoonbare herkomst en redundantie, en voor beveiligde communicatie tussen competities, clubs en agenten.",
        },
        {
          q: "Welke technologie zit achter het transferplatform?",
          a: "Het voetbaltransferplatform van Helios Benelux draait op Hyperledger, een open-source blockchainframework voor zakelijke toepassingen waarbij bekende partijen samenwerken. Daarnaast gebruikt het platform MySQL voor gegevensopslag en React voor de webinterface. Het AI-team van Helios werkte samen met blockchainspecialisten, en AI-gestuurde voorspellende analyses ondersteunen prestaties. Er hoort ook een mobiele app bij het platform.",
        },
        {
          q: "Wie gebruiken het platform en wat kunnen ze ermee?",
          a: "Het platform van Helios Benelux is bedoeld voor clubs, spelersagenten en spelers. Gecertificeerde clubs brengen geauthenticeerde biedingen uit en zien transferprijs en -status realtime. Agenten beheren het transferproces en communiceren veilig met clubs. Spelers volgen hun transfer in een dashboard. Contracten worden digitaal ondertekend, veilig opgeslagen en getoetst aan de regelgeving.",
        },
      ],
      en: [
        {
          q: "Why use blockchain for football transfers?",
          a: "A blockchain is a shared ledger in which data cannot be changed unnoticed. For football transfers, that means every step, from bid to signed contract, is recorded and verifiable by all parties. In the platform Helios Benelux built, blockchain provides transparency, immutable data, provenance and redundancy, as well as secure communication between leagues, clubs and agents.",
        },
        {
          q: "Which technology is behind the transfer platform?",
          a: "The football transfer platform Helios Benelux built runs on Hyperledger, an open-source blockchain framework for business use cases in which known parties work together. It also uses MySQL for data storage and React for the web interface. Helios’s AI team worked with blockchain experts, and AI-driven predictive analytics support performance. The platform also comes with a mobile app.",
        },
        {
          q: "Who uses the platform and what can they do with it?",
          a: "The platform Helios Benelux built is meant for clubs, player agents and players. Certified clubs place authenticated bids and see transfer price and status in real time. Agents manage the transfer process and interact securely with clubs. Players follow their transfer in a dashboard. Contracts are signed digitally, stored securely and checked against the regulations.",
        },
      ],
    },
  },
  {
    slug: "ai-driven-car-recognition-system",
    published: true,
    industry: { nl: "Automotive", en: "Automotive" },
    service: { nl: "AI & computer vision", en: "AI & computer vision" },
    tech: ["Python", "TensorFlow", "Android", "iOS", "AngularJS"],
    title: {
      nl: "AI-herkenning van auto’s op foto’s voor een Europese occasionhandel",
      en: "AI car recognition from photos for a European used-car business",
    },
    summary: {
      nl: "Een Europese occasionspecialist laat auto’s op verkoopfoto’s automatisch herkennen op merk en model, en beheert prijzen per type, merk en model.",
      en: "A European used-car leader automatically recognises cars by brand and model in sellers’ photos, and manages prices by type, brand and model.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een toonaangevend Europees bedrijf in gebruikte auto’s een AI-platform dat auto’s herkent op foto’s die verkopers online plaatsen. Het systeem onderscheidt merk en model, deelt auto’s automatisch in segmenten in en koppelt prijsbeheer aan type, merk en model. Zo is het proces geautomatiseerd en kost de online verkoop veel minder handwerk.",
      en: "Helios Benelux built an AI platform for a leading European used-car business that recognises cars in the photos sellers post online. The system distinguishes brand and model, segments cars automatically and links price management to car type, brand and model. The process is now automated, and selling online takes far less manual effort.",
    },
    client: {
      nl: "Toonaangevend Europees bedrijf in gebruikte auto’s",
      en: "Leading European used-car business",
    },
    challenge: {
      nl: "De klant wilde zijn online verkoop verbeteren met een systeem dat auto’s herkent aan de hand van foto’s en het exterieur, en daarbij merk en model onderscheidt. Het importeren en beheren van gegevens over nieuwe en gebruikte auto’s was omslachtig. Daarnaast moesten prijsparameters worden bepaald voor veel auto’s en modellen, en moest de oplossing werken met verschillende soorten video en camera’s.",
      en: "The client wanted to improve its online sales with a system that recognises cars from images and exteriors and distinguishes brand and model. Importing and managing data on new and used cars was cumbersome. Pricing parameters also had to be defined for many cars and models, and the solution had to work with different video and camera types.",
    },
    requirements: {
      nl: [
        "Een AI-platform dat gebruikte auto’s online herkent en onderscheidt",
        "Automatische segmentatie van occasions op model",
        "Prijsbeheer op basis van type, merk en model",
        "Een module die werkt met video en verschillende camera’s",
        "Mobiele apps bij het platform",
        "Een prettige gebruikerservaring met een modern JavaScript-framework",
      ],
      en: [
        "An AI platform that recognises and distinguishes used cars online",
        "Automated segmentation of used cars by model",
        "Price management based on type, brand and model",
        "A module that works with video and different camera types",
        "Mobile apps for the platform",
        "A strong user experience with a modern JavaScript framework",
      ],
    },
    solution: {
      nl: [
        "Automatisch onderscheid tussen nieuwe en gebruikte auto’s",
        "AI-segmentatie op basis van de foto’s die verkopers plaatsen (Python en TensorFlow)",
        "Realtime segmentatie met één klik",
        "Prijsbeheer per autotype, model en merk",
        "Getest op compatibiliteit met verschillende video- en cameratypes, met apps voor Android en iOS",
        "Een intuïtieve gebruikersinterface in AngularJS",
      ],
      en: [
        "Automatic distinction between new and used cars",
        "AI segmentation based on the images sellers post (Python and TensorFlow)",
        "Real-time, one-click segmentation",
        "Price management by car type, model and brand",
        "Compatibility tested with different video and camera types, with apps for Android and iOS",
        "An intuitive user interface built in AngularJS",
      ],
    },
    outcomes: {
      nl: [
        "Auto’s worden efficiënt herkend op de online geplaatste foto’s",
        "Prijsbeheer per type, merk en model op één plek",
        "Het proces is geautomatiseerd, met veel minder handmatig werk",
      ],
      en: [
        "Cars are recognised efficiently from the photos posted online",
        "Price management by type, brand and model in one place",
        "The process is automated, with far less manual work",
      ],
    },
    faq: {
      nl: [
        {
          q: "Hoe herkent AI een auto op een foto?",
          a: "Computer vision is het onderdeel van AI dat computers leert beelden te interpreteren. Een model wordt getraind op veel voorbeeldfoto’s en leert zo kenmerken te herkennen. In het platform dat Helios Benelux bouwde voor een Europese occasionhandel, herkent het systeem elementen in de foto’s die verkopers online plaatsen, en onderscheidt het daarmee merk en model van de auto.",
        },
        {
          q: "Welke technologie is gebruikt voor de autoherkenning?",
          a: "Helios Benelux bouwde het herkenningsplatform met Python en TensorFlow, het veelgebruikte open-source framework voor machine learning van Google. De gebruikersinterface is gemaakt in AngularJS en er zijn mobiele apps voor Android en iOS. De oplossing is getest op compatibiliteit met verschillende video- en cameratypes, zodat beelden uit uiteenlopende bronnen kunnen worden verwerkt.",
        },
        {
          q: "Hoe helpt automatische autoherkenning bij prijsbeheer?",
          a: "Zodra het platform van Helios Benelux een auto heeft herkend en ingedeeld op type, merk en model, kan de prijs op basis van die segmentatie worden beheerd. Dat was nodig omdat de klant prijsparameters moest bepalen voor veel auto’s en modellen. Door herkenning en segmentatie te automatiseren, is het importeren en beheren van autogegevens veel minder handwerk.",
        },
      ],
      en: [
        {
          q: "How does AI recognise a car in a photo?",
          a: "Computer vision is the field of AI that teaches computers to interpret images. A model is trained on many example images and learns to recognise their features. In the platform Helios Benelux built for a European used-car business, the system recognises elements in the photos sellers post online and uses them to distinguish the car’s brand and model.",
        },
        {
          q: "Which technology was used for the car recognition?",
          a: "Helios Benelux built the recognition platform with Python and TensorFlow, Google’s widely used open-source machine learning framework. The user interface was built in AngularJS, and there are mobile apps for Android and iOS. The solution was tested for compatibility with different video and camera types, so images from a range of sources can be processed.",
        },
        {
          q: "How does automatic car recognition help with pricing?",
          a: "Once the platform Helios Benelux built has recognised a car and classified it by type, brand and model, its price can be managed based on that segmentation. This mattered because the client had to define pricing parameters for many cars and models. Automating recognition and segmentation means importing and managing car data takes far less manual work.",
        },
      ],
    },
  },
  {
    slug: "an-online-platform-for-car-insurance",
    published: true,
    industry: { nl: "Verzekeringen", en: "Insurance" },
    service: { nl: "SaaS-productontwikkeling", en: "SaaS product engineering" },
    tech: [".NET", "C#", "JavaScript", "MySQL"],
    metric: { value: "150", label: { nl: "autodealers in het verkoopnetwerk", en: "car dealers in the sales network" } },
    title: {
      nl: "Vernieuwd SaaS-platform voor autoverzekeringen, verkocht via dealers en callcenters",
      en: "Rebuilt SaaS platform for car insurance sold through car dealers and call centres",
    },
    summary: {
      nl: "Een verzekeringsmakelaar liet zijn boekingsplatform voor autoverzekeringen herbouwen als SaaS-platform voor 150 autodealers en ruim 200 agenten.",
      en: "An insurance broker had its car insurance booking platform rebuilt as a SaaS platform for 150 car dealers and more than 200 call centre agents.",
    },
    tldr: {
      nl: "Helios Benelux herbouwde voor een gevestigde verzekeringsmakelaar, gesteund door een van de grootste verzekeraars van Europa, het boekingsplatform voor autoverzekeringen. Het platform wordt gebruikt door 150 autodealers en callcenters met ruim 200 agenten. Het werd een SaaS-webapplicatie met automatische premieberekening, een beheerdashboard, een koppeling met het voertuigregistratiesysteem SAMS en analytics. Resultaat: eenvoudiger beheer en extra inkomsten.",
      en: "Helios Benelux rebuilt the car insurance booking platform of an established insurance broker backed by one of Europe’s largest insurance organisations. The platform is used by 150 car dealers and call centres with more than 200 agents. It became a SaaS web application with automatic premium calculation, an admin dashboard, integration with the SAMS vehicle registration system and analytics. The result: easier management and additional revenue.",
    },
    client: {
      nl: "Gevestigde verzekeringsmakelaar, gesteund door een van de grootste verzekeraars van Europa",
      en: "Established insurance broker, backed by one of Europe’s largest insurance organisations",
    },
    challenge: {
      nl: "De makelaar verkocht autoverzekeringen via een netwerk van 150 autodealers en marketingcallcenters met ruim 200 agenten, met een eigen boekingsplatform. De backend van dat platform gaf problemen en de frontend was niet intuïtief en lastig in gebruik. De klant wilde het platform volledig opnieuw laten ontwerpen en ontwikkelen.",
      en: "The broker sold car insurance through a network of 150 car dealers and marketing call centres with more than 200 agents, using its own booking platform. The platform’s backend caused problems, and the frontend lacked intuitiveness and ease of use. The client wanted the platform fully redesigned and redeveloped.",
    },
    requirements: {
      nl: [
        "Het platform opnieuw ontwerpen en ontwikkelen, met nieuwe functies",
        "Een beheersysteem met dashboard voor overzicht en eenvoudig beheer",
        "Een geoptimaliseerde backend",
      ],
      en: [
        "Redesign and redevelop the platform, with new features",
        "An admin system with a dashboard for tracking and easy management",
        "An optimised backend",
      ],
    },
    solution: {
      nl: [
        "Een SaaS-webapplicatie voor autoverzekeringen, gericht op autodealers",
        "Automatische berekening van premiebedragen",
        "Een dashboard dat door meerdere beheerders kan worden ingericht",
        "Een web-API-koppeling met SAMS, het voertuigregistratiesysteem",
        "Koppelingen met externe diensten voor massamailings en het opvragen van voertuiggegevens",
        "Analytics voor het beheer van platform en klanten, plus een mobiele app",
      ],
      en: [
        "A SaaS web application for car insurance, aimed at vehicle dealers",
        "Automatic calculation of premium amounts",
        "A dashboard that multiple admins can configure",
        "A web API integration with SAMS, the vehicle registration system",
        "Third-party integrations for mass mailing and tracking vehicle information",
        "Analytics for managing the platform and customers, plus a mobile app",
      ],
    },
    outcomes: {
      nl: [
        "Eenvoudiger beheer van verzekeringen en klanten",
        "Extra inkomsten voor de makelaar",
        "Rapportages en analytics die zorgen voor betere klantbetrokkenheid",
        "Een nieuwe, robuuste oplossingsarchitectuur",
      ],
      en: [
        "Easier management of insurance policies and customers",
        "An additional revenue stream for the broker",
        "Reporting and analytics that enable better engagement",
        "A new, robust solution architecture",
      ],
    },
    role: {
      nl: "Helios was de denkpartner van de klant en leverde een nieuwe, robuuste oplossingsarchitectuur.",
      en: "Helios acted as the client’s thinking partner and delivered a new, robust solution architecture.",
    },
    faq: {
      nl: [
        {
          q: "Met welke systemen is het verzekeringsplatform gekoppeld?",
          a: "Het autoverzekeringsplatform dat Helios Benelux herbouwde, is via een web-API gekoppeld aan SAMS, een voertuigregistratiesysteem. Daarnaast zijn er koppelingen met externe diensten voor massamailings en voor het opvragen van voertuiggegevens. Door deze integraties hoeven dealers en callcenteragenten minder gegevens handmatig in te voeren en kan de premie automatisch worden berekend.",
        },
        {
          q: "Voor wie is het platform bedoeld?",
          a: "Het platform van Helios Benelux is gebouwd voor een verzekeringsmakelaar die autoverzekeringen verkoopt via 150 autodealers en marketingcallcenters met ruim 200 agenten. Dealers en agenten sluiten er verzekeringen af met automatische premieberekening. Beheerders werken met een dashboard dat meerdere admins zelf kunnen inrichten, en analytics geven inzicht in platform en klanten. Er is ook een mobiele app.",
        },
        {
          q: "Welke technologie is gebruikt?",
          a: "Helios Benelux herbouwde het autoverzekeringsplatform met .NET en C# voor de applicatielogica, JavaScript voor de gebruikersinterface en MySQL als database. Het platform is opgezet als SaaS-webapplicatie, zodat dealers en callcenters het via de browser gebruiken. Helios trad op als denkpartner van de klant en leverde een nieuwe, robuuste oplossingsarchitectuur.",
        },
      ],
      en: [
        {
          q: "Which systems is the insurance platform integrated with?",
          a: "The car insurance platform Helios Benelux rebuilt is connected through a web API to SAMS, a vehicle registration system. It also integrates with third-party services for mass mailing and for tracking vehicle information. These integrations mean dealers and call centre agents enter less data by hand, and premiums can be calculated automatically.",
        },
        {
          q: "Who is the platform for?",
          a: "The platform Helios Benelux built serves an insurance broker that sells car insurance through 150 car dealers and marketing call centres with more than 200 agents. Dealers and agents book policies with automatic premium calculation. Administrators work with a dashboard that multiple admins can configure, and analytics give insight into the platform and customers. There is also a mobile app.",
        },
        {
          q: "Which technology was used?",
          a: "Helios Benelux rebuilt the car insurance platform with .NET and C# for the application logic, JavaScript for the user interface and MySQL as the database. The platform is set up as a SaaS web application, so dealers and call centres use it in the browser. Helios acted as the client’s thinking partner and delivered a new, robust solution architecture.",
        },
      ],
    },
  },
  {
    slug: "cloud-based-erp-solution-for-child-care-centers",
    published: true,
    industry: { nl: "Kinderopvang", en: "Childcare" },
    service: { nl: "SaaS-productontwikkeling", en: "SaaS product engineering" },
    tech: [".NET", "Ext JS", "Android", "iOS"],
    metric: { value: "350+", label: { nl: "schermen ontworpen", en: "screens designed" } },
    title: {
      nl: "Cloud-ERP voor kinderopvang met apps voor directie, medewerkers en ouders",
      en: "Cloud ERP for childcare centres with apps for directors, teachers and parents",
    },
    summary: {
      nl: "Een Amerikaanse kinderopvangorganisatie met ruim 20 jaar ervaring automatiseerde haar beheer met een modulair cloud-ERP, ook geschikt voor andere centra.",
      en: "A US childcare provider with more than 20 years of experience automated its management with a modular cloud ERP that other centres can use too.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Amerikaanse kinderopvangorganisatie met ruim twintig jaar ervaring een cloudgebaseerd ERP-systeem, uitgewerkt vanuit een eisendocument van 350 pagina’s en geschikt voor andere kinderdagverblijven. Directie, pedagogisch medewerkers en ouders werken via een webportaal en mobiele apps met aanwezigheid, inspecties, een noodmodule en rapportages. Het resultaat: geautomatiseerd beheer en transparantie voor medewerkers en ouders.",
      en: "Helios Benelux built a cloud-based ERP system for a US childcare provider with more than twenty years of experience, based on a 350-page requirements document and suitable for other day care centres. Directors, teachers and parents use a web portal and mobile apps for attendance, inspections, an emergency module and reports. The result: automated management and transparency for teachers and parents.",
    },
    client: {
      nl: "Aanbieder van kinderdagopvang in de Verenigde Staten, met ruim 20 jaar ervaring",
      en: "Day care provider in the United States, with more than 20 years of experience",
    },
    challenge: {
      nl: "De klant wilde software die het beheer van een kinderdagverblijf eenvoudig maakt, en die ook door andere kinderdagverblijven goed te gebruiken is. Het eisendocument telde 350 pagina’s. De applicatie moest modulair worden opgebouwd in Ext JS, een complex en niet open-source framework, en binnen de afgesproken termijn moesten meer dan 350 schermen worden ontworpen.",
      en: "The client wanted software that makes day care management simple and that other day care centres could use well too. The requirements document ran to 350 pages. The application had to be built modularly in Ext JS, a complex framework that is not open source, and more than 350 screens had to be designed within the agreed timeline.",
    },
    requirements: {
      nl: [
        "Een cloudgebaseerd ERP-systeem op actuele technologie",
        "Een intuïtief ontwerp voor eenvoudig beheer",
        "Transparantie in het systeem voor de veiligheid van kinderen",
        "Een dynamische kalender voor monitoring",
        "Betere communicatie tussen alle betrokkenen",
        "Webportaal en mobiele apps voor directie, pedagogisch medewerkers en ouders",
      ],
      en: [
        "A cloud-based ERP system built on current technology",
        "An intuitive UI design for easy management",
        "Transparency in the system for children’s safety",
        "A dynamic calendar for monitoring",
        "Better communication between all stakeholders",
        "Web portal and mobile apps for the managing director, teachers and parents",
      ],
    },
    solution: {
      nl: [
        "Aanpasbare, onderling verbonden modules als ERP-pakket",
        "Een aanpasbaar aanwezigheidsoverzicht",
        "Een efficiënte voorziening voor inspecties",
        "Een noodmodule (emergency bin)",
        "Een beheerportaal en mobiele apps voor Android en iOS voor elke doelgroep",
        "Aanpasbare rapportages",
      ],
      en: [
        "Customisable, interconnected modules as an ERP package",
        "A customised attendance view",
        "An efficient inspection facility",
        "An emergency bin module",
        "An admin portal and mobile apps for Android and iOS for each stakeholder",
        "Customisable reports",
      ],
    },
    outcomes: {
      nl: [
        "Geautomatiseerd beheer van het kinderdagverblijf",
        "Transparantie in de dagelijkse gang van zaken voor medewerkers en ouders",
        "Een eenvoudige, intuïtieve frontend",
        "Rapportages in realtime",
      ],
      en: [
        "Automated day care management",
        "Operational transparency for teachers and parents",
        "An easy, intuitive frontend",
        "Real-time reports",
      ],
    },
    faq: {
      nl: [
        {
          q: "Wat is een ERP-systeem voor kinderopvang?",
          a: "Een ERP-systeem (Enterprise Resource Planning) brengt de bedrijfsprocessen van een organisatie samen in één softwarepakket. Voor kinderopvang gaat het om zaken als aanwezigheid, planning, inspecties, communicatie en rapportages. Helios Benelux bouwde zo’n cloud-ERP voor een Amerikaanse kinderopvangorganisatie, met aanpasbare, onderling verbonden modules, zodat ook andere kinderdagverblijven het systeem kunnen gebruiken.",
        },
        {
          q: "Hoe zorgt het systeem voor transparantie en veiligheid van kinderen?",
          a: "Transparantie voor de veiligheid van kinderen was een kerneis van het kinderopvang-ERP dat Helios Benelux bouwde. Directie, pedagogisch medewerkers en ouders hebben elk een eigen portaal of mobiele app. Een aanpasbaar aanwezigheidsoverzicht, een dynamische kalender, een inspectievoorziening en een noodmodule geven inzicht in wat er gebeurt, en rapportages zijn in realtime beschikbaar.",
        },
        {
          q: "Welke technologie is gebruikt en hoe is de omvang beheersbaar gehouden?",
          a: "Helios Benelux bouwde het kinderopvang-ERP met .NET en Ext JS, met mobiele apps voor Android en iOS. Ext JS is een uitgebreid, niet open-source JavaScript-framework voor complexe zakelijke applicaties. Met een eisendocument van 350 pagina’s en meer dan 350 schermen koos Helios voor een modulaire opbouw, zodat het systeem in losse, onderling verbonden onderdelen kon worden ontwikkeld en aangepast.",
        },
      ],
      en: [
        {
          q: "What is an ERP system for childcare?",
          a: "An ERP (Enterprise Resource Planning) system brings an organisation’s business processes together in one software package. For childcare, that covers attendance, scheduling, inspections, communication and reports. Helios Benelux built a cloud ERP of this kind for a US childcare provider, with customisable, interconnected modules so other day care centres can use the system as well.",
        },
        {
          q: "How does the system support transparency and children’s safety?",
          a: "Transparency for children’s safety was a core requirement of the childcare ERP Helios Benelux built. Directors, teachers and parents each have their own portal or mobile app. A customised attendance view, a dynamic calendar, an inspection facility and an emergency module show what is happening, and reports are available in real time.",
        },
        {
          q: "Which technology was used, and how was the scale kept manageable?",
          a: "Helios Benelux built the childcare ERP with .NET and Ext JS, with mobile apps for Android and iOS. Ext JS is an extensive JavaScript framework for complex business applications that is not open source. With a 350-page requirements document and more than 350 screens, Helios chose a modular structure, so the system could be developed and adapted in separate, interconnected parts.",
        },
      ],
    },
  },
];
