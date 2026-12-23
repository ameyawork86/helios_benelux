import type { CaseStudyBase } from "../case-types";

export const batchB: CaseStudyBase[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "iot-ai-based-software-for-cnc-machines",
    published: true,
    industry: { nl: "Industrie", en: "Industry" },
    service: { nl: "IoT & AI", en: "IoT & AI" },
    tech: [".NET", "WPF"],
    metric: { value: "40+", label: { nl: "typen machines aangestuurd", en: "machine types controlled" } },
    title: {
      nl: "IoT- en AI-software die meer dan 40 typen fabricage- en CNC-machines aanstuurt",
      en: "IoT and AI software that controls more than 40 types of fabrication and CNC machine",
    },
    summary: {
      nl: "Een Amerikaanse fabrikant van maatwerk-plaatwerk wilde minder materiaalverlies en meer output. Wij vernieuwden zijn software met IoT en voorspellende AI.",
      en: "A US custom fabrication company wanted less material scrap and more output. We rebuilt its machine software with IoT and AI-based predictive analytics.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Amerikaanse marktleider in maatwerk-fabricage de bestaande machinesoftware om tot een IoT- en AI-toepassing met voorspellende analyses. De software stuurt meer dan 40 typen fabricagemachines en CNC-machines aan, wordt centraal in de cloud beheerd en optimaliseert instellingen en materiaalgebruik. Resultaat: minder materiaalverlies, hogere precisie en een nieuwe inkomstenbron.",
      en: "Helios Benelux upgraded the existing machine software of a US industry leader in custom fabrication into an IoT and AI application with predictive analytics. It controls more than 40 types of fabrication machine and CNC machines, is managed centrally in the cloud and optimises settings and material use. The result: less scrap, higher precision and a new revenue stream.",
    },
    client: {
      nl: "Amerikaanse marktleider in maatwerkoplossingen voor plaatbewerking en fabricage",
      en: "US industry leader in custom fabrication solutions",
    },
    challenge: {
      nl: "De klant werkte met software die per machine draaide en met vaste wiskundige berekeningen rekende. Hij wilde zijn machines centraal en op afstand beheren, met een goed beveiligd IoT-systeem en voorspellende analyses op basis van AI. Daarvoor moesten de vaste berekeningen dynamisch worden, zonder dat de precisie van de output achteruitging, en moest de communicatie tussen software en machines synchroon verlopen.",
      en: "The client ran software that worked per machine and relied on fixed mathematical calculations. It wanted to manage its machines centrally and remotely, with a well-secured IoT system and AI-based predictive analytics. That meant turning the fixed calculations into dynamic ones without losing precision in the output, and keeping communication between software and machines synchronous.",
    },
    requirements: {
      nl: [
        "Migratie en upgrade van de bestaande software naar een IoT- en AI-oplossing",
        "Centraal beheer op afstand, in de cloud",
        "Een goed beveiligd IoT-systeem",
        "Voorspellende analyses op basis van AI",
        "Eenvoudiger productiebeheer en verbonden operationele inzichten",
        "Vergaand maatwerk voor uiteenlopende productie-eisen",
      ],
      en: [
        "Migration and upgrade of the existing software to an IoT and AI solution",
        "Central, remote management in the cloud",
        "A well-secured IoT system",
        "AI-based predictive analytics",
        "Easier production management and connected operational intelligence",
        "Extensive customisation for different production requirements",
      ],
    },
    solution: {
      nl: [
        "Responsieve touch-interface met slimme navigatie, geschikt voor gebruik aan de machine",
        "Synchronisatie van data en beheer van snijafval",
        "2D- en 3D-visualisatie van snij- en ponsbewerkingen",
        "Componentenbeheer en een algoritme voor het fabricageproces",
        "AI-optimalisatie van machine-instellingen en materiaalgebruik",
        "Rolgebaseerde toegang op meerdere niveaus en een alarmsysteem voor fouten, gereedschap en back-ups",
      ],
      en: [
        "Responsive touch interface with smart navigation, built for use at the machine",
        "Data synchronisation and waste control management",
        "2D and 3D visualisation of cutting and punching",
        "Component management and a fabrication process algorithm",
        "AI optimisation of machine settings and material use",
        "Multi-level role-based access and an alarm system for errors, tools and backups",
      ],
    },
    outcomes: {
      nl: [
        "Minder materiaalverlies en meer productie",
        "Hogere precisie en nauwkeurigheid",
        "Tijd- en arbeidsbesparing",
        "Efficiënter productiebeheer",
        "Een nieuwe inkomstenbron voor de klant",
      ],
      en: [
        "Less material scrap and more production",
        "Higher precision and accuracy",
        "Savings in time and effort",
        "More efficient production management",
        "A new revenue stream for the client",
      ],
    },
    role: {
      nl: "Helios Benelux verdiepte zich eerst in de maakindustrie en de werking van CNC-machines en bouwde daarna de bestaande oplossing van de klant om tot een IoT- en AI-systeem.",
      en: "Helios Benelux first learned the manufacturing domain and how CNC machines work, then upgraded the client’s existing solution into an IoT and AI system.",
    },
    faq: {
      nl: [
        {
          q: "Wat doet IoT- en AI-software voor CNC- en fabricagemachines?",
          a: "De software die Helios Benelux bouwde, stuurt meer dan 40 typen fabricagemachines en CNC-machines aan vanuit één centraal systeem in de cloud. Via IoT komen machinedata binnen; AI gebruikt die data om machine-instellingen en materiaalgebruik te optimaliseren. Zo produceert de klant meer met minder materiaalverlies. Operators werken via een touch-interface met 2D- en 3D-weergave van het snijden en ponsen.",
        },
        {
          q: "Welke technologie is gebruikt voor deze machinesoftware?",
          a: "Helios Benelux bouwde de toepassing met .NET en WPF. WPF (Windows Presentation Foundation) is het Microsoft-framework voor desktopinterfaces op Windows en is geschikt voor touchschermen naast de machine. De vaste wiskundige berekeningen uit de oude software zijn omgezet naar dynamische berekeningen, met als harde eis dat de precisie van de output gelijk bleef.",
        },
        {
          q: "Hoe zijn de machines en gegevens beveiligd?",
          a: "Een goed beveiligd IoT-systeem was een van de kerneisen van de klant. Helios Benelux bouwde toegang op basis van rollen op meerdere niveaus, zodat elke gebruiker alleen ziet en doet wat bij zijn functie hoort. Een alarmsysteem houdt fouten en gereedschap bij en regelt back-ups. Het beheer verloopt centraal in de cloud, in plaats van los per machine.",
        },
      ],
      en: [
        {
          q: "What does IoT and AI software for CNC and fabrication machines do?",
          a: "The software Helios Benelux built controls more than 40 types of fabrication machine and CNC machines from one central system in the cloud. IoT brings in machine data, and AI uses that data to optimise machine settings and material use, so the client produces more with less scrap. Operators work through a touch interface with 2D and 3D views of cutting and punching.",
        },
        {
          q: "Which technology was used for this machine software?",
          a: "Helios Benelux built the application with .NET and WPF. WPF (Windows Presentation Foundation) is Microsoft’s framework for desktop interfaces on Windows and suits touch screens next to the machine. The fixed mathematical calculations of the old software were converted into dynamic calculations, with the firm requirement that the precision of the output stayed the same.",
        },
        {
          q: "How are the machines and data secured?",
          a: "A well-secured IoT system was one of the client’s core requirements. Helios Benelux built multi-level role-based access, so every user only sees and does what fits their role. An alarm system tracks errors and tools and handles backups. Management runs centrally in the cloud instead of separately on each machine.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  {
    slug: "iot-based-health-telemonitoring-application",
    published: true,
    industry: { nl: "Zorg", en: "Healthcare" },
    service: { nl: "IoT & mobiel", en: "IoT & mobile" },
    tech: ["Android", "iOS", "Swift", "Java", "JavaScript"],
    title: {
      nl: "IoT-telemonitoring-app voor chronisch zieken: thuis meten, alerts en videoconsult",
      en: "IoT telemonitoring app for chronic conditions: home readings, alerts and video calls",
    },
    summary: {
      nl: "Een Europese zorgaanbieder wilde metingen van medische apparaten automatisch verzamelen, zodat chronisch zieken veilig en zelfstandig thuis kunnen wonen.",
      en: "A European care provider wanted medical-device readings collected automatically, so people with chronic illnesses can live safely and independently at home.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Europese aanbieder van zorgoplossingen een IoT-app voor Android en iOS die metingen van glucosemeters, hartslagmeters, bloeddrukmeters en weegschalen automatisch ontvangt en analyseert. De app herinnert aan medicatie, stuurt SOS-meldingen bij afwijkende waarden en biedt videoconsulten. Zo kunnen mensen met een chronische aandoening veilig en zelfstandig thuis wonen.",
      en: "Helios Benelux built an IoT app for Android and iOS for a European healthcare solutions provider. It automatically receives and analyses readings from glucose meters, heart-rate monitors, blood-pressure monitors and scales. It reminds patients to take medication, sends SOS alerts when vital signs change and offers video consultations, so people with chronic illnesses can live safely and independently at home.",
    },
    client: { nl: "Europese aanbieder van zorgoplossingen", en: "European healthcare solutions provider" },
    challenge: {
      nl: "Acute complicaties bij chronische, degeneratieve aandoeningen voorkomen vraagt om continue metingen en tijdige actie. De klant wilde een app die zelf gegevens ophaalt uit medische apparaten en patiënten laat weten wanneer ze een handeling moeten uitvoeren of medicatie moeten innemen. De communicatie tussen app en apparaten moest betrouwbaar zijn, en gezondheidsgegevens moesten veilig worden geanalyseerd en verzonden.",
      en: "Preventing acute complications of chronic degenerative diseases requires continuous measurement and timely action. The client wanted an app that collects data from medical devices by itself and tells patients when to take an action or medication. Communication between the app and the devices had to be reliable, and health data had to be analysed and transmitted securely.",
    },
    requirements: {
      nl: [
        "Een IoT-app die gezondheidsgegevens zoals bloeddruk en glykemische index bewaakt, ophaalt, opslaat en analyseert",
        "Pushmeldingen om een handeling uit te voeren of medicatie in te nemen",
        "Geschikt voor uiteenlopende medische apparaten",
        "Automatische overdracht van meetgegevens",
        "Videobellen voor een consult",
        "SOS-melding bij veranderende vitale waarden, bijvoorbeeld bij stress of een aanval",
      ],
      en: [
        "An IoT app that monitors, retrieves, stores and analyses health data such as blood pressure and glycaemic index",
        "Push notifications to take an action or medication",
        "Compatibility with a wide range of medical devices",
        "Automatic transfer of measured data",
        "Video calls for consultation",
        "SOS notification when vital signs change, for example during stress or an attack",
      ],
    },
    solution: {
      nl: [
        "IoT-app voor gezondheidstelemonitoring op Android en iOS",
        "Telemonitoring-framework met fouttolerantie, privacy, beveiliging, opslag en communicatie",
        "Framework zo ingericht dat de benodigde medische apparaten eenvoudig te koppelen zijn",
        "Automatische overdracht van metingen van glucosemeters, hartslagmeters, bloeddrukmeters en weegschalen",
        "Pushmeldingen voor medicatie en SOS-meldingen bij afwijkende vitale waarden",
        "Videobellen met de zorgverlener via een API-koppeling",
      ],
      en: [
        "IoT health telemonitoring app for Android and iOS",
        "Telemonitoring framework with fault tolerance, privacy, security, storage and communication mechanisms",
        "Framework configured so the required medical devices are easy to connect",
        "Automatic transfer of readings from glucose meters, heart-rate monitors, blood-pressure monitors and scales",
        "Medication reminders and SOS alerts when vital signs change",
        "Video calls with the care provider through an API integration",
      ],
    },
    outcomes: {
      nl: [
        "Realtime telemonitoring van het welzijn van de patiënt",
        "Automatische rapportage van vitale metingen",
        "Bruikbare, tijdige waarschuwingen",
        "Tijd- en kostenbesparing",
        "Mensen met een chronische aandoening kunnen veilig en zelfstandig thuis wonen",
      ],
      en: [
        "Real-time telemonitoring of a person’s well-being",
        "Automatic reporting of vital sign measurements",
        "Actionable, timely alerts",
        "Time and cost savings",
        "People with chronic illnesses can live safely and independently at home",
      ],
    },
    faq: {
      nl: [
        {
          q: "Welke medische apparaten koppelt de telemonitoring-app?",
          a: "De telemonitoring-app van Helios Benelux haalt automatisch metingen op uit glucosemeters, hartslagmeters, bloeddrukmeters en digitale weegschalen. Het onderliggende framework is zo ingericht dat de benodigde medische apparaten eenvoudig te koppelen zijn. De patiënt hoeft waarden dus niet zelf over te typen: de meetgegevens gaan automatisch naar de app, die ze opslaat en analyseert.",
        },
        {
          q: "Hoe worden gezondheidsgegevens in de app beschermd?",
          a: "Gezondheidsgegevens veilig analyseren en verzenden was een van de belangrijkste uitdagingen. Helios Benelux bouwde daarom een telemonitoring-framework waarin fouttolerantie, privacy, beveiliging, opslag en communicatie vanaf het begin zijn meegenomen. Zo blijft de app werken als er iets misgaat en blijven medische gegevens afgeschermd, van het meetapparaat tot de zorgverlener.",
        },
        {
          q: "Voor wie is een telemonitoring-app als deze bedoeld?",
          a: "De app is bedoeld voor mensen met een chronische, degeneratieve aandoening en hun zorgverleners. Patiënten krijgen meldingen om medicatie in te nemen, een SOS-melding gaat uit bij veranderende vitale waarden en een videoconsult kan vanuit de app. De Europese zorgaanbieder die Helios Benelux de app liet bouwen, wilde zo acute complicaties helpen voorkomen en zelfstandig thuis wonen mogelijk maken.",
        },
      ],
      en: [
        {
          q: "Which medical devices does the telemonitoring app connect to?",
          a: "The telemonitoring app built by Helios Benelux automatically collects readings from glucose meters, heart-rate monitors, blood-pressure monitors and digital scales. The underlying framework is configured so the required medical devices are easy to connect. Patients do not have to type in values themselves: measurements go to the app automatically, where they are stored and analysed.",
        },
        {
          q: "How is health data protected in the app?",
          a: "Analysing and transmitting health data securely was one of the main challenges. Helios Benelux therefore built a telemonitoring framework with fault tolerance, privacy, security, storage and communication designed in from the start. That keeps the app working when something fails and keeps medical data shielded, from the measuring device to the care provider.",
        },
        {
          q: "Who is a telemonitoring app like this for?",
          a: "The app is meant for people with chronic degenerative diseases and their care providers. Patients get reminders to take medication, an SOS alert goes out when vital signs change, and a video consultation can start from the app. The European care provider that had Helios Benelux build it wanted to help prevent acute complications and let patients live independently at home.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  {
    slug: "iot-enabled-concrete-temperature-strength-measurement-software",
    published: true,
    industry: { nl: "Bouw", en: "Construction" },
    service: { nl: "IoT-software", en: "IoT software" },
    tech: [".NET", "C#", "jQuery", "Silverlight", "SQL Server"],
    metric: { value: "20–30", label: { nl: "sensoren per bouwlocatie", en: "sensors per site" } },
    title: {
      nl: "IoT-software voor realtime meting van betontemperatuur en druksterkte in de bouw",
      en: "IoT software for real-time concrete temperature and strength measurement in construction",
    },
    summary: {
      nl: "Een Nederlands betontechnologiebedrijf wilde druksterkte en hydratatietemperatuur van beton op afstand volgen. Het project begon in 2007.",
      en: "A Dutch concrete technology company wanted to monitor the compressive strength and hydration temperature of concrete remotely. The project began in 2007.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Nederlands bedrijf in betontechnologie een SaaS-webapplicatie met IoT-sensoren die de druksterkte en hydratatietemperatuur van beton realtime meet. Het project begon in 2007 als data-analyse van druksterkte. Het systeem verwerkt sensordata van meerdere bouwlocaties, slaat alarm via e-mail en sms en regelt de temperatuur automatisch. Dat bespaart kosten en middelen.",
      en: "Helios Benelux built a SaaS web application with IoT sensors for a Dutch concrete technology company that measures the compressive strength and hydration temperature of concrete in real time. It began in 2007 as compressive-strength analytics. The system processes sensor data from several construction sites, raises alarms by email and SMS and regulates temperature automatically, which saves costs.",
    },
    client: {
      nl: "Nederlands kennisbedrijf in betontechnologie dat beslissingsondersteunende tools voor bouworganisaties ontwikkelt",
      en: "Dutch concrete technology specialist that develops decision support tools for construction organisations",
    },
    challenge: {
      nl: "De klant ontwikkelt beslissingsondersteunende tools (DST’s) die bouworganisaties in één oogopslag inzicht en controle geven over hun bouwmateriaal, en biedt diensten als remote sensing van beton, duurzaamheidsonderzoek en inspectie. Op elke bouwlocatie staan 20 tot 30 sensoren, die elke 5 seconden waarden doorgeven zoals temperatuur, luchtvochtigheid en wind. Die grote hoeveelheid ongestructureerde data uit verschillende bronnen moest volgens ingestelde parameters worden omgezet in gestructureerde, bruikbare informatie.",
      en: "The client develops decision support tools (DSTs) that give construction organisations insight into and control over their building materials at a glance, and offers services such as remote concrete sensing, durability testing and inspection. Each construction site has 20 to 30 sensors that send readings every 5 seconds, including temperature, humidity and wind. That large volume of unstructured data from different sources had to be turned into structured, usable information based on configured parameters.",
    },
    requirements: {
      nl: [
        "Een SaaS-webapplicatie met IoT-functies",
        "Realtime bewaking en meting van de druksterkte van beton",
        "Meting van het verloop van de hydratatietemperatuur",
      ],
      en: [
        "A SaaS web application with IoT features",
        "Real-time monitoring and measurement of concrete compressive strength",
        "Measurement of how the hydration temperature develops",
      ],
    },
    solution: {
      nl: [
        "Data-analyse en grafieken van de druksterkte van beton, het startpunt in 2007",
        "Een robuust systeem dat de sterkte van beton realtime bewaakt",
        "Internetverbonden sensoren die temperatuur en vocht meten",
        "Geautomatiseerde alarmering via e-mail en sms",
        "Automatische temperatuurregeling",
        "Een geïntegreerde module voor documenten en financiën",
      ],
      en: [
        "Data analytics and graphs of concrete compressive strength, the starting point in 2007",
        "A robust system that monitors concrete strength in real time",
        "Internet-connected sensors that measure temperature and moisture",
        "Automated alarms by email and SMS",
        "Automatic temperature regulation",
        "An integrated document and finance management module",
      ],
    },
    outcomes: {
      nl: [
        "Geautomatiseerde bewaking van de betontemperatuur",
        "Beheer op afstand mogelijk",
        "Eenvoudiger beheer van documenten en financiën",
        "Besparing op middelen en lagere productiekosten",
        "Hogere productiviteit, steun voor HSE (gezondheid, veiligheid en milieu) en bewaking van de productkwaliteit",
      ],
      en: [
        "Automated monitoring of concrete temperature",
        "Remote management made possible",
        "Easier management of documents and finances",
        "Resource savings and lower production costs",
        "Higher productivity, support for HSE (health, safety and environment) and safeguarded product quality",
      ],
    },
    role: {
      nl: "Helios Benelux begon in 2007 met data-analyse en grafieken voor de druksterkte van beton en breidde de oplossing later uit tot een SaaS-webapplicatie met IoT.",
      en: "Helios Benelux started in 2007 with data analytics and graphs for concrete compressive strength and later extended the solution into a SaaS web application with IoT.",
    },
    faq: {
      nl: [
        {
          q: "Hoe meet IoT-software de temperatuur en sterkte van beton?",
          a: "In het systeem van Helios Benelux staan op elke bouwlocatie 20 tot 30 internetverbonden sensoren die elke 5 seconden waarden doorgeven, zoals temperatuur, vocht en wind. De software volgt daarmee realtime het verloop van de hydratatietemperatuur en de druksterkte van het beton. Bij afwijkingen gaat automatisch een alarm uit via e-mail en sms, en de temperatuur kan automatisch worden bijgeregeld.",
        },
        {
          q: "Wat gebeurt er met alle sensordata?",
          a: "Sensoren op meerdere bouwlocaties leveren samen een grote hoeveelheid ongestructureerde data uit verschillende bronnen. Helios Benelux ontwikkelde een applicatie die deze data volgens ingestelde parameters omzet in gestructureerde informatie. Bouworganisaties zien zo in één oogopslag hoe hun beton zich ontwikkelt, en kunnen de bouwplaats op afstand beheren. Documenten en financiën zitten in dezelfde omgeving.",
        },
        {
          q: "Met welke technologie is de betonmonitoring gebouwd?",
          a: "De oplossing is gebouwd met .NET en C#, met jQuery en Silverlight aan de gebruikerskant en SQL Server als database. Helios Benelux begon in 2007 met data-analyse en grafieken voor de druksterkte van beton. Later is die basis uitgebreid tot een SaaS-webapplicatie met IoT-functies, zodat meerdere bouwlocaties en sensoren via het web te volgen zijn.",
        },
      ],
      en: [
        {
          q: "How does IoT software measure concrete temperature and strength?",
          a: "In the system Helios Benelux built, each construction site has 20 to 30 internet-connected sensors that send readings every 5 seconds, such as temperature, moisture and wind. The software uses them to track the hydration temperature and compressive strength of the concrete in real time. Deviations trigger an automatic alarm by email and SMS, and temperature can be regulated automatically.",
        },
        {
          q: "What happens to all the sensor data?",
          a: "Sensors across several construction sites produce a large volume of unstructured data from different sources. Helios Benelux developed an application that turns this data into structured information based on configured parameters. Construction organisations can see at a glance how their concrete is developing and manage the site remotely. Documents and finances live in the same environment.",
        },
        {
          q: "Which technology was used to build the concrete monitoring software?",
          a: "The solution is built with .NET and C#, with jQuery and Silverlight on the user side and SQL Server as the database. Helios Benelux began in 2007 with data analytics and graphs for concrete compressive strength. That foundation was later extended into a SaaS web application with IoT features, so several construction sites and their sensors can be followed through the web.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  {
    slug: "platform-for-gdpr-compliance-integration",
    published: true,
    industry: { nl: "Compliance", en: "Compliance" },
    service: { nl: "SaaS-productontwikkeling", en: "SaaS product engineering" },
    tech: ["Angular", "JavaScript"],
    title: {
      nl: "AVG-complianceplatform voor bedrijven: verzoeken, audits en datalekken op één plek",
      en: "GDPR compliance platform for businesses: requests, audits and data breaches in one place",
    },
    summary: {
      nl: "Een Ierse organisatie wilde bedrijven online helpen AVG-compliant te worden. Wij bouwden een cloudplatform om naleving te volgen en te bewaken.",
      en: "An Irish company wanted to help businesses become GDPR compliant online. We built a cloud platform to track and monitor compliance.",
    },
    tldr: {
      nl: "Helios Benelux bouwde voor een Ierse aanbieder van compliancediensten een multi-tenant webplatform waarmee bedrijven hun naleving van de AVG volgen en bewaken. Het platform registreert verzoeken van klanten, heeft een auditmodule, brengt data en risico’s in kaart en legt datalekken vast. Verbindingen zijn versleuteld. Het platform werd in korte tijd geleverd, rond de invoering van de AVG.",
      en: "Helios Benelux built a multi-tenant web platform for an Irish compliance services provider that lets businesses track and monitor their GDPR compliance. The platform logs customer requests, includes an audit module, maps data and risks, and records data breaches. Connections are encrypted. The platform was delivered on a short timeline, around the time the GDPR came into force.",
    },
    client: { nl: "Ierse aanbieder van AVG-compliancediensten", en: "Irish provider of GDPR compliance services" },
    challenge: {
      nl: "Toen de AVG (de Europese privacywet, in het Engels GDPR) van kracht werd, zag de klant behoefte aan een platform dat uitlegt wat de regels zijn en hoe een organisatie compliant wordt. Het online platform moest naleving volgen, bewaken en als dienst aanbieden. De doorlooptijd was kort vanwege de ingangsdatum van de wet, de beveiligingseisen waren hoog en de wet moest volledig worden begrepen voordat die van kracht was.",
      en: "When the GDPR (the EU data protection regulation) came into force, the client saw the need for a platform that explains the rules and how an organisation becomes compliant. The online platform had to track, monitor and offer GDPR compliance as a service. Delivery time was short because of the regulation’s start date, security requirements were high, and the regulation had to be fully understood before it took effect.",
    },
    requirements: {
      nl: [
        "Een webapplicatie die AVG-compliancediensten aan bedrijven aanbiedt",
        "Een centraal cloudsysteem voor beheer en monitoring",
        "Een eenvoudige backend en een dynamische gebruikersinterface",
        "Verzoeken van klanten kunnen volgen en bewaken",
        "Een auditmodule om de vereiste regels bij te houden",
        "Multi-tenant opslag voor data uit verschillende platforms",
      ],
      en: [
        "A web application that offers GDPR compliance services to businesses",
        "A central cloud-based system for management and monitoring",
        "An easy-to-use back end and a dynamic user interface",
        "The ability to monitor and track customer requests",
        "An audit module to track the required compliance rules",
        "Multi-tenant storage for data from different platforms",
      ],
    },
    solution: {
      nl: [
        "Multi-tenant cloudplatform in Angular, met een dynamische interface op basis van design thinking",
        "Toegangs- en mappingrechten voor meerdere bedrijven in één omgeving",
        "Registratie en opvolging van verzoeken van klanten",
        "Auditmodule die bijhoudt aan welke AVG-eisen is voldaan",
        "Data-assets om gegevensstromen in kaart te brengen en mogelijke risico’s te herkennen",
        "Register om datalekken te volgen, te bewaken en vast te leggen, met versleutelde verbindingen",
      ],
      en: [
        "Multi-tenant cloud platform in Angular, with a dynamic interface shaped by design thinking",
        "Access and mapping rights for multiple companies in one environment",
        "Logging and follow-up of customer requests",
        "Audit module that tracks which GDPR requirements are met",
        "Data assets to map data and identify potential risks",
        "A register to track, monitor and store data breach incidents, with encrypted connections",
      ],
    },
    outcomes: {
      nl: [
        "Organisaties houden nauwlettend toezicht op gebruikersgegevens en voldoen aantoonbaar aan de AVG",
        "Eén platform voor meerdere bedrijven, met eigen toegangs- en mappingrechten",
        "Veilige, versleutelde verbindingen",
        "Inzicht in data en mogelijke risico’s",
        "Datalekken worden centraal gevolgd en vastgelegd",
      ],
      en: [
        "Organisations keep a close watch over user data and stay in line with the GDPR",
        "One platform for multiple companies, each with its own access and mapping rights",
        "Secure, encrypted connections",
        "Insight into data and potential risks",
        "Data breaches tracked and recorded in one place",
      ],
    },
    role: {
      nl: "Helios Benelux verdiepte zich in de AVG nog voordat die van kracht werd en leverde het platform binnen een korte doorlooptijd.",
      en: "Helios Benelux studied the GDPR in depth before it came into force and delivered the platform on a short timeline.",
    },
    faq: {
      nl: [
        {
          q: "Wat doet een AVG-complianceplatform?",
          a: "Een AVG-complianceplatform helpt organisaties bij te houden of ze voldoen aan de Algemene verordening gegevensbescherming, de Europese privacywet die sinds mei 2018 geldt. Het platform dat Helios Benelux bouwde, volgt verzoeken van klanten, houdt in een auditmodule de vereiste regels bij, brengt data en risico’s in kaart en legt datalekken vast. Bedrijven krijgen er ook uitleg over het AVG-beleid en de weg naar compliance.",
        },
        {
          q: "Hoe zijn de gegevens op het platform beveiligd?",
          a: "Een hoog beveiligingsniveau was een harde eis, omdat het platform zelf met gevoelige gegevens werkt. Helios Benelux gebruikte versleutelde verbindingen en een multi-tenant opslagstructuur, zodat de data van elk bedrijf gescheiden blijft. Toegangs- en mappingrechten bepalen per bedrijf wie wat mag zien. Datalekken worden in het platform gevolgd, bewaakt en vastgelegd.",
        },
        {
          q: "Voor wie is dit AVG-platform bedoeld?",
          a: "Het platform is gebouwd voor een Ierse aanbieder die AVG-compliance als dienst levert aan andere bedrijven. Omdat het multi-tenant is, beheert die aanbieder meerdere klantorganisaties in één centraal cloudsysteem, met data uit verschillende platforms. Helios Benelux bouwde de webapplicatie met Angular en JavaScript, met een eenvoudige backend en een dynamische interface voor dagelijks gebruik.",
        },
      ],
      en: [
        {
          q: "What does a GDPR compliance platform do?",
          a: "A GDPR compliance platform helps organisations keep track of whether they meet the General Data Protection Regulation, the EU data protection law that has applied since May 2018. The platform Helios Benelux built tracks customer requests, keeps the required rules in an audit module, maps data and risks and records data breaches. Businesses also find information on GDPR policies and the route to compliance.",
        },
        {
          q: "How is data on the platform secured?",
          a: "High-end security was a firm requirement, because the platform itself handles sensitive data. Helios Benelux used encrypted connections and a multi-tenant storage structure, so each company’s data stays separate. Access and mapping rights determine, per company, who may see what. Data breach incidents are tracked, monitored and stored within the platform.",
        },
        {
          q: "Who is this GDPR platform for?",
          a: "The platform was built for an Irish provider that delivers GDPR compliance as a service to other businesses. Because it is multi-tenant, the provider manages several client organisations in one central cloud system, with data from different platforms. Helios Benelux built the web application with Angular and JavaScript, with an easy-to-use back end and a dynamic interface for daily use.",
        },
      ],
    },
  },

  // ---------------------------------------------------------------------------
  {
    slug: "e-commerce-magento",
    published: true,
    legacySlugs: [
      "e-commerce-platform-promotional-product",
      "maximizing-ecommerce-revenue-through-webshop-optimization",
      "webshop-upgrade-magento-1-to-magento-2",
    ],
    industry: { nl: "Retail & e-commerce", en: "Retail & e-commerce" },
    service: { nl: "E-commerce", en: "E-commerce" },
    tech: ["Magento", "Magento 2", "JavaScript", "XML", "CashFlows", "Exchequer"],
    title: {
      nl: "Magento-webshops in Nederland en Ierland: nieuw platform, optimalisatie en Magento 2",
      en: "Magento webshops in the Netherlands and Ireland: new platform, optimisation, Magento 2",
    },
    summary: {
      nl: "Drie Magento-projecten: een nieuw platform voor een Nederlandse promotieartikelenleverancier, een Ierse ruitersportwebshop en een upgrade naar Magento 2.",
      en: "Three Magento projects: a new platform for a Dutch promotional products supplier, an Irish equestrian webshop and an upgrade to Magento 2.",
    },
    tldr: {
      nl: "Helios Benelux bouwde en vernieuwde Magento-webshops voor drie retailers: een nieuw platform voor een Nederlandse leverancier van promotieartikelen met meer dan 15.000 producten, een migratie naar Magento voor een grote Ierse ruitersportwinkel en een upgrade van Magento 1 naar Magento 2 voor een Nederlands retailbedrijf. Resultaat: minder verlaten winkelwagens, beter vindbare producten en betere verkoopinzichten.",
      en: "Helios Benelux built and renewed Magento webshops for three retailers: a new platform for a Dutch promotional products supplier with more than 15,000 products, a migration to Magento for one of Ireland’s largest equestrian stores, and a Magento 1 to Magento 2 upgrade for a Dutch retail company. The result: less cart abandonment, easier product search and better sales insight.",
    },
    client: {
      nl: "Een Nederlandse leverancier van promotieartikelen, een Ierse ruitersportwinkel (via een Ierse digital agency) en een Nederlands bedrijf in winkel- en onlineverkoop",
      en: "A Dutch promotional products supplier, an Irish equestrian store (through an Irish digital agency) and a Dutch bricks-and-mortar and online retailer",
    },
    challenge: {
      nl: "De Nederlandse leverancier van promotieartikelen, met ruim 10 jaar ervaring en meer dan 15.000 producten, wilde zijn Magento-webshop vernieuwen. Elke leverancier levert productdata in een eigen XML-formaat met eigen productkenmerken, soms meer dan 50.000 productbestanden per leverancier. Een Ierse digital agency moest de webshop van een van de grootste ruitersportwinkels van Ierland onder een krappe deadline van een eigen CMS naar Magento overzetten. En een Nederlands retailbedrijf moest van Magento 1 naar Magento 2, omdat de ondersteuning voor Magento 1 stopte, terwijl een aantal plug-ins in Magento 2 niet bestond en de klantdata complex was.",
      en: "The Dutch promotional products supplier, with more than 10 years of experience and over 15,000 products, wanted to renew its Magento webshop. Every supplier delivers product data in its own XML format with its own product attributes, sometimes more than 50,000 product files per supplier. An Irish digital agency had to move the webshop of one of Ireland’s largest equestrian stores from a custom CMS to Magento on a tight deadline. And a Dutch retail company had to move from Magento 1 to Magento 2 because support for Magento 1 was ending, while several plug-ins did not exist for Magento 2 and the customer data was complex.",
    },
    requirements: {
      nl: [
        "Upgrade van de bestaande Magento-webshop met nieuwe functies, en beheer van leveranciers met verschillende betaalstructuren en productkenmerken",
        "Eenvoudig beheer en dagelijkse bediening van de webshop",
        "Migratie van een eigen CMS naar Magento, inclusief de data uit de oude winkel",
        "Koppeling met de betaalprovider CashFlows en met Exchequer voor financieel beheer en boekhouding",
        "Migratie van Magento 1 naar Magento 2, met een thema op basis van een Adobe XD-ontwerp",
        "Overzetten van de database en migratie van modules naar de nieuwe technologie",
      ],
      en: [
        "Upgrade of the existing Magento webshop with new features, and management of suppliers with different payment structures and product attributes",
        "Easy management and day-to-day operation of the webshop",
        "Migration from a custom CMS to Magento, including the data from the old store",
        "Integration with the CashFlows payment gateway and with Exchequer for financial management and accounting",
        "Migration from Magento 1 to Magento 2, with a theme based on an Adobe XD design",
        "Transfer of the database and migration of modules to the new technology",
      ],
    },
    solution: {
      nl: [
        "Webconnector die de XML-bestanden van leveranciers ophaalt, met code aangepast aan elk XML-formaat en een plug-in die de producten in Magento importeert",
        "Cronjobs die terugkerende taken automatiseren, plus ondersteuning voor het overzetten van XML-bestanden",
        "Een ordermanagementsysteem (OMS) voor overzichtelijke orderafhandeling",
        "Magento-webshop op een vooraf ontworpen thema, in iteraties opgeleverd op volgorde van browserprioriteit, op tijd voor de lancering op een evenement",
        "Datamigratie via csv-bestanden van de klant, een gestroomlijnd afrekenproces en koppelingen met sociale media",
        "Responsief, overzichtelijk Magento 2-thema met gepersonaliseerde winkelervaring en dynamische productfilters",
        "Sneller afrekenen met meerdere betaalmethoden, en maatwerkmodules waar plug-ins in Magento 2 ontbraken",
        "Beheerdashboard voor verkoop, orders, klantenservice en het toekennen van beheerrollen",
      ],
      en: [
        "A web connector that extracts suppliers’ XML files, with code adapted to each XML format and a plug-in that imports the products into Magento",
        "Cron jobs that automate recurring tasks, plus support for transferring XML files",
        "An order management system (OMS) for effective order handling",
        "A Magento webshop on a pre-designed theme, released in iterations by browser priority, in time for a launch at an event",
        "Data migration from the client’s CSV files, a streamlined checkout and social media integration",
        "A responsive, easy-to-navigate Magento 2 theme with personalised shopping and dynamic product filters",
        "Faster checkout with multiple payment gateways, and custom modules where plug-ins were missing in Magento 2",
        "An admin dashboard for sales, orders, customer service and assigning administrative roles",
      ],
    },
    outcomes: {
      nl: [
        "Minder verlaten winkelwagens",
        "Eenvoudiger zoeken naar producten en een betere vindbaarheid in zoekmachines",
        "Uitgebreide verkoopanalyses in een overzichtelijk dashboard",
        "Betere prestaties en schaalbaarheid, en een goede gebruikservaring op mobiel",
        "Hogere conversie, meer verkoop en meer omzet voor de Ierse webshop",
      ],
      en: [
        "Less cart abandonment",
        "Simpler product search and improved SEO",
        "Advanced sales analytics in an intuitive dashboard",
        "Better performance and scalability, and a good experience on mobile",
        "Higher conversion, more sales and more revenue for the Irish webshop",
      ],
    },
    role: {
      nl: "Helios Benelux werkte rechtstreeks voor de twee Nederlandse klanten, met advies vooraf, en als ontwikkelpartner van een Ierse digital agency die een krappe deadline moest halen.",
      en: "Helios Benelux worked directly for the two Dutch clients, including upfront consulting, and as the engineering partner of an Irish digital agency facing a tight deadline.",
    },
    faq: {
      nl: [
        {
          q: "Waarom overstappen van Magento 1 naar Magento 2?",
          a: "Adobe beëindigde de ondersteuning voor Magento 1 in 2020; daarna komen er geen beveiligingsupdates meer. Een Nederlands retailbedrijf liet Helios Benelux daarom zijn webshop naar Magento 2 overzetten, inclusief database, modules en een nieuw thema op basis van een Adobe XD-ontwerp. Waar plug-ins in Magento 2 ontbraken, zijn maatwerkmodules gebouwd. Het resultaat: sneller afrekenen, dynamische productfilters en betere verkoopanalyses.",
        },
        {
          q: "Hoe importeer je productdata van veel leveranciers in Magento?",
          a: "Bij een Nederlandse leverancier van promotieartikelen levert elke leverancier zijn productdata in een eigen XML-formaat, met eigen productkenmerken en soms meer dan 50.000 productbestanden. Helios Benelux bouwde een webconnector die de XML-bestanden ophaalt, paste de code aan elk formaat aan en importeerde de producten met een plug-in in Magento. Cronjobs automatiseren de terugkerende taken, zodat de webshop met ruim 15.000 producten actueel blijft.",
        },
        {
          q: "Welke koppelingen heeft een Magento-webshop nodig?",
          a: "Dat hangt af van je bedrijf. Voor een grote Ierse ruitersportwinkel koppelde Helios Benelux de Magento-webshop aan de betaalprovider CashFlows, aan Exchequer voor financieel beheer en boekhouding en aan sociale media. De bestaande data uit het oude CMS is via csv-bestanden overgezet. Bij de andere projecten kwamen een ordermanagementsysteem, meerdere betaalmethoden en een beheerdashboard met rollen erbij.",
        },
      ],
      en: [
        {
          q: "Why move from Magento 1 to Magento 2?",
          a: "Adobe ended support for Magento 1 in 2020, after which no more security updates are released. A Dutch retail company therefore had Helios Benelux move its webshop to Magento 2, including the database, modules and a new theme based on an Adobe XD design. Where plug-ins were missing in Magento 2, custom modules were built. The result: faster checkout, dynamic product filters and better sales analytics.",
        },
        {
          q: "How do you import product data from many suppliers into Magento?",
          a: "At a Dutch promotional products supplier, every supplier delivers product data in its own XML format, with its own product attributes and sometimes more than 50,000 product files. Helios Benelux built a web connector that extracts the XML files, adapted the code to each format and imported the products into Magento with a plug-in. Cron jobs automate recurring tasks, so the webshop with over 15,000 products stays up to date.",
        },
        {
          q: "Which integrations does a Magento webshop need?",
          a: "That depends on your business. For one of Ireland’s largest equestrian stores, Helios Benelux connected the Magento webshop to the CashFlows payment gateway, to Exchequer for financial management and accounting, and to social media. Existing data from the old CMS was moved over using CSV files. The other projects added an order management system, multiple payment gateways and an admin dashboard with roles.",
        },
      ],
    },
  },
];
