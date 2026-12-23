import type { CaseStudyBase } from "../case-types";

export const batchE: CaseStudyBase[] = [
  {
    slug: "e-commerce-platform-customization",
    published: true,
    industry: { nl: "Retail & e-commerce", en: "Retail & e-commerce" },
    service: { nl: "E-commerce", en: "E-commerce" },
    tech: [".NET", "Demandware", "JavaScript", "HTML5", "CSS3"],
    title: {
      nl: "3D-productconfigurator en nieuw e-commerceplatform voor een Amerikaanse drinkwarefabrikant",
      en: "3D product customiser and rebuilt e-commerce platform for a US drinkware manufacturer",
    },
    summary: {
      nl: "Een Amerikaanse drinkwarefabrikant liet zijn e-commerceplatform opnieuw bouwen, met een 3D-configurator waarmee klanten zelf bekers ontwerpen.",
      en: "A US drinkware manufacturer had its e-commerce platform rebuilt, with a 3D customiser that lets buyers design their own tumblers.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Amerikaanse drinkwarefabrikant met 70 jaar historie het e-commerceplatform opnieuw op. De oude Flash-configurator werd vervangen door een HTML5/CSS3-versie met 3D-weergave en 360°-rotatie die op elk apparaat werkt. Met een cloudbackend, betere catalogus- en voorraadfuncties en marketingautomatisering kreeg de klant een betere klantervaring en via iOS en Android meer klanten.",
      en: "Helios Benelux rebuilt the e-commerce platform of a US drinkware manufacturer with a 70-year history. The old Flash customiser was replaced by an HTML5/CSS3 version with 3D modelling and 360° rotation that works on any device. With a cloud back end, better catalogue and inventory features and marketing automation, the client gained a better customer experience and, through iOS and Android, more customers.",
    },
    client: {
      nl: "Amerikaanse fabrikant van drinkware, met verkoop via B2B-webkanalen en winkels",
      en: "US drinkware manufacturer selling through B2B online channels and retail stores",
    },
    challenge: {
      nl: "De fabrikant verkoopt zijn drinkware via B2B-distributiekanalen online en via fysieke winkels. De bestaande productconfigurator draaide op Flash en het platform moest opnieuw worden ontworpen en gebouwd, met uitgebreide mogelijkheden om producten te personaliseren. De subsystemen moesten efficiënt met elkaar communiceren, de ontwerpmodules moesten op alle apparaten werken en een pagina mocht niet langer dan 2 seconden laden.",
      en: "The manufacturer sells its drinkware through online B2B distribution channels and physical retail stores. Its product customiser ran on Flash, and the platform had to be redesigned and redeveloped with richer options for personalising products. The subsystems had to communicate efficiently, the design modules had to work on every device and no page could take longer than 2 seconds to load.",
    },
    requirements: {
      nl: [
        "Een platform waarop klanten eenvoudig het ontwerp van bekers aanpassen",
        "De configurator opnieuw bouwen: van Flash naar HTML5 en CSS3",
        "3D-modellering met een 360°-rotatieweergave",
        "Uitbreiding van het catalogus- en voorraadbeheer in de webshop",
        "Maatwerk-analytics voor e-commerce en paklijsten",
        "Laadtijd van maximaal 2 seconden per pagina",
      ],
      en: [
        "A platform where customers can easily customise tumbler designs",
        "Rebuild the customiser: from Flash to HTML5 and CSS3",
        "3D modelling with a 360° rotation view",
        "Enhanced catalogue and inventory management in the web shop",
        "Custom e-commerce analytics and packing lists",
        "A page load time of no more than 2 seconds",
      ],
    },
    solution: {
      nl: [
        "Nieuwe productconfigurator in HTML5 en CSS3 met dynamische 3D-weergave en 360°-rotatie",
        "Front-end-architectuur die op desktop, tablet en mobiel werkt, ook op iOS en Android",
        "Backend in de cloud voor beter databeheer en betere prestaties",
        "Modulaire opbouw, zodat de subsystemen goed op elkaar aansluiten",
        "Uitgebreid catalogus- en voorraadbeheer met eigen analytics en paklijsten",
        "Koppeling met marketingautomatisering",
      ],
      en: [
        "A new HTML5 and CSS3 product customiser with dynamic 3D rendering and 360° rotation",
        "A front-end architecture that works on desktop, tablet and mobile, including iOS and Android",
        "A cloud back end for better data handling and performance",
        "A modular build so the subsystems fit together cleanly",
        "Extended catalogue and inventory management with custom analytics and packing lists",
        "Integration with marketing automation",
      ],
    },
    outcomes: {
      nl: [
        "Een betere klantervaring dankzij de nieuwe configurator",
        "Meer klanten via de mobiele versie voor iOS en Android",
        "Een complexe architectuur die als één geheel werkt",
        "Een robuuste backend in de cloud, gekoppeld aan marketingautomatisering",
      ],
      en: [
        "A better customer experience thanks to the new customiser",
        "More customers through the mobile version for iOS and Android",
        "A complex architecture that works as one whole",
        "A robust cloud back end, connected to marketing automation",
      ],
    },
    faq: {
      nl: [
        {
          q: "Waarom vervang je een Flash-productconfigurator door HTML5?",
          a: "Flash wordt niet meer ondersteund door browsers en werkt niet op smartphones. Helios Benelux bouwde de productconfigurator van deze Amerikaanse drinkwarefabrikant daarom opnieuw in HTML5 en CSS3. Daardoor werkt het ontwerpen van een beker nu op desktop, tablet en mobiel, ook op iOS en Android. Volgens de klant leverde die mobiele versie een betere klantervaring en meer klanten op.",
        },
        {
          q: "Wat kan een 3D-productconfigurator in een webshop?",
          a: "Met de 3D-configurator die Helios Benelux voor deze drinkwarefabrikant bouwde, passen klanten zelf het ontwerp van een beker aan en bekijken ze het resultaat direct in 3D, met een 360°-rotatieweergave. Zo zie je vóór de bestelling precies hoe het gepersonaliseerde product eruitziet. De configurator is gekoppeld aan het catalogus- en voorraadbeheer van het e-commerceplatform.",
        },
        {
          q: "Welke technologie gebruikte Helios Benelux voor dit e-commerceplatform?",
          a: "Het platform van de drinkwarefabrikant draait op Demandware (nu Salesforce Commerce Cloud), aangevuld met .NET en JavaScript. Helios Benelux bouwde de configurator in HTML5 en CSS3, zette de backend in de cloud en ontwikkelde de onderdelen modulair, zodat ze goed op elkaar aansluiten. Daarnaast kwamen er eigen e-commerce-analytics, paklijsten en een koppeling met marketingautomatisering.",
        },
      ],
      en: [
        {
          q: "Why replace a Flash product customiser with HTML5?",
          a: "Flash is no longer supported by browsers and never worked on smartphones. Helios Benelux therefore rebuilt this US drinkware manufacturer’s product customiser in HTML5 and CSS3. Designing a tumbler now works on desktop, tablet and mobile, including iOS and Android. According to the client, the mobile-compatible version delivered a better customer experience and brought in more customers.",
        },
        {
          q: "What can a 3D product customiser do in a web shop?",
          a: "With the 3D customiser Helios Benelux built for this drinkware manufacturer, customers adjust the design of a tumbler themselves and see the result straight away in 3D, with a 360° rotation view. That way buyers know exactly what the personalised product will look like before they order. The customiser is connected to the platform’s catalogue and inventory management.",
        },
        {
          q: "Which technology did Helios Benelux use for this e-commerce platform?",
          a: "The drinkware manufacturer’s platform runs on Demandware (now Salesforce Commerce Cloud), together with .NET and JavaScript. Helios Benelux built the customiser in HTML5 and CSS3, moved the back end to the cloud and developed the components as modules so they fit together cleanly. It also added custom e-commerce analytics, packing lists and an integration with marketing automation.",
        },
      ],
    },
  },
  {
    slug: "ethereum-based-solution-for-luxury-watches",
    published: true,
    industry: { nl: "Luxegoederen", en: "Luxury goods" },
    service: { nl: "Blockchain", en: "Blockchain" },
    tech: ["Ethereum", "Truffle Suite", "jQuery"],
    title: {
      nl: "Blockchain-register en marktplaats op Ethereum voor een Europese luxehorlogemaker",
      en: "Ethereum blockchain registry and marketplace for a European luxury watchmaker",
    },
    summary: {
      nl: "Een Europese horlogemaker kreeg een Ethereum-register waarin luxe horloges worden geregistreerd, geverifieerd en veilig verhandeld.",
      en: "A European watchmaker got an Ethereum registry in which luxury watches are registered, verified and traded securely.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Europese fabrikant van luxe horloges een gedecentraliseerde database op Ethereum, met een veilige marktplaats. Elk horloge krijgt een digitaal certificaat dat niet te vervalsen is. Eigenaren, fabrikanten en dealers registreren, verifiëren en volgen horloges gedurende hun hele levensduur. Zo zijn herkomst en echtheid aantoonbaar en gaan gegevens niet verloren of veranderd.",
      en: "Helios Benelux built a decentralised database on Ethereum, with a secure marketplace, for a European luxury watch manufacturer. Every watch receives a digital certificate that cannot be falsified. Owners, manufacturers and dealers register, verify and monitor watches throughout their entire lifecycle. Provenance and authenticity can be proven, and data can no longer be lost or altered.",
    },
    client: { nl: "Europese fabrikant van luxe horloges", en: "European luxury watch manufacturer" },
    challenge: {
      nl: "In de markt voor luxe horloges zijn gegevens over een uurwerk kwetsbaar: ze raken kwijt of worden aangepast, en echtheid is lastig aan te tonen. De fabrikant wilde een wereldwijd opslagplatform met de profielen van exclusieve horloges en gegevens over de hele levenscyclus van elk exemplaar, plus een veilige marktplaats voor de handel. Technisch lagen de uitdagingen in de versleuteling, complexe algoritmen en het genereren van een betrouwbaar digitaal certificaat.",
      en: "In the luxury watch market, data about a timepiece is vulnerable: it gets lost or altered, and authenticity is hard to prove. The manufacturer wanted a global storage platform holding the profiles of elite watches and data on the entire lifecycle of each piece, plus a secure marketplace for trading them. The technical challenges lay in encryption, running complex algorithms and generating a trustworthy digital certificate.",
    },
    requirements: {
      nl: [
        "Een gedecentraliseerde database voor luxe horloges",
        "Een digitaal certificaat dat de echtheid van een horloge bewijst",
        "Een veilige marktplaats waar gebruikers aanbiedingen en te koop staande horloges zien",
        "Een model voor meerdere partijen",
      ],
      en: [
        "A decentralised luxury watch database",
        "A digital certificate that proves a watch’s authenticity",
        "A secure marketplace where users can see offers and watches for sale",
        "A multi-stakeholder model",
      ],
    },
    solution: {
      nl: [
        "Ethereum-oplossing met een gedecentraliseerde database en een veilige marktplaats",
        "Ontwikkeling met het Truffle Suite-framework voor Ethereum-smart contracts",
        "Een op Ethereum gebaseerd certificaat per horloge dat niet te vervalsen is",
        "Toegang voor drie soorten partijen: eigenaren, fabrikanten en dealers",
        "Kernfuncties voor het registreren, verifiëren en volgen van horloges",
      ],
      en: [
        "An Ethereum solution with a decentralised database and a secure marketplace",
        "Development with the Truffle Suite framework for Ethereum smart contracts",
        "An Ethereum-based certificate for each watch that cannot be falsified",
        "Access for three types of stakeholder: owners, manufacturers and dealers",
        "Core functions for registering, verifying and monitoring watches",
      ],
    },
    outcomes: {
      nl: [
        "Eén plek om de hele levenscyclus van een horloge te volgen",
        "Aantoonbare herkomst en echtheid van elk horloge",
        "Geen verlies of ongemerkte wijziging van gegevens meer",
        "Een marktplaats die eenvoudig te gebruiken is",
      ],
      en: [
        "One place to monitor the complete lifecycle of a watch",
        "Provable provenance and authenticity for every watch",
        "No more data loss or undetected alteration",
        "A marketplace that is easy to use",
      ],
    },
    faq: {
      nl: [
        {
          q: "Hoe helpt blockchain om de echtheid van luxe horloges aan te tonen?",
          a: "Een blockchain zoals Ethereum slaat gegevens gedecentraliseerd op, zodat ze achteraf niet ongemerkt te wijzigen zijn. Helios Benelux gebruikte dat voor een Europese luxehorlogemaker: elk horloge krijgt een digitaal certificaat op Ethereum dat niet te vervalsen is. Eigenaren, dealers en de fabrikant kunnen zo de herkomst en echtheid van een horloge controleren, gedurende de hele levenscyclus.",
        },
        {
          q: "Welke technologie gebruikte Helios Benelux voor het horlogeregister?",
          a: "Het register voor luxe horloges is gebouwd op Ethereum, een blockchain waarop smart contracts draaien: programma’s die automatisch en controleerbaar regels uitvoeren. Helios Benelux ontwikkelde die met Truffle Suite, een veelgebruikt framework voor het bouwen en testen van Ethereum-smart contracts. Voor de webinterface van de marktplaats is jQuery gebruikt.",
        },
        {
          q: "Wie gebruiken het blockchainplatform voor luxe horloges?",
          a: "Het platform dat Helios Benelux bouwde, werkt met een model voor meerdere partijen: eigenaren van luxe horloges, fabrikanten en dealers. Zij registreren horloges, verifiëren de echtheid via het digitale certificaat en volgen een horloge door zijn hele levenscyclus. Op de bijbehorende marktplaats zien gebruikers aanbiedingen en horloges die te koop staan.",
        },
      ],
      en: [
        {
          q: "How does blockchain help prove the authenticity of luxury watches?",
          a: "A blockchain such as Ethereum stores data in a decentralised way, so it cannot be changed afterwards without anyone noticing. Helios Benelux used this for a European luxury watchmaker: every watch receives a digital certificate on Ethereum that cannot be falsified. Owners, dealers and the manufacturer can check a watch’s provenance and authenticity throughout its entire lifecycle.",
        },
        {
          q: "Which technology did Helios Benelux use for the watch registry?",
          a: "The luxury watch registry is built on Ethereum, a blockchain that runs smart contracts: programs that carry out rules automatically and verifiably. Helios Benelux developed them with Truffle Suite, a widely used framework for building and testing Ethereum smart contracts. jQuery was used for the marketplace’s web interface.",
        },
        {
          q: "Who uses the blockchain platform for luxury watches?",
          a: "The platform Helios Benelux built follows a multi-stakeholder model: luxury watch owners, manufacturers and dealers. They register watches, verify authenticity through the digital certificate and monitor a watch throughout its lifecycle. On the accompanying marketplace, users can see offers and watches that are for sale.",
        },
      ],
    },
  },
  {
    slug: "iot-based-lock-access-system",
    published: true,
    industry: { nl: "Beveiliging & toegang", en: "Security & access" },
    service: { nl: "IoT & mobiel", en: "IoT & mobile" },
    tech: ["iOS", "Objective-C", "REST API", "Bluetooth Low Energy (BLE)"],
    title: {
      nl: "Smartphone als sleutel: IoT-toegangssysteem met Bluetooth Low Energy voor woning en werk",
      en: "Smartphone as key: IoT access control with Bluetooth Low Energy for homes and workplaces",
    },
    summary: {
      nl: "Een innovator in toegangscontrole liet een iOS-app bouwen die de fysieke sleutel vervangt en werkt met al geïnstalleerde sloten.",
      en: "An access control innovator had an iOS app built that replaces the physical key and works with locks already installed.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een innovator in toegangscontrolesystemen voor woningen een IoT-oplossing waarmee je met je smartphone deuren van huis en werk opent. De iOS-app communiceert via een Bluetooth Low Energy-chip met het slot en werkt na een paar aanpassingen met het bestaande systeem. Het resultaat: geen fysieke sleutels meer, veilige toegang op afstand en een schaalbaar systeem.",
      en: "Helios Benelux built an IoT solution for an innovator in home access control systems that lets people open home and workplace doors with their smartphone. The iOS app talks to the lock through a Bluetooth Low Energy chip and works with the existing system after a few alterations. The result: no more physical keys, secure remote access and a scalable system.",
    },
    client: { nl: "Innovator in toegangscontrolesystemen voor woningen", en: "Innovator in access control systems for homes" },
    challenge: {
      nl: "In 2014 kwam de klant met een concept: een betrouwbare manier om met een mobiele telefoon toegang te krijgen tot woning en werkplek, zonder fysieke sleutel. De oplossing moest werken met het systeem dat al bij gebruikers geïnstalleerd was, en tegelijk klaar zijn voor toekomstige innovaties en sloten van de volgende generatie. Daarnaast moest ze zuinig met energie omgaan, goed beveiligd zijn en eenvoudig te gebruiken.",
      en: "In 2014 the client came to Helios with a concept: a reliable way to access homes and workplaces with a mobile phone, without a physical key. The solution had to work with the system already installed at users’ premises, while being ready for future innovations and next-generation locking devices. It also had to use little energy, be well secured and be easy to use.",
    },
    requirements: {
      nl: [
        "Een IoT-gebaseerd slot- en toegangscontrolesysteem",
        "Compatibel met sloten van de volgende generatie",
        "Onderzoek en analyse van technologie en hardware",
        "Haalbaar met een laag energieverbruik",
        "Schaalbare software die zich aanpast aan verschillende systemen",
        "Goed beveiligd en eenvoudig te gebruiken",
      ],
      en: [
        "An IoT-based lock and access control system",
        "Compatibility with next-generation devices",
        "Research and analysis of technology and hardware",
        "Viable with low energy consumption",
        "Scalable software that adapts to different systems",
        "Highly secure and easy to use",
      ],
    },
    solution: {
      nl: [
        "Beveiligd toegangssysteem in een iOS-app, geïntegreerd met de hardware van het slot",
        "Integratie van een Bluetooth Low Energy-chip (BLE) voor zuinige communicatie",
        "Beheer van toegangsrechten: bepalen wie welke sleutel mag gebruiken",
        "Sleutels een naam geven, toegang aanpassen en actieve en passieve sleutels een kleur geven",
        "Gegevens exporteren naar PDF of CSV",
        "Vereenvoudigde bediening, zodat iedereen de app direct kan gebruiken",
      ],
      en: [
        "A secure access system in an iOS app, integrated with the lock hardware",
        "Integration of a Bluetooth Low Energy (BLE) chip for low-power communication",
        "Permission management: deciding who may use which key",
        "Naming keys, editing access and colour-coding active and passive keys",
        "Exporting data to PDF or CSV",
        "Simplified controls so anyone can use the app straight away",
      ],
    },
    outcomes: {
      nl: [
        "Het traditionele sleutel-en-slotsysteem is overbodig",
        "Beter beveiligde woon- en werkomgevingen",
        "Toegang op afstand regelen",
        "Een schaalbaar systeem dat klaar is voor nieuwe sloten",
        "De klant groeide uit tot een belangrijke speler in domotica en beveiliging",
      ],
      en: [
        "The traditional key-and-lock system is no longer needed",
        "Better secured home and work environments",
        "Access can be managed remotely",
        "A scalable system ready for new locking devices",
        "The client grew into a major player in home automation and security",
      ],
    },
    role: {
      nl: "Helios Benelux begon in 2014 met onderzoek naar het concept, de technologie en de hardware, en bouwde daarna een oplossing die met een paar aanpassingen op het geïnstalleerde systeem werkt.",
      en: "Helios Benelux started in 2014 with research into the concept, technology and hardware, then built a solution that works with the installed system after a few alterations.",
    },
    faq: {
      nl: [
        {
          q: "Hoe werkt een smartphone als digitale sleutel?",
          a: "In het toegangssysteem dat Helios Benelux bouwde, communiceert een iOS-app via Bluetooth Low Energy (BLE) met een chip in het slot. BLE is een draadloze techniek met een laag stroomverbruik, geschikt voor apparaten die lang op een batterij moeten werken. De gebruiker opent zo met zijn telefoon de deur van woning of werkplek, zonder fysieke sleutel, en kan toegang ook op afstand regelen.",
        },
        {
          q: "Werkt een IoT-toegangssysteem met sloten die al geïnstalleerd zijn?",
          a: "Ja, in dit project wel. Helios Benelux deed eerst onderzoek naar de technologie en hardware van de klant, een innovator in toegangscontrole voor woningen. De oplossing werkt daardoor met het systeem dat al geïnstalleerd was, met slechts een paar aanpassingen. Tegelijk is de software schaalbaar opgezet, zodat ze ook geschikt is voor sloten van de volgende generatie.",
        },
        {
          q: "Hoe regel je wie toegang heeft in een digitaal slotsysteem?",
          a: "De app die Helios Benelux bouwde, heeft beheer van toegangsrechten: je bepaalt per persoon welke sleutels hij of zij mag gebruiken. Sleutels krijgen een naam, toegang is aan te passen en actieve en passieve sleutels zijn met kleuren te onderscheiden. Overzichten zijn te exporteren naar PDF of CSV. De bediening is bewust eenvoudig gehouden, zonder in te leveren op beveiliging.",
        },
      ],
      en: [
        {
          q: "How does a smartphone work as a digital key?",
          a: "In the access system Helios Benelux built, an iOS app communicates with a chip in the lock over Bluetooth Low Energy (BLE). BLE is a wireless technology with low power consumption, suited to devices that must run on a battery for a long time. Users open the door of their home or workplace with their phone, without a physical key, and can also manage access remotely.",
        },
        {
          q: "Does an IoT access system work with locks that are already installed?",
          a: "In this project, yes. Helios Benelux first researched the technology and hardware of the client, an innovator in home access control. As a result, the solution works with the system that was already installed, with only a few alterations. At the same time the software was designed to scale, so it also suits next-generation locking devices.",
        },
        {
          q: "How do you control who has access in a digital lock system?",
          a: "The app Helios Benelux built includes permission management: you decide per person which keys they may use. Keys can be named, access can be edited and active and passive keys are distinguished by colour. Overviews can be exported to PDF or CSV. The controls were deliberately kept simple, without compromising on security.",
        },
      ],
    },
  },
  {
    slug: "mobile-application-for-taxi-booking",
    published: true,
    industry: { nl: "Mobiliteit & logistiek", en: "Mobility & logistics" },
    service: { nl: "Mobiele apps", en: "Mobile apps" },
    tech: ["iOS", "Android", "Swift", "JSON", "GPS"],
    title: {
      nl: "White-label taxi-app voor iOS en Android voor een internationale telematicaleverancier",
      en: "White-label taxi booking app for iOS and Android for a global telematics provider",
    },
    summary: {
      nl: "Een internationale telematicaleverancier kreeg een white-label taxi-app die passagiers en chauffeurs in realtime met elkaar verbindt.",
      en: "A global telematics provider got a white-label taxi app that connects passengers and drivers in real time.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een internationale leverancier van fleetmanagement- en telematicadiensten, actief in 24 landen, een white-label taxi-app voor iOS en Android. Passagiers boeken via GPS de dichtstbijzijnde taxi, zien de beste route en de berekende ritprijs en betalen contant, met kaart of wallet. Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties.",
      en: "Helios Benelux built a white-label taxi booking app for iOS and Android for a global fleet management and telematics provider operating in 24 countries. Passengers use GPS to book the nearest taxi, see the best route and the calculated fare, and pay by cash, card or wallet. Drivers find customers, generate bills and receive route suggestions.",
    },
    client: {
      nl: "Internationale leverancier van hardware en software voor fleetmanagement en telematica, actief in 24 landen",
      en: "Global hardware and software provider for fleet management and telematics, operating in 24 countries",
    },
    challenge: {
      nl: "De klant levert al 14 jaar hardware en software voor ELD (elektronische rijtijdregistratie), fleetmanagement, het terugvinden van gestolen voertuigen en verzekeringstelematica. Het bedrijf is gevestigd in Afrika, Europa en Zuidoost-Azië. Het wilde een mobiele app die taxichauffeurs en passagiers met elkaar verbindt, als white-label product dat in realtime werkt.",
      en: "For 14 years the client has supplied hardware and software for ELD (electronic logging devices), fleet management, stolen vehicle recovery and insurance telematics. The company is established in Africa, Europe and South-East Asia. It wanted a mobile app that connects taxi drivers with passengers, as a white-label product that works in real time.",
    },
    requirements: {
      nl: [
        "Een white-label mobiele app om in realtime een taxi te boeken",
        "Een gebruiksvriendelijke interface die chauffeurs en passagiers verbindt",
        "Ondersteuning voor de beste route",
        "Automatische berekening van de ritprijs",
        "Boeken van de dichtstbijzijnde beschikbare taxi",
      ],
      en: [
        "A white-label mobile app for booking taxis in real time",
        "A user-friendly interface that connects drivers and riders",
        "Support for the best route option",
        "Automatic fare calculation",
        "Booking of the nearest available taxi",
      ],
    },
    solution: {
      nl: [
        "Gegevensuitwisseling in JSON, zodat de app op meerdere besturingssystemen werkt",
        "Ophaallocatie en bestemming invoeren, met GPS om de dichtstbijzijnde chauffeurs te vinden",
        "Taxikeuze op basis van wensen: grootte, type of voorzieningen",
        "Boeken met meerdere routes en een ritprijs die daarop wordt berekend",
        "Betalen contant, met kaart of via een wallet, plus beoordeling en feedback na de rit",
        "Chauffeursfuncties om klanten te vinden, facturen te maken en routesuggesties te krijgen",
      ],
      en: [
        "Data exchange in JSON so the app works across operating systems",
        "Entering pick-up location and destination, with GPS to find the nearest drivers",
        "Choosing a taxi by requirement: size, type or amenities",
        "Booking with multiple routes and a fare calculated accordingly",
        "Payment by cash, card or wallet, plus rating and feedback after the ride",
        "Driver features to find customers, generate bills and get route suggestions",
      ],
    },
    outcomes: {
      nl: [
        "Passagiers boeken altijd en overal een taxi",
        "Snel een chauffeur vinden en de route volgen, ook op onbekende bestemmingen",
        "Eenvoudig betalen met verschillende betaalmethoden",
        "Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties",
      ],
      en: [
        "Passengers can book a taxi anytime and anywhere",
        "Drivers are found quickly and routes can be tracked, even to unfamiliar destinations",
        "Easy payment with various payment options",
        "Drivers find customers, generate bills and get route suggestions",
      ],
    },
    faq: {
      nl: [
        {
          q: "Wat is een white-label taxi-app?",
          a: "Een white-label app is een kant-en-klaar product dat een bedrijf onder zijn eigen naam en huisstijl kan aanbieden. Helios Benelux bouwde zo’n taxi-app voor een internationale telematicaleverancier die actief is in 24 landen. De app verbindt passagiers en chauffeurs in realtime en draait op iOS en Android, zodat de leverancier hem in verschillende markten kan inzetten.",
        },
        {
          q: "Welke functies heeft de taxi-app voor passagiers en chauffeurs?",
          a: "In de taxi-app van Helios Benelux voeren passagiers hun ophaallocatie en bestemming in, kiezen ze een taxi op grootte, type of voorzieningen en zien ze de beste route en de automatisch berekende prijs. Ze betalen contant, met kaart of wallet en geven na de rit een beoordeling. Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties.",
        },
        {
          q: "Hoe vindt de taxi-app de dichtstbijzijnde chauffeur?",
          a: "De app die Helios Benelux bouwde, gebruikt GPS om de positie van passagier en beschikbare chauffeurs te bepalen en boekt de dichtstbijzijnde beschikbare taxi. Gegevens worden uitgewisseld in JSON, een licht en breed ondersteund dataformaat, zodat de iOS-versie (gebouwd in Swift) en de Android-versie met dezelfde gegevens werken.",
        },
      ],
      en: [
        {
          q: "What is a white-label taxi app?",
          a: "A white-label app is a ready-made product that a company can offer under its own name and branding. Helios Benelux built such a taxi app for a global telematics provider operating in 24 countries. The app connects passengers and drivers in real time and runs on iOS and Android, so the provider can deploy it in different markets.",
        },
        {
          q: "Which features does the taxi app offer passengers and drivers?",
          a: "In the taxi app built by Helios Benelux, passengers enter their pick-up location and destination, choose a taxi by size, type or amenities and see the best route and the automatically calculated fare. They pay by cash, card or wallet and rate the ride afterwards. Drivers find customers, generate bills and receive route suggestions.",
        },
        {
          q: "How does the taxi app find the nearest driver?",
          a: "The app Helios Benelux built uses GPS to determine the position of the passenger and the available drivers, and books the nearest available taxi. Data is exchanged in JSON, a lightweight and widely supported data format, so the iOS version (built in Swift) and the Android version work with the same data.",
        },
      ],
    },
  },
  {
    slug: "mobile-prepaid-card-processing-system",
    published: true,
    industry: { nl: "Fintech", en: "Fintech" },
    service: { nl: "Mobiele apps", en: "Mobile apps" },
    tech: ["PHP", "Symfony", "MongoDB"],
    title: {
      nl: "Mobiele prepaidkaart-app met verrijkte transactiegegevens voor een Europese fintech",
      en: "Mobile prepaid card app with enriched transaction data for a European fintech",
    },
    summary: {
      nl: "Een Europese fintech liet een platform voor prepaidkaarten bouwen dat elke transactie verrijkt met gegevens over de winkelier.",
      en: "A European fintech had a prepaid card platform built that enriches every transaction with information about the merchant.",
    },
    tldr: {
      nl: "Helios Benelux bouwde vanaf 2012 voor een Europese fintechspecialist een platform voor mobiele prepaidkaarten. Kaart- en mobiele transacties worden verrijkt met gegevens zoals adres, openingstijden en contactgegevens van de winkelier, locatie en bonnetjes. Het platform omvat kernbankfuncties, ingebouwde KYC, callcenterbeheer en een loyaliteitsprogramma, en werkt in realtime via een onafhankelijke API.",
      en: "From 2012, Helios Benelux built a mobile prepaid card platform for a European fintech specialist. Card and mobile transactions are enriched with data such as the merchant’s address, opening hours and contact details, location and receipts. The platform includes core banking functions, built-in KYC, call centre management and a loyalty programme, and works in real time through an independent API.",
    },
    client: { nl: "Europese aanbieder van fintechoplossingen", en: "European provider of fintech solutions" },
    challenge: {
      nl: "In 2012 zocht deze ervaren Europese fintechaanbieder een platform voor bankdiensten waarbij kaart- en mobiele transacties worden verrijkt met extra gegevens. De klant wilde transacties voor iedereen begrijpelijker maken via een mobiele app, ondersteund door een veilig systeem voor callcenter, interne communicatie, stamgegevens en klantidentificatie.",
      en: "In 2012 this experienced European fintech provider was looking for a banking platform in which card and mobile transactions are enriched with additional data. The client wanted to make transactions more intuitive for everyone through a mobile app, backed by a secure system for the call centre, internal communication, master data and customer identification.",
    },
    requirements: {
      nl: [
        "Een mobiele app voor het verwerken van prepaidkaarten",
        "Een geautomatiseerd systeem voor callcenterbeheer",
        "Een goed beveiligd systeem voor interne communicatie",
        "Masterdatamanagement en een informatieportaal voor eindgebruikers",
        "Kernbankfuncties",
        "Een ingebouwd KYC-mechanisme (klantidentificatie)",
      ],
      en: [
        "A mobile app for prepaid card processing",
        "An automated system for call centre management",
        "A highly secure system for internal communication",
        "Master data management and an enquiry portal for end users",
        "Core banking functions",
        "A built-in KYC (know your customer) mechanism",
      ],
    },
    solution: {
      nl: [
        "Proof of concept voor het verrijken van transacties met extra gegevens",
        "Per transactie: winkelwagengegevens, volledig adres, openingstijden, contactgegevens en website van de winkelier en de locatie",
        "Persoonlijke transacties met eigen omschrijvingen en hashtags",
        "ERP-oplossing voor bankprocessen, met geavanceerde winkelierprofielen",
        "Koppeling met een loyaliteitsprogramma en een module voor advertenties en affiliates",
        "Ingebouwde klantbeoordelingen van winkeliers",
      ],
      en: [
        "A proof of concept for enriching transactions with additional data",
        "Per transaction: shopping cart data, the merchant’s full address, opening hours, contact details and website, and the location",
        "Personalised transactions with individual descriptions and hashtags",
        "An ERP solution for banking processes, with advanced merchant profiling",
        "Integration with a loyalty programme and an advertising and affiliate module",
        "Built-in customer reviews of merchants",
      ],
    },
    outcomes: {
      nl: [
        "Gebruikers zien direct duidelijke informatie over de winkelier",
        "Verrijkte gegevens maken nieuwe verdienmodellen mogelijk",
        "Integratie en verwerking in realtime",
        "Een platform dat voor meerdere doelen inzetbaar is",
        "Een onafhankelijk, API-gedreven product als proof of concept",
      ],
      en: [
        "Users immediately see clear information about the merchant",
        "Enriched data enables new business models",
        "Real-time integration and processing",
        "A platform that serves multiple purposes",
        "An independent, API-driven product as a proof of concept",
      ],
    },
    role: {
      nl: "Helios Benelux werkte vanaf 2012 aan het platform en begon met een proof of concept voor het verrijken van transacties.",
      en: "Helios Benelux worked on the platform from 2012, starting with a proof of concept for transaction enrichment.",
    },
    faq: {
      nl: [
        {
          q: "Wat is transactieverrijking bij betaalkaarten?",
          a: "Transactieverrijking betekent dat een kale betaalregel wordt aangevuld met extra informatie. In het prepaidkaartplatform dat Helios Benelux voor een Europese fintech bouwde, ziet de gebruiker bij een betaling onder meer het volledige adres, de openingstijden, contactgegevens en website van de winkelier, de locatie, winkelwagengegevens en bonnetjes. Gebruikers kunnen transacties ook zelf een omschrijving of hashtag geven.",
        },
        {
          q: "Welke bankfuncties zitten er in het prepaidkaartplatform?",
          a: "Het platform dat Helios Benelux bouwde, combineert een mobiele app voor prepaidkaarten met kernbankfuncties, een ingebouwd KYC-mechanisme (Know Your Customer, de wettelijke klantidentificatie), masterdatamanagement en een informatieportaal voor eindgebruikers. Daarnaast is er een geautomatiseerd systeem voor callcenterbeheer, een beveiligd systeem voor interne communicatie en een ERP-oplossing voor bankprocessen.",
        },
        {
          q: "Met welke technologie is het fintechplatform gebouwd?",
          a: "Helios Benelux bouwde het prepaidkaartplatform in PHP met het Symfony-framework en MongoDB als database. MongoDB is een documentdatabase die goed overweg kan met wisselende, rijke gegevens, zoals verrijkte transacties. Het product is API-gedreven opgezet, zodat het onafhankelijk werkt en in realtime gekoppeld kan worden aan andere systemen, zoals loyaliteits- en affiliateprogramma’s.",
        },
      ],
      en: [
        {
          q: "What is transaction enrichment for payment cards?",
          a: "Transaction enrichment means adding extra information to a bare payment line. In the prepaid card platform Helios Benelux built for a European fintech, users see details such as the merchant’s full address, opening hours, contact details and website, the location, shopping cart data and receipts for each payment. Users can also add their own descriptions and hashtags to transactions.",
        },
        {
          q: "Which banking functions does the prepaid card platform include?",
          a: "The platform Helios Benelux built combines a mobile prepaid card app with core banking functions, a built-in KYC (know your customer) mechanism for customer identification, master data management and an enquiry portal for end users. It also includes an automated call centre management system, a secure system for internal communication and an ERP solution for banking processes.",
        },
        {
          q: "Which technology was the fintech platform built with?",
          a: "Helios Benelux built the prepaid card platform in PHP with the Symfony framework and MongoDB as its database. MongoDB is a document database that handles varied, rich data well, such as enriched transactions. The product is API-driven, so it works independently and can be connected in real time to other systems, such as loyalty and affiliate programmes.",
        },
      ],
    },
  },
];
