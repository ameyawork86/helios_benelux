# heliosbenelux.nl: complete site content, structured for SEO, AEO and GEO

Generated from the site's content files on 2026-12-18 with `pnpm content:doc`. Do not edit by hand: change the content in `apps/web-heliosbenelux/src/content/` and regenerate.

Rules behind every element below: [SEO, AEO and GEO guide](../seo-aeo-geo-guide.md).

## Contents

1. Source and approach
2. Company facts (entity data)
3. Pages: Home, Services (4), How we work, Build your team, Why faster, Our work, Insights, Partner, Contact, Thank you
4. Case studies (25)
5. Old URL to new URL
6. Machine-readable files: llms.txt, robots.txt, sitemap.xml
7. Additions beyond the old site, and open items

## 1. Source and approach

The old heliosbenelux.nl (WordPress) consisted of a homepage, two contact pages and 29 case studies, plus 77 empty category and technology archives. Its content was collected in full and rewritten according to the SEO, AEO and GEO guide:

- **Every case study** is kept: 29 old stories became 25 pages. Three e-commerce stories are combined into one ("e-commerce-magento") and three fleet stories into one ("telematics-fleet-management"), so no page is thin or a near-duplicate. Every story is rewritten in its own words in native Dutch and British English, with an answer-first summary, requirements, solution, results, technology, Helios's role and three FAQs. No facts were added that were not in the original stories; client names stay anonymous.
- **The homepage content** of the old site (hybrid model, build your own IT team with its roles, technical advisor with its two tracks, 9 countries, 10+ sectors, the Helios group partners, "we zitten om de hoek") is spread over the new homepage, service pages, How we work, Build your team and Contact.
- **Added for AEO/GEO**: FAQ blocks with FAQPage markup on the homepage, every service page, How we work, Contact and every case; Organization/ProfessionalService, WebSite, Service, Article and BreadcrumbList schema; /llms.txt; explicit access for AI crawlers in robots.txt.

## 2. Company facts (entity data)

Used identically on the site, in the schema, in /llms.txt and (to do) on LinkedIn, Google Business Profile and directories.

| Fact | Value | Verified |
|---|---|---|
| Brand name | Helios Benelux | yes |
| Legal name | Helios Benelux B.V. | yes |
| Address | Edisonbaan 14a, 3439 MN Nieuwegein, NL | pending |
| Phone | +31 6 51 80 87 13 | pending |
| Email | info@heliosbenelux.nl | pending |
| Parent | Helios Solutions (https://www.heliossolutions.co) | yes |
| Team start | within 3 weeks | service promise |
| Years in the Dutch market | 17+ | pending |
| Engineers in the Helios group | 210+ | pending (old site: 150+ and 200+) |
| Countries | 9 | pending |
| Sectors | 10+ (old site) | pending |

## 3. Pages

### Home

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ | https://www.heliosbenelux.nl/en |
| Primary query | remote ontwikkelteam met Nederlandse projectleiding | remote development team with Dutch project management |
| Title tag | Helios Benelux | Jouw eigen IT-team met Nederlandse regie | Helios Benelux | Your own IT team, led from the Netherlands |
| Meta description | Een Nederlandse technisch architect en projectmanager met een remote engineeringteam dat jij samenstelt. Binnen 3 weken van start, voor software, AI en data. | A Dutch technical architect and project manager with a remote engineering team you put together. Up and running in 3 weeks, for software, AI and data. |
| H1 | Een Nederlandse tech lead. Jouw eigen team. Binnen 3 weken aan de slag. | A Dutch tech lead. Your own team. Up and running within 3 weeks. |
| H1 keywords (orange) | tech lead, eigen team, 3 weken | tech lead, own team, 3 weeks |
| Schema | Organization + ProfessionalService, WebSite, FAQPage | Organization + ProfessionalService, WebSite, FAQPage |

**Answer first**: the lead under the H1 (hero.lead) answers "what is Helios Benelux and what do I get" in one paragraph.

**Nederlands**

- **hero**:
  - **title**:
    - Een Nederlandse tech lead.
    - Jouw eigen team.
    - Binnen 3 weken aan de slag.
  - **titleAccent**:
    - tech lead
    - eigen team
    - 3 weken
  - **lead**: Wij combineren een Nederlandse technisch architect en projectmanager met een remote engineeringteam dat jij samenstelt. Voor productontwikkeling, modernisering, AI en data.
  - **primary**: Stel je team samen
  - **secondary**: Bekijk ons werk
- **letsTalk**:
  - **title**: Waar kunnen we je mee helpen?
  - **starters**:
    - Ik zoek een technisch team
      - **target**: builder
    - Ik wil mijn IT-team opschalen
      - **target**: team
    - Ik zoek een tech consultant of partner
      - **target**: advies
    - Ik wil AI of data inzetten
      - **target**: ai
- **proof**:
  - van kennismaking tot start van je team
    - **value**: 3 weken
  - jaar actief op de Nederlandse markt
    - **value**: 17+
  - software-engineers in de Helios-groep
    - **value**: 210+
  - landen waarin we actief zijn
    - **value**: 9
- **services**:
  - **title**: Wat we voor je doen
  - **lead**: Vier manieren om met ons te werken. Combineer ze zoals het bij jouw organisatie past.
  - **items**:
    - Team op afstand
      - **key**: team
      - **lead**: Developers, testers en designers die jij kiest, aangestuurd door een Nederlandse tech lead. Ze draaien mee in jouw sprints en tools.
      - **points**:
        - Zelf de samenstelling bepalen
        - Op- en afschalen per sprint
        - Eén Nederlands aanspreekpunt
      - **cta**: Stel je team samen
      - **mock**:
        - **title**: Jouw team
        - **rows**:
          - Tech lead (NL)
          - 2 × Backend-developer
          - 1 × Frontend-developer
          - 1 × Tester
        - **note**: Start binnen 3 weken
    - Technisch advies
      - **key**: advice
      - **lead**: Geen team nodig, wel een architect die meedenkt? We helpen je sneller naar de markt of naar lagere IT-kosten.
      - **points**:
        - Backend-as-a-Service en low-code waar het past
        - Van monoliet naar serverless en microservices
        - DevOps en CI/CD voor je product
      - **cta**: Vraag technisch advies
      - **mock**:
        - **title**: Architectuur
        - **rows**:
          - API-gateway
          - Orders
          - Betalingen
          - Klanten
        - **note**: Monoliet opgesplitst in services
    - AI en data
      - **key**: ai
      - **lead**: We zetten AI in waar het meetbaar iets oplevert, en bouwen de databasis die daarvoor nodig is. AVG, NIS2 en de AI-verordening nemen we vanaf het ontwerp mee.
      - **points**:
        - Datamodellen en Power BI-dashboards
        - AI-ondersteund ontwikkelen met menselijke review
        - Dataplatforms in Azure, van IoT-data tot realtime inzicht
      - **cta**: Bespreek je AI- of datavraag
      - **mock**:
        - **title**: Vraag het je data
        - **rows**:
          - Wat was de omzet per regio in Q3?
          - Noord
          - Midden
          - Zuid
        - **note**: Antwoord op basis van je eigen data
    - Modernisering en cloud
      - **key**: modernisation
      - **lead**: Verouderde software remt je groei? We vervangen het stap voor stap, zodat je bedrijf gewoon doordraait.
      - **points**:
        - Plan op basis van je bestaande landschap
        - Nieuwe onderdelen naast het oude systeem
        - Testen en uitrollen geautomatiseerd
      - **cta**: Plan een moderniseringsgesprek
      - **mock**:
        - **title**: Migratieplan
        - **rows**:
          - Inventarisatie
          - API-laag
          - Eerste module in de cloud
          - Oud systeem uitgefaseerd
        - **note**: Zonder stilstand
  - **solbi**: Vragen stellen aan je eigen bedrijfsdata, in gewone taal?
  - **solbiLink**: Bekijk SOL BI by Helios
- **bento**:
  - **title**: Waarom teams bij ons sneller starten
  - **lead**: Geen maandenlange selectie en geen tussenpersonen. Wel een team dat binnen drie weken in jouw sprints meedraait.
  - **weeksUnit**: weken
  - **weeks**:
    - **title**: Van kennismaking tot start
    - **body**: Na de kennismaking krijg je een teamvoorstel. Klikt het, dan start het team binnen drie weken.
  - **choose**:
    - **title**: Jij kiest wie er in je team komt
    - **body**: Je spreekt de engineers zelf. Wij doen een voorstel, jij beslist.
    - **roles**:
      - Backend
      - Frontend
      - Tester
      - Designer
      - DevOps
  - **contact**:
    - **title**: Eén Nederlands aanspreekpunt
    - **body**: Een Nederlandse tech lead bewaakt architectuur, kwaliteit en planning, en spreekt jouw taal.
  - **office**:
    - **title**: In Nieuwegein of online
    - **body**: Kennismaken op kantoor aan de Edisonbaan, of via een videogesprek.
    - **place**: Nieuwegein
    - **online**: Online
  - **sprint**:
    - **title**: Jouw tools, jouw sprints
    - **body**: Het team werkt vanaf dag één in jouw omgeving en jouw ritme.
    - **columns**:
      - Te doen
      - Bezig
      - Klaar
    - **cards**:
      - API koppelen
      - Inlogscherm
      - Release testen
  - **scale**:
    - **title**: Op- en afschalen per sprint
    - **body**: Meer handen nodig voor een release, of even minder? Je past het team per sprint aan.
  - **cta**: Plan een kennismaking
  - **more**: Waarom het sneller gaat
- **partnerTeaser**:
  - **title**: Ervaren in tech, met een sterk netwerk?
  - **body**: Word TechBuddy of channel partner en ontvang 7% van de omzet uit klanten die je aanbrengt. Zonder verkoopwerk en zonder contractuele verplichtingen.
  - **cta**: Lees meer over partnerschap

**English**

- **hero**:
  - **title**:
    - A Dutch tech lead.
    - Your own team.
    - Up and running within 3 weeks.
  - **titleAccent**:
    - tech lead
    - own team
    - 3 weeks
  - **lead**: We pair a Dutch technical architect and project manager with a remote engineering team that you put together. For product development, modernisation, AI and data.
  - **primary**: Build your team
  - **secondary**: See our work
- **letsTalk**:
  - **title**: How can we help?
  - **starters**:
    - I need a technical team
      - **target**: builder
    - I want to scale my IT team
      - **target**: team
    - I need a tech consultant or partner
      - **target**: advies
    - I want to use AI or data
      - **target**: ai
- **proof**:
  - from first meeting to your team starting
    - **value**: 3 weeks
  - years active in the Dutch market
    - **value**: 17+
  - software engineers in the Helios group
    - **value**: 210+
  - countries we work in
    - **value**: 9
- **services**:
  - **title**: What we do for you
  - **lead**: Four ways to work with us. Combine them in whatever way suits your organisation.
  - **items**:
    - Remote team
      - **key**: team
      - **lead**: Developers, testers and designers you choose, led by a Dutch tech lead. They join your sprints and work in your tools.
      - **points**:
        - You decide the line-up
        - Scale up or down per sprint
        - One Dutch point of contact
      - **cta**: Build your team
      - **mock**:
        - **title**: Your team
        - **rows**:
          - Tech lead (NL)
          - 2 × Backend developer
          - 1 × Frontend developer
          - 1 × Tester
        - **note**: Starts within 3 weeks
    - Technical advice
      - **key**: advice
      - **lead**: No team needed, but an architect who thinks with you? We help you get to market faster or cut your IT costs.
      - **points**:
        - Backend-as-a-Service and low-code where it fits
        - From monolith to serverless and microservices
        - DevOps and CI/CD for your product
      - **cta**: Ask for technical advice
      - **mock**:
        - **title**: Architecture
        - **rows**:
          - API gateway
          - Orders
          - Payments
          - Customers
        - **note**: Monolith split into services
    - AI and data
      - **key**: ai
      - **lead**: We use AI where it delivers a measurable result, and build the data foundation it needs. GDPR, NIS2 and the AI Act are built in from the design stage.
      - **points**:
        - Data models and Power BI dashboards
        - AI-assisted engineering with human review
        - Data platforms on Azure, from IoT data to real-time insight
      - **cta**: Discuss your AI or data question
      - **mock**:
        - **title**: Ask your data
        - **rows**:
          - What was revenue per region in Q3?
          - North
          - Central
          - South
        - **note**: Answered from your own data
    - Modernisation and cloud
      - **key**: modernisation
      - **lead**: Legacy software holding back growth? We replace it step by step, so your business keeps running.
      - **points**:
        - A plan based on your existing landscape
        - New components alongside the old system
        - Automated testing and deployment
      - **cta**: Book a modernisation call
      - **mock**:
        - **title**: Migration plan
        - **rows**:
          - Inventory
          - API layer
          - First module in the cloud
          - Old system retired
        - **note**: No downtime
  - **solbi**: Ask questions of your own business data in plain language?
  - **solbiLink**: See SOL BI by Helios
- **bento**:
  - **title**: Why teams start faster with us
  - **lead**: No months of selection and no middlemen. Just a team that joins your sprints within three weeks.
  - **weeksUnit**: weeks
  - **weeks**:
    - **title**: From first meeting to start
    - **body**: After the first meeting you receive a team proposal. If it clicks, the team starts within three weeks.
  - **choose**:
    - **title**: You choose who joins your team
    - **body**: You talk to the engineers yourself. We make a proposal, you decide.
    - **roles**:
      - Backend
      - Frontend
      - Tester
      - Designer
      - DevOps
  - **contact**:
    - **title**: One Dutch point of contact
    - **body**: A Dutch tech lead owns architecture, quality and planning, and speaks your language.
  - **office**:
    - **title**: In Nieuwegein or online
    - **body**: Meet us at our office on the Edisonbaan, or on a video call.
    - **place**: Nieuwegein
    - **online**: Online
  - **sprint**:
    - **title**: Your tools, your sprints
    - **body**: From day one the team works in your environment and at your pace.
    - **columns**:
      - To do
      - Doing
      - Done
    - **cards**:
      - Connect API
      - Login screen
      - Test release
  - **scale**:
    - **title**: Scale up or down per sprint
    - **body**: Need more hands for a release, or fewer for a while? You adjust the team per sprint.
  - **cta**: Book an introduction
  - **more**: Why it is faster
- **partnerTeaser**:
  - **title**: Experienced in tech, with a strong network?
  - **body**: Become a TechBuddy or channel partner and earn 7% of the revenue from clients you bring in. No sales work and no contractual obligations.
  - **cta**: Read about partnering

**Veelgestelde vragen** (FAQPage)

- **Wat doet Helios Benelux?**
  Helios Benelux uit Nieuwegein levert software-ontwikkeling met Nederlandse regie: een Nederlandse technisch architect en projectmanager sturen een remote engineeringteam aan dat jij zelf samenstelt. Daarnaast geeft Helios Benelux technisch advies, bouwt het AI- en datatoepassingen en moderniseert het verouderde software. Helios Benelux is onderdeel van de internationale Helios-groep.
- **Wat is het hybride model van Helios Benelux?**
  Het hybride model combineert een Nederlandse technisch architect en projectmanager met een remote ontwikkelteam dat jij samenstelt. De Nederlandse tech lead overbrugt de verschillen in cultuur, communicatie en kwaliteit die uitbesteden vaak lastig maken. Jij hebt één aanspreekpunt in je eigen taal en tijdzone, het team levert de capaciteit.
- **Hoe snel kan een ontwikkelteam van Helios Benelux starten?**
  Een team van Helios Benelux kan binnen 3 weken na de kennismaking starten. Je kiest de rollen en het aantal mensen, spreekt de kandidaten zelf, en de Nederlandse tech lead zorgt dat het team vanaf de eerste sprint meedraait in jouw planning en tools.
- **Welke rollen kan ik in mijn team opnemen?**
  In een team van Helios Benelux kun je onder meer een business analist, UI/UX-designer, technisch architect, backend-, frontend- en full-stack developer, tester, DevOps-engineer en mobiele developer opnemen. Je bepaalt zelf de mix en het aantal, en schaalt per sprint op of af wanneer je behoefte verandert.
- **Werkt het team op afstand, op locatie of allebei?**
  Helios Benelux werkt op afstand, op locatie of hybride, afhankelijk van wat je project vraagt. Het ontwikkelteam werkt meestal remote; de Nederlandse technisch architect en projectmanager komen langs voor kick-offs, workshops en overleg, en zijn op werkdagen gewoon bereikbaar.
- **Voor welke sectoren werkt Helios Benelux?**
  Helios Benelux en de Helios-groep bouwden software voor onder meer de zorg, maakindustrie, bouw, mobiliteit en logistiek, retail en e-commerce, IT en communicatie, onderwijs, verzekeringen, fintech en detachering. De cases op de pagina Ons werk laten per sector zien wat er is gebouwd en met welke technologie.

**Frequently asked questions** (FAQPage)

- **What does Helios Benelux do?**
  Helios Benelux, based in Nieuwegein in the Netherlands, delivers software development with Dutch leadership: a Dutch technical architect and project manager lead a remote engineering team that you put together yourself. Helios Benelux also provides technical advice, builds AI and data solutions and modernises legacy software. It is part of the international Helios group.
- **What is the Helios Benelux hybrid model?**
  The hybrid model combines a Dutch technical architect and project manager with a remote development team that you put together. The Dutch tech lead bridges the differences in culture, communication and quality that often make outsourcing hard. You get one point of contact in your own language and time zone; the team provides the capacity.
- **How quickly can a Helios Benelux development team start?**
  A Helios Benelux team can start within 3 weeks of the first meeting. You choose the roles and the number of people, interview the candidates yourself, and the Dutch tech lead makes sure the team works in your planning and tools from the first sprint.
- **Which roles can I add to my team?**
  A Helios Benelux team can include a business analyst, UI/UX designer, technical architect, backend, frontend and full-stack developers, testers, DevOps engineers and mobile developers. You decide the mix and the size, and scale up or down per sprint as your needs change.
- **Does the team work remotely, on site or both?**
  Helios Benelux works remotely, on site or in a hybrid set-up, depending on what the project needs. The development team usually works remotely; the Dutch technical architect and project manager come over for kick-offs, workshops and meetings, and are available throughout the working day.
- **Which sectors does Helios Benelux work for?**
  Helios Benelux and the Helios group have built software for healthcare, manufacturing, construction, mobility and logistics, retail and e-commerce, IT and communication, education, insurance, fintech and staffing, among others. The case studies under Our work show per sector what was built and with which technology.

### Services (overview)

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/diensten | https://www.heliosbenelux.nl/en/services |
| Primary query | software ontwikkeling uitbesteden diensten | software development outsourcing services |
| Title tag | Vier manieren om met ons te werken | Helios Benelux | Four ways to work with us | Helios Benelux |
| Meta description | Team op afstand, technisch advies, AI en data, en modernisering: de diensten van Helios Benelux, altijd met een Nederlandse tech lead. | Remote team, technical advice, AI and data, and modernisation: the services of Helios Benelux, always with a Dutch tech lead. |
| H1 | Vier manieren om met ons te werken | Four ways to work with us |
| H1 keywords (orange) | Vier manieren | Four ways |
| Schema | BreadcrumbList | BreadcrumbList |

**Nederlands**

- **servicePages**:
  - **title**: Vier manieren om met ons te werken
  - **titleAccent**: Vier manieren
  - **description**: Team op afstand, technisch advies, AI en data, en modernisering: de diensten van Helios Benelux, altijd met een Nederlandse tech lead.
  - **lead**: Van een compleet engineeringteam tot een architect die meedenkt. Combineer de diensten zoals het bij jouw organisatie past.
  - **more**: Meer over {service}
  - **view**: Bekijk de dienst
  - **benefitsTitle**: Wat je ervan merkt
  - **benefitsLead**: Wat er voor jou verandert zodra het team meedraait.
  - **includesTitle**: Wat we doen
  - **workTitle**: Werk dat hierbij past
  - **othersTitle**: Andere diensten
  - **othersLead**: Elke dienst werkt op zichzelf, maar de meeste klanten combineren er twee of meer.
  - **ctaTitle**: Benieuwd wat dit voor jou kan betekenen?
  - **ctaBody**: Plan een vrijblijvend gesprek met een van onze architecten. We reageren binnen één werkdag.
  - **items**:
    - **team**:
      - **description**: Stel je eigen remote engineeringteam samen, aangestuurd door een Nederlandse tech lead. Developers, testers en designers die binnen 3 weken starten.
      - **intro**: Je kiest de mensen, wij zorgen dat het team draait. Een Nederlandse technisch architect en projectmanager bewaakt kwaliteit, planning en communicatie, zodat jij je op je product kunt richten.
      - **benefits**:
        - Jij kiest de engineers
          - **body**: Je spreekt de kandidaten zelf en bepaalt wie er in je team komt.
        - Werkt in jouw ritme
          - **body**: Het team draait mee in jouw sprints, stand-ups en tools.
        - Flexibel opschalen
          - **body**: Meer capaciteit nodig, of juist minder? Je schaalt per sprint op of af.
    - **advice**:
      - **description**: Technisch advies van ervaren architecten: architectuur, cloud, DevOps en CI/CD. Sneller naar de markt en lagere IT-kosten, zonder een heel team.
      - **intro**: Soms heb je geen team nodig, maar wel iemand die de juiste technische keuzes met je maakt. Onze architecten kijken naar je product, je kosten en je planning, en geven advies dat je direct kunt uitvoeren.
      - **benefits**:
        - Architectuur die meegroeit
          - **body**: Van monoliet naar services, of juist bewust eenvoudig: we kiezen wat past bij je fase.
        - Lagere IT-kosten
          - **body**: Backend-as-a-Service en low-code waar het kan, maatwerk waar het moet.
        - Sneller opleveren
          - **body**: DevOps en CI/CD, zodat nieuwe versies vaker en veiliger live gaan.
    - **ai**:
      - **description**: AI en data die meetbaar iets opleveren: datamodellen, Power BI-dashboards en dataplatforms in Azure. Met AVG, NIS2 en de AI-verordening vanaf het ontwerp.
      - **intro**: AI levert pas iets op als de data eronder klopt. We beginnen bij je vraag en je data, en bouwen van daaruit dashboards, dataplatforms en AI-toepassingen die meetbaar iets opleveren.
      - **benefits**:
        - Eerst de databasis
          - **body**: Datamodellen en een dataplatform in Azure, van IoT-data tot realtime inzicht.
        - Inzicht voor iedereen
          - **body**: Power BI-dashboards die je team elke dag gebruikt.
        - Verantwoord vanaf het ontwerp
          - **body**: AVG, NIS2 en de AI-verordening nemen we vanaf de eerste schets mee.
    - **modernisation**:
      - **description**: Verouderde software stap voor stap moderniseren en naar de cloud brengen, zonder big bang en zonder stilstand. Met een plan op basis van je bestaande landschap.
      - **intro**: Een complete herbouw klinkt overzichtelijk, maar is zelden de snelste route. We moderniseren stap voor stap: nieuwe onderdelen naast het oude systeem, tot het oude systeem uitgefaseerd kan worden.
      - **benefits**:
        - Geen stilstand
          - **body**: Je bedrijf blijft draaien terwijl we onderdeel voor onderdeel vervangen.
        - Plan op maat
          - **body**: We beginnen bij je bestaande landschap en maken een migratieplan met duidelijke stappen.
        - Veilig naar de cloud
          - **body**: Geautomatiseerd testen en uitrollen, zodat elke stap veilig live gaat.

**English**

- **servicePages**:
  - **title**: Four ways to work with us
  - **titleAccent**: Four ways
  - **description**: Remote team, technical advice, AI and data, and modernisation: the services of Helios Benelux, always with a Dutch tech lead.
  - **lead**: From a complete engineering team to an architect who thinks along with you. Combine the services in the way that suits your organisation.
  - **more**: More about {service}
  - **view**: View the service
  - **benefitsTitle**: What you will notice
  - **benefitsLead**: What changes for you once the team is up and running.
  - **includesTitle**: What we do
  - **workTitle**: Related work
  - **othersTitle**: Other services
  - **othersLead**: Each service works on its own, but most clients combine two or more.
  - **ctaTitle**: Curious what this could mean for you?
  - **ctaBody**: Book a no-obligation call with one of our architects. We reply within one working day.
  - **items**:
    - **team**:
      - **description**: Put together your own remote engineering team, led by a Dutch tech lead. Developers, testers and designers who start within 3 weeks.
      - **intro**: You choose the people, we make sure the team runs. A Dutch technical architect and project manager look after quality, planning and communication, so you can focus on your product.
      - **benefits**:
        - You choose the engineers
          - **body**: You talk to the candidates yourself and decide who joins your team.
        - Works at your pace
          - **body**: The team joins your sprints, stand-ups and tools.
        - Flexible scaling
          - **body**: Need more capacity, or less? You scale up or down per sprint.
    - **advice**:
      - **description**: Technical advice from experienced architects: architecture, cloud, DevOps and CI/CD. Faster to market and lower IT costs, without needing a whole team.
      - **intro**: Sometimes you do not need a team, but someone who makes the right technical choices with you. Our architects look at your product, your costs and your planning, and give advice you can act on straight away.
      - **benefits**:
        - Architecture that grows with you
          - **body**: From monolith to services, or deliberately simple: we choose what fits your stage.
        - Lower IT costs
          - **body**: Backend-as-a-Service and low-code where possible, custom work where needed.
        - Ship faster
          - **body**: DevOps and CI/CD, so new versions go live more often and more safely.
    - **ai**:
      - **description**: AI and data that deliver measurable results: data models, Power BI and data platforms in Azure. With GDPR, NIS2 and the AI Act built in from the start.
      - **intro**: AI only pays off when the data underneath is right. We start from your question and your data, and build dashboards, data platforms and AI applications that deliver measurable results.
      - **benefits**:
        - Data foundation first
          - **body**: Data models and a data platform in Azure, from IoT data to real-time insight.
        - Insight for everyone
          - **body**: Power BI dashboards your team uses every day.
        - Responsible by design
          - **body**: GDPR, NIS2 and the AI Act are part of the very first sketch.
    - **modernisation**:
      - **description**: Modernise legacy software and move it to the cloud step by step, without a big bang and without downtime. With a plan based on your existing landscape.
      - **intro**: A complete rebuild sounds tidy, but is rarely the fastest route. We modernise step by step: new components alongside the old system, until the old system can be retired.
      - **benefits**:
        - No downtime
          - **body**: Your business keeps running while we replace one part at a time.
        - A plan that fits
          - **body**: We start from your existing landscape and make a migration plan with clear steps.
        - Safely to the cloud
          - **body**: Automated testing and rollout, so every step goes live safely.

### Service: Remote team

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/diensten/team-op-afstand | https://www.heliosbenelux.nl/en/services/remote-team |
| Title tag | Team op afstand | Helios Benelux | Remote team | Helios Benelux |
| Meta description | Stel je eigen remote engineeringteam samen, aangestuurd door een Nederlandse tech lead. Developers, testers en designers die binnen 3 weken starten. | Put together your own remote engineering team, led by a Dutch tech lead. Developers, testers and designers who start within 3 weeks. |
| H1 | Team op afstand | Remote team |
| H1 keywords (orange) | (automatic: whole title) | (automatic: whole title) |
| Schema | Service, FAQPage, BreadcrumbList | Service, FAQPage, BreadcrumbList |

**Nederlands**

- **card**:
  - **key**: team
  - **title**: Team op afstand
  - **lead**: Developers, testers en designers die jij kiest, aangestuurd door een Nederlandse tech lead. Ze draaien mee in jouw sprints en tools.
  - **points**:
    - Zelf de samenstelling bepalen
    - Op- en afschalen per sprint
    - Eén Nederlands aanspreekpunt
  - **cta**: Stel je team samen
  - **mock**:
    - **title**: Jouw team
    - **rows**:
      - Tech lead (NL)
      - 2 × Backend-developer
      - 1 × Frontend-developer
      - 1 × Tester
    - **note**: Start binnen 3 weken
- **page**:
  - **description**: Stel je eigen remote engineeringteam samen, aangestuurd door een Nederlandse tech lead. Developers, testers en designers die binnen 3 weken starten.
  - **intro**: Je kiest de mensen, wij zorgen dat het team draait. Een Nederlandse technisch architect en projectmanager bewaakt kwaliteit, planning en communicatie, zodat jij je op je product kunt richten.
  - **benefits**:
    - Jij kiest de engineers
      - **body**: Je spreekt de kandidaten zelf en bepaalt wie er in je team komt.
    - Werkt in jouw ritme
      - **body**: Het team draait mee in jouw sprints, stand-ups en tools.
    - Flexibel opschalen
      - **body**: Meer capaciteit nodig, of juist minder? Je schaalt per sprint op of af.

**English**

- **card**:
  - **key**: team
  - **title**: Remote team
  - **lead**: Developers, testers and designers you choose, led by a Dutch tech lead. They join your sprints and work in your tools.
  - **points**:
    - You decide the line-up
    - Scale up or down per sprint
    - One Dutch point of contact
  - **cta**: Build your team
  - **mock**:
    - **title**: Your team
    - **rows**:
      - Tech lead (NL)
      - 2 × Backend developer
      - 1 × Frontend developer
      - 1 × Tester
    - **note**: Starts within 3 weeks
- **page**:
  - **description**: Put together your own remote engineering team, led by a Dutch tech lead. Developers, testers and designers who start within 3 weeks.
  - **intro**: You choose the people, we make sure the team runs. A Dutch technical architect and project manager look after quality, planning and communication, so you can focus on your product.
  - **benefits**:
    - You choose the engineers
      - **body**: You talk to the candidates yourself and decide who joins your team.
    - Works at your pace
      - **body**: The team joins your sprints, stand-ups and tools.
    - Flexible scaling
      - **body**: Need more capacity, or less? You scale up or down per sprint.

**Veelgestelde vragen** (FAQPage)

- **Wat is een team op afstand van Helios Benelux?**
  Een team op afstand van Helios Benelux is een remote engineeringteam van developers, testers en designers dat jij samenstelt, aangestuurd door een Nederlandse technisch architect en projectmanager. Het team werkt mee in jouw sprints, stand-ups en tools, alsof het je eigen afdeling is.
- **Wat is het verschil met gewone detachering of freelancers?**
  Bij detachering of freelancers stuur je zelf iedere persoon aan. Bij een team op afstand van Helios Benelux blijft de Nederlandse tech lead verantwoordelijk voor kwaliteit, planning en communicatie, en wordt het team als geheel geleverd en vervangen. Jij houdt de regie over het product zonder het dagelijkse teammanagement.
- **Hoe snel is een team op afstand inzetbaar?**
  Een team op afstand van Helios Benelux kan binnen 3 weken starten. Je kiest de rollen, ontvangt profielen, spreekt de kandidaten en het team begint aan de eerste sprint met de Nederlandse tech lead als vast aanspreekpunt.
- **Werkt het team in mijn tools en processen?**
  Ja. Een team op afstand van Helios Benelux werkt in jouw tools, zoals je ticketsysteem, repository en chat, en volgt jouw sprintritme en definitie van klaar. De Nederlandse tech lead zorgt dat afspraken, codestandaarden en rapportage aansluiten bij hoe jouw organisatie werkt.

**Frequently asked questions** (FAQPage)

- **What is a Helios Benelux remote team?**
  A Helios Benelux remote team is a remote engineering team of developers, testers and designers that you put together, led by a Dutch technical architect and project manager. The team works in your sprints, stand-ups and tools, as if it were your own department.
- **How is this different from staff augmentation or freelancers?**
  With staff augmentation or freelancers you manage every person yourself. With a Helios Benelux remote team, the Dutch tech lead stays responsible for quality, planning and communication, and the team is delivered and replaced as a whole. You keep control of the product without the day-to-day team management.
- **How quickly can a remote team start?**
  A Helios Benelux remote team can start within 3 weeks. You choose the roles, receive profiles, interview the candidates, and the team begins its first sprint with the Dutch tech lead as your fixed point of contact.
- **Does the team work in my tools and processes?**
  Yes. A Helios Benelux remote team works in your tools, such as your ticketing system, repository and chat, and follows your sprint rhythm and definition of done. The Dutch tech lead makes sure agreements, coding standards and reporting fit the way your organisation works.

### Service: Technical advice

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/diensten/technisch-advies | https://www.heliosbenelux.nl/en/services/technical-advice |
| Title tag | Technisch advies | Helios Benelux | Technical advice | Helios Benelux |
| Meta description | Technisch advies van ervaren architecten: architectuur, cloud, DevOps en CI/CD. Sneller naar de markt en lagere IT-kosten, zonder een heel team. | Technical advice from experienced architects: architecture, cloud, DevOps and CI/CD. Faster to market and lower IT costs, without needing a whole team. |
| H1 | Technisch advies | Technical advice |
| H1 keywords (orange) | (automatic: whole title) | (automatic: whole title) |
| Schema | Service, FAQPage, BreadcrumbList | Service, FAQPage, BreadcrumbList |

**Nederlands**

- **card**:
  - **key**: advice
  - **title**: Technisch advies
  - **lead**: Geen team nodig, wel een architect die meedenkt? We helpen je sneller naar de markt of naar lagere IT-kosten.
  - **points**:
    - Backend-as-a-Service en low-code waar het past
    - Van monoliet naar serverless en microservices
    - DevOps en CI/CD voor je product
  - **cta**: Vraag technisch advies
  - **mock**:
    - **title**: Architectuur
    - **rows**:
      - API-gateway
      - Orders
      - Betalingen
      - Klanten
    - **note**: Monoliet opgesplitst in services
- **page**:
  - **description**: Technisch advies van ervaren architecten: architectuur, cloud, DevOps en CI/CD. Sneller naar de markt en lagere IT-kosten, zonder een heel team.
  - **intro**: Soms heb je geen team nodig, maar wel iemand die de juiste technische keuzes met je maakt. Onze architecten kijken naar je product, je kosten en je planning, en geven advies dat je direct kunt uitvoeren.
  - **benefits**:
    - Architectuur die meegroeit
      - **body**: Van monoliet naar services, of juist bewust eenvoudig: we kiezen wat past bij je fase.
    - Lagere IT-kosten
      - **body**: Backend-as-a-Service en low-code waar het kan, maatwerk waar het moet.
    - Sneller opleveren
      - **body**: DevOps en CI/CD, zodat nieuwe versies vaker en veiliger live gaan.

**English**

- **card**:
  - **key**: advice
  - **title**: Technical advice
  - **lead**: No team needed, but an architect who thinks with you? We help you get to market faster or cut your IT costs.
  - **points**:
    - Backend-as-a-Service and low-code where it fits
    - From monolith to serverless and microservices
    - DevOps and CI/CD for your product
  - **cta**: Ask for technical advice
  - **mock**:
    - **title**: Architecture
    - **rows**:
      - API gateway
      - Orders
      - Payments
      - Customers
    - **note**: Monolith split into services
- **page**:
  - **description**: Technical advice from experienced architects: architecture, cloud, DevOps and CI/CD. Faster to market and lower IT costs, without needing a whole team.
  - **intro**: Sometimes you do not need a team, but someone who makes the right technical choices with you. Our architects look at your product, your costs and your planning, and give advice you can act on straight away.
  - **benefits**:
    - Architecture that grows with you
      - **body**: From monolith to services, or deliberately simple: we choose what fits your stage.
    - Lower IT costs
      - **body**: Backend-as-a-Service and low-code where possible, custom work where needed.
    - Ship faster
      - **body**: DevOps and CI/CD, so new versions go live more often and more safely.

**Veelgestelde vragen** (FAQPage)

- **Wanneer heb ik technisch advies nodig in plaats van een team?**
  Technisch advies van Helios Benelux past wanneer je vooral de juiste keuzes wilt maken: een architectuur voor een nieuw product, een plan om IT-kosten te verlagen of een route naar de cloud. Een ervaren architect kijkt naar je product, kosten en planning en geeft advies dat je eigen team direct kan uitvoeren.
- **Hoe helpt Helios Benelux om sneller naar de markt te gaan?**
  Helios Benelux versnelt de go-to-market met Backend-as-a-Service, low-code en no-code waar dat verantwoord is, en met integraties met bestaande tools en platforms van derden. Zo bouw je alleen maatwerk waar het je product onderscheidt, en blijft de oplossing schaalbaar.
- **Hoe verlaagt Helios Benelux IT-kosten?**
  Helios Benelux verlaagt IT-kosten door monolithische applicaties waar zinvol om te zetten naar serverless of microservices, door DevOps-diensten in te richten en door CI/CD voor je platform of product te implementeren. Daardoor betaal je voor wat je gebruikt en gaan nieuwe versies vaker en veiliger live.
- **Wat is CI/CD en waarom is het belangrijk?**
  CI/CD (continuous integration en continuous delivery) betekent dat elke codewijziging automatisch wordt gebouwd, getest en klaargezet voor livegang. Helios Benelux richt CI/CD in zodat releases kleiner, vaker en voorspelbaarder worden, fouten eerder opvallen en je team minder tijd kwijt is aan handmatig uitrollen.

**Frequently asked questions** (FAQPage)

- **When do I need technical advice rather than a team?**
  Helios Benelux technical advice fits when you mainly need to make the right choices: an architecture for a new product, a plan to cut IT costs or a route to the cloud. An experienced architect looks at your product, costs and planning, and gives advice your own team can act on straight away.
- **How does Helios Benelux help you get to market faster?**
  Helios Benelux speeds up go-to-market with Backend-as-a-Service, low-code and no-code where that is responsible, and with integrations with existing third-party tools and platforms. That way you only build custom software where it sets your product apart, and the solution stays scalable.
- **How does Helios Benelux reduce IT costs?**
  Helios Benelux reduces IT costs by moving monolithic applications to serverless or microservices where it makes sense, by setting up DevOps services and by implementing CI/CD for your platform or product. You pay for what you use, and new versions go live more often and more safely.
- **What is CI/CD and why does it matter?**
  CI/CD (continuous integration and continuous delivery) means every code change is automatically built, tested and prepared for release. Helios Benelux sets up CI/CD so releases become smaller, more frequent and more predictable, errors surface earlier and your team spends less time on manual deployments.

### Service: AI and data

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/diensten/ai-en-data | https://www.heliosbenelux.nl/en/services/ai-and-data |
| Title tag | AI en data | Helios Benelux | AI and data | Helios Benelux |
| Meta description | AI en data die meetbaar iets opleveren: datamodellen, Power BI-dashboards en dataplatforms in Azure. Met AVG, NIS2 en de AI-verordening vanaf het ontwerp. | AI and data that deliver measurable results: data models, Power BI and data platforms in Azure. With GDPR, NIS2 and the AI Act built in from the start. |
| H1 | AI en data | AI and data |
| H1 keywords (orange) | (automatic: whole title) | (automatic: whole title) |
| Schema | Service, FAQPage, BreadcrumbList | Service, FAQPage, BreadcrumbList |

**Nederlands**

- **card**:
  - **key**: ai
  - **title**: AI en data
  - **lead**: We zetten AI in waar het meetbaar iets oplevert, en bouwen de databasis die daarvoor nodig is. AVG, NIS2 en de AI-verordening nemen we vanaf het ontwerp mee.
  - **points**:
    - Datamodellen en Power BI-dashboards
    - AI-ondersteund ontwikkelen met menselijke review
    - Dataplatforms in Azure, van IoT-data tot realtime inzicht
  - **cta**: Bespreek je AI- of datavraag
  - **mock**:
    - **title**: Vraag het je data
    - **rows**:
      - Wat was de omzet per regio in Q3?
      - Noord
      - Midden
      - Zuid
    - **note**: Antwoord op basis van je eigen data
- **page**:
  - **description**: AI en data die meetbaar iets opleveren: datamodellen, Power BI-dashboards en dataplatforms in Azure. Met AVG, NIS2 en de AI-verordening vanaf het ontwerp.
  - **intro**: AI levert pas iets op als de data eronder klopt. We beginnen bij je vraag en je data, en bouwen van daaruit dashboards, dataplatforms en AI-toepassingen die meetbaar iets opleveren.
  - **benefits**:
    - Eerst de databasis
      - **body**: Datamodellen en een dataplatform in Azure, van IoT-data tot realtime inzicht.
    - Inzicht voor iedereen
      - **body**: Power BI-dashboards die je team elke dag gebruikt.
    - Verantwoord vanaf het ontwerp
      - **body**: AVG, NIS2 en de AI-verordening nemen we vanaf de eerste schets mee.

**English**

- **card**:
  - **key**: ai
  - **title**: AI and data
  - **lead**: We use AI where it delivers a measurable result, and build the data foundation it needs. GDPR, NIS2 and the AI Act are built in from the design stage.
  - **points**:
    - Data models and Power BI dashboards
    - AI-assisted engineering with human review
    - Data platforms on Azure, from IoT data to real-time insight
  - **cta**: Discuss your AI or data question
  - **mock**:
    - **title**: Ask your data
    - **rows**:
      - What was revenue per region in Q3?
      - North
      - Central
      - South
    - **note**: Answered from your own data
- **page**:
  - **description**: AI and data that deliver measurable results: data models, Power BI and data platforms in Azure. With GDPR, NIS2 and the AI Act built in from the start.
  - **intro**: AI only pays off when the data underneath is right. We start from your question and your data, and build dashboards, data platforms and AI applications that deliver measurable results.
  - **benefits**:
    - Data foundation first
      - **body**: Data models and a data platform in Azure, from IoT data to real-time insight.
    - Insight for everyone
      - **body**: Power BI dashboards your team uses every day.
    - Responsible by design
      - **body**: GDPR, NIS2 and the AI Act are part of the very first sketch.

**Veelgestelde vragen** (FAQPage)

- **Waar begin ik als ik AI in mijn bedrijf wil inzetten?**
  Helios Benelux begint bij je vraag en je data, niet bij het model. Eerst bepalen we welk besluit of proces beter moet, daarna of de data daarvoor klopt en bereikbaar is. Pas als die basis staat, bouwen we dashboards, dataplatforms of AI-toepassingen die meetbaar iets opleveren.
- **Welke data- en AI-oplossingen bouwt Helios Benelux?**
  Helios Benelux bouwt datamodellen en dataplatforms in Azure, Power BI-dashboards voor dagelijks gebruik en AI-toepassingen zoals voorspellend onderhoud, computer vision en rijgedragsanalyse. De cases laten onder meer realtime Power BI-dashboards voor liftonderhoud en IoT- en AI-software voor CNC-machines zien.
- **Hoe gaat Helios Benelux om met AVG, NIS2 en de AI-verordening?**
  Helios Benelux neemt privacy en regelgeving vanaf het ontwerp mee. Dat betekent dataminimalisatie en duidelijke toegangsrechten onder de AVG, aandacht voor beveiliging en logging in lijn met NIS2, en documentatie en menselijk toezicht voor AI-toepassingen zoals de Europese AI-verordening vraagt.
- **Wat is het voordeel van Power BI-dashboards?**
  Power BI-dashboards brengen data uit verschillende systemen samen in één actueel overzicht dat je team zelf kan filteren en delen. Helios Benelux ontwerpt de datamodellen eronder, zodat de cijfers kloppen, snel laden en iedereen met dezelfde definities werkt, van management tot de werkvloer.

**Frequently asked questions** (FAQPage)

- **Where do I start if I want to use AI in my business?**
  Helios Benelux starts with your question and your data, not with the model. First we decide which decision or process needs to improve, then whether the data for it is right and accessible. Only when that foundation is in place do we build dashboards, data platforms or AI solutions with measurable results.
- **Which data and AI solutions does Helios Benelux build?**
  Helios Benelux builds data models and data platforms in Azure, Power BI dashboards for daily use and AI solutions such as predictive maintenance, computer vision and driver behaviour analysis. The case studies include real-time Power BI dashboards for lift maintenance and IoT and AI software for CNC machines.
- **How does Helios Benelux handle GDPR, NIS2 and the EU AI Act?**
  Helios Benelux builds privacy and regulation in from the design stage. That means data minimisation and clear access rights under the GDPR, attention to security and logging in line with NIS2, and documentation and human oversight for AI solutions as the EU AI Act requires.
- **What are the benefits of Power BI dashboards?**
  Power BI dashboards bring data from different systems together in one up-to-date view that your team can filter and share themselves. Helios Benelux designs the data models underneath, so the figures are right, load quickly and everyone works with the same definitions, from management to the shop floor.

### Service: Modernisation and cloud

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/diensten/modernisering | https://www.heliosbenelux.nl/en/services/modernisation |
| Title tag | Modernisering en cloud | Helios Benelux | Modernisation and cloud | Helios Benelux |
| Meta description | Verouderde software stap voor stap moderniseren en naar de cloud brengen, zonder big bang en zonder stilstand. Met een plan op basis van je bestaande landschap. | Modernise legacy software and move it to the cloud step by step, without a big bang and without downtime. With a plan based on your existing landscape. |
| H1 | Modernisering en cloud | Modernisation and cloud |
| H1 keywords (orange) | (automatic: whole title) | (automatic: whole title) |
| Schema | Service, FAQPage, BreadcrumbList | Service, FAQPage, BreadcrumbList |

**Nederlands**

- **card**:
  - **key**: modernisation
  - **title**: Modernisering en cloud
  - **lead**: Verouderde software remt je groei? We vervangen het stap voor stap, zodat je bedrijf gewoon doordraait.
  - **points**:
    - Plan op basis van je bestaande landschap
    - Nieuwe onderdelen naast het oude systeem
    - Testen en uitrollen geautomatiseerd
  - **cta**: Plan een moderniseringsgesprek
  - **mock**:
    - **title**: Migratieplan
    - **rows**:
      - Inventarisatie
      - API-laag
      - Eerste module in de cloud
      - Oud systeem uitgefaseerd
    - **note**: Zonder stilstand
- **page**:
  - **description**: Verouderde software stap voor stap moderniseren en naar de cloud brengen, zonder big bang en zonder stilstand. Met een plan op basis van je bestaande landschap.
  - **intro**: Een complete herbouw klinkt overzichtelijk, maar is zelden de snelste route. We moderniseren stap voor stap: nieuwe onderdelen naast het oude systeem, tot het oude systeem uitgefaseerd kan worden.
  - **benefits**:
    - Geen stilstand
      - **body**: Je bedrijf blijft draaien terwijl we onderdeel voor onderdeel vervangen.
    - Plan op maat
      - **body**: We beginnen bij je bestaande landschap en maken een migratieplan met duidelijke stappen.
    - Veilig naar de cloud
      - **body**: Geautomatiseerd testen en uitrollen, zodat elke stap veilig live gaat.

**English**

- **card**:
  - **key**: modernisation
  - **title**: Modernisation and cloud
  - **lead**: Legacy software holding back growth? We replace it step by step, so your business keeps running.
  - **points**:
    - A plan based on your existing landscape
    - New components alongside the old system
    - Automated testing and deployment
  - **cta**: Book a modernisation call
  - **mock**:
    - **title**: Migration plan
    - **rows**:
      - Inventory
      - API layer
      - First module in the cloud
      - Old system retired
    - **note**: No downtime
- **page**:
  - **description**: Modernise legacy software and move it to the cloud step by step, without a big bang and without downtime. With a plan based on your existing landscape.
  - **intro**: A complete rebuild sounds tidy, but is rarely the fastest route. We modernise step by step: new components alongside the old system, until the old system can be retired.
  - **benefits**:
    - No downtime
      - **body**: Your business keeps running while we replace one part at a time.
    - A plan that fits
      - **body**: We start from your existing landscape and make a migration plan with clear steps.
    - Safely to the cloud
      - **body**: Automated testing and rollout, so every step goes live safely.

**Veelgestelde vragen** (FAQPage)

- **Hoe moderniseer je verouderde software zonder stilstand?**
  Helios Benelux moderniseert stap voor stap: nieuwe onderdelen worden naast het bestaande systeem gebouwd en nemen functies één voor één over, tot het oude systeem uitgefaseerd kan worden. Zo blijft je bedrijf draaien en gaat elke stap met geautomatiseerd testen en uitrollen veilig live.
- **Waarom geen complete herbouw in één keer?**
  Een complete herbouw in één keer (big bang) duurt lang, levert pas aan het eind iets op en brengt veel risico mee. Helios Benelux kiest daarom voor gefaseerde modernisering met een migratieplan op basis van je bestaande landschap, zodat je eerder resultaat ziet en risico's klein blijven.
- **Kan Helios Benelux mijn applicatie naar de cloud brengen?**
  Ja. Helios Benelux brengt applicaties naar de cloud, bijvoorbeeld door een on-premise systeem om te bouwen tot een multi-tenant SaaS-platform, zoals bij een Nederlands detacheringsbureau. Waar het past, zetten we monolithische software om naar services of serverless, met CI/CD voor veilige releases.
- **Waar begint een moderniseringstraject?**
  Een moderniseringstraject bij Helios Benelux begint met een inventarisatie van je huidige landschap: welke systemen, koppelingen en data er zijn, en wat het meeste oplevert om als eerste te vervangen. Daarna volgt een migratieplan met duidelijke stappen, prioriteiten en mijlpalen.

**Frequently asked questions** (FAQPage)

- **How do you modernise legacy software without downtime?**
  Helios Benelux modernises step by step: new components are built alongside the existing system and take over functions one by one, until the old system can be retired. Your business keeps running, and every step goes live safely with automated testing and deployment.
- **Why not rebuild everything in one go?**
  Rebuilding everything in one go (a big bang) takes a long time, only delivers at the end and carries a lot of risk. Helios Benelux therefore chooses phased modernisation with a migration plan based on your existing landscape, so you see results sooner and risks stay small.
- **Can Helios Benelux move my application to the cloud?**
  Yes. Helios Benelux moves applications to the cloud, for example by rebuilding an on-premise system as a multi-tenant SaaS platform, as it did for a Dutch staffing consultancy. Where it fits, we move monolithic software to services or serverless, with CI/CD for safe releases.
- **Where does a modernisation project start?**
  A Helios Benelux modernisation project starts with an inventory of your current landscape: which systems, integrations and data exist, and what pays off most to replace first. That is followed by a migration plan with clear steps, priorities and milestones.

### How we work (Werkwijze)

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/werkwijze | https://www.heliosbenelux.nl/en/approach |
| Primary query | hybride ontwikkelteam Nederlandse tech lead | hybrid development team Dutch tech lead |
| Title tag | Nederlandse regie, een team op afstand | Helios Benelux | Dutch leadership, a remote team | Helios Benelux |
| Meta description | Zo werkt Helios Benelux: een Nederlandse technisch architect en projectmanager met een remote engineeringteam dat jij samenstelt. Binnen 3 weken van start. | How Helios Benelux works: a Dutch technical architect and project manager with a remote engineering team you put together. Started within 3 weeks. |
| H1 | Nederlandse regie, een team op afstand | Dutch leadership, a remote team |
| H1 keywords (orange) | Nederlandse regie | Dutch leadership |
| Schema | FAQPage, BreadcrumbList | FAQPage, BreadcrumbList |

**Nederlands**

- **approachPage**:
  - **title**: Nederlandse regie, een team op afstand
  - **titleAccent**: Nederlandse regie
  - **description**: Zo werkt Helios Benelux: een Nederlandse technisch architect en projectmanager met een remote engineeringteam dat jij samenstelt. Binnen 3 weken van start.
  - **lead**: Uitbesteden loopt vaak mis op communicatie, cultuur en kwaliteit. Daarom staat er bij ons altijd een Nederlandse tech lead tussen jou en het team.
  - **modelTitle**: Het hybride model
  - **moreTitle**: Meer over onze werkwijze
  - **moreLead**: Drie pagina's die dieper ingaan op hoe we samenwerken.
- **hybrid**:
  - **title**: Nederlandse regie, een team op afstand
  - **lead**: Uitbesteden loopt vaak mis op communicatie, cultuur en kwaliteit. Daarom staat er bij ons altijd een Nederlandse technisch architect en projectmanager tussen jou en het team.
  - **points**:
    - Nederlandse architect en projectmanager
      - **body**: Je vaste aanspreekpunt. Bewaakt architectuur, kwaliteit en planning, en spreekt jouw taal.
    - Een team op afstand, samengesteld door jou
      - **body**: Developers, testers en designers die je zelf kiest. Ze werken in jouw tools en in jouw sprints.
    - Binnen 3 weken van start
      - **body**: Na de kennismaking stellen we het team aan je voor. Klikt het, dan gaat het team binnen drie weken aan de slag.
  - **diagramLead**: Jij
  - **diagramMiddle**: Nederlandse tech lead
  - **diagramTeam**: Jouw team op afstand
  - **cta**: Plan een kennismaking

**English**

- **approachPage**:
  - **title**: Dutch leadership, a remote team
  - **titleAccent**: Dutch leadership
  - **description**: How Helios Benelux works: a Dutch technical architect and project manager with a remote engineering team you put together. Started within 3 weeks.
  - **lead**: Outsourcing often fails on communication, culture and quality. That is why a Dutch tech lead always sits between you and the team.
  - **modelTitle**: The hybrid model
  - **moreTitle**: More about how we work
  - **moreLead**: Three pages that go deeper into how we work together.
- **hybrid**:
  - **title**: Dutch leadership, a remote team
  - **lead**: Outsourcing often fails on communication, culture and quality. That is why a Dutch technical architect and project manager always sit between you and the team.
  - **points**:
    - Dutch architect and project manager
      - **body**: Your fixed point of contact. Owns architecture, quality and planning, and speaks your language.
    - A remote team, put together by you
      - **body**: Developers, testers and designers you choose yourself. They work in your tools and your sprints.
    - Started within 3 weeks
      - **body**: After the first meeting we introduce the team. If it clicks, the team starts within three weeks.
  - **diagramLead**: You
  - **diagramMiddle**: Dutch tech lead
  - **diagramTeam**: Your remote team
  - **cta**: Book an introduction

**Veelgestelde vragen** (FAQPage)

- **Waarom loopt uitbesteden van software-ontwikkeling vaak mis?**
  Uitbesteden loopt meestal mis op communicatie, cultuur en kwaliteit: onduidelijke verwachtingen, andere werkgewoonten en te laat zicht op problemen. Helios Benelux lost dat op met een Nederlandse technisch architect en projectmanager die tussen jou en het remote team staan en verantwoordelijk zijn voor planning, kwaliteit en communicatie.
- **Wat doet de Nederlandse tech lead precies?**
  De Nederlandse tech lead van Helios Benelux vertaalt je doelen naar werk voor het team, bewaakt de architectuur en de codekwaliteit, plant de sprints en rapporteert de voortgang. Hij of zij is je vaste aanspreekpunt, in je eigen taal en tijdzone, en grijpt in voordat kleine problemen groot worden.
- **Hoe kies ik de mensen in mijn team?**
  Bij Helios Benelux stel je zelf je team samen: je kiest de rollen, het aantal en de vaardigheden, ontvangt profielen en spreekt de kandidaten voordat ze starten. Met de teambouwer op de site zie je direct wat een samenstelling inhoudt. Een team kan binnen 3 weken beginnen.
- **Kan ik het team later uitbreiden of verkleinen?**
  Ja. Een team van Helios Benelux schaal je per sprint op of af. Meer capaciteit voor een release, een extra tester of juist tijdelijk minder mensen: de Nederlandse tech lead regelt de wissel, zodat de kennis in het team blijft en je planning doorloopt.

**Frequently asked questions** (FAQPage)

- **Why does outsourcing software development often go wrong?**
  Outsourcing usually goes wrong on communication, culture and quality: unclear expectations, different working habits and seeing problems too late. Helios Benelux solves this with a Dutch technical architect and project manager who sit between you and the remote team and are responsible for planning, quality and communication.
- **What exactly does the Dutch tech lead do?**
  The Helios Benelux Dutch tech lead turns your goals into work for the team, guards the architecture and code quality, plans the sprints and reports progress. They are your fixed point of contact, in your own language and time zone, and step in before small problems become big ones.
- **How do I choose the people in my team?**
  At Helios Benelux you put your own team together: you choose the roles, numbers and skills, receive profiles and interview the candidates before they start. The team builder on the site shows straight away what a line-up involves. A team can start within 3 weeks.
- **Can I grow or shrink the team later?**
  Yes. You scale a Helios Benelux team up or down per sprint. More capacity for a release, an extra tester or temporarily fewer people: the Dutch tech lead arranges the change, so knowledge stays in the team and your planning keeps moving.

### Build your team

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/team-samenstellen | https://www.heliosbenelux.nl/en/build-your-team |
| Primary query | IT-team samenstellen | build a remote IT team |
| Title tag | Stel je team samen | Helios Benelux | Build your team | Helios Benelux |
| Meta description | Kies rollen, aantallen en vaardigheden. Je ziet meteen een overzicht van je team en de verwachte startdatum. Een prijsvoorstel volgt na een kort gesprek. | Choose roles, numbers and skills. You see an overview of your team and the expected start date straight away. A price proposal follows after a short call. |
| H1 | Stel je team samen en zie direct wat je krijgt | Put your team together and see what you get |
| H1 keywords (orange) | zie direct | see what you get |
| Schema | BreadcrumbList | BreadcrumbList |

**Nederlands**

- **builderPage**:
  - **title**: Stel je team samen
  - **description**: Kies rollen, aantallen en vaardigheden en zie direct je team en de verwachte startdatum. Een prijsvoorstel volgt na een kort gesprek.
- **builder**:
  - **title**: Stel je team samen en zie direct wat je krijgt
  - **titleAccent**: zie direct
  - **lead**: Kies rollen, aantallen en vaardigheden. Je ziet meteen een overzicht van je team en de verwachte startdatum. Een prijsvoorstel volgt na een kort gesprek.
  - **steps**:
    - Team
    - Planning
    - Gegevens
  - **stepOf**: Stap {n} van {total}
  - **roles**:
    - **ba**: Business analist
    - **ux**: UI/UX-designer
    - **architect**: Technisch architect
    - **backend**: Backend-developer
    - **frontend**: Frontend-developer
    - **fullstack**: Full-stack developer
    - **tester**: Tester
    - **devops**: DevOps-engineer
    - **mobile**: Mobile developer
    - **data**: Data-engineer
  - **role**: Rol
  - **count**: Aantal
  - **skills**: Vaardigheden
  - **skillsPlaceholder**: Bijv. React, Azure, Python
  - **addRole**: Rol toevoegen
  - **remove**: Verwijder deze rol
  - **decrease**: Minder
  - **increase**: Meer
  - **startLabel**: Wanneer wil je starten?
  - **startOptions**:
    - **asap**: Zo snel mogelijk
    - **weeks**: Over 2 tot 3 weken
    - **flexible**: Neem de tijd, ik wil de beste match
  - **modeLabel**: Hoe wil je samenwerken?
  - **modes**:
    - **remote**: Op afstand
    - **onsite**: Op locatie
    - **hybrid**: Hybride
  - **next**: Volgende
  - **back**: Terug
  - **submit**: Verstuur mijn teamaanvraag
  - **summaryTitle**: Jouw team
  - **people**: personen
  - **summaryEmpty**: Kies minstens één rol.
  - **summaryStart**: Verwachte start vanaf
  - **summaryLead**: Plus je Nederlandse technisch architect en projectmanager
  - **priceNote**: Prijs op aanvraag. Je ontvangt een voorstel na een kort kennismakingsgesprek.

**English**

- **builderPage**:
  - **title**: Build your team
  - **description**: Choose roles, numbers and skills and see your team and expected start date straight away. A price proposal follows after a short call.
- **builder**:
  - **title**: Put your team together and see what you get
  - **titleAccent**: see what you get
  - **lead**: Choose roles, numbers and skills. You see an overview of your team and the expected start date straight away. A price proposal follows after a short call.
  - **steps**:
    - Team
    - Planning
    - Details
  - **stepOf**: Step {n} of {total}
  - **roles**:
    - **ba**: Business analyst
    - **ux**: UI/UX designer
    - **architect**: Technical architect
    - **backend**: Backend developer
    - **frontend**: Frontend developer
    - **fullstack**: Full-stack developer
    - **tester**: Tester
    - **devops**: DevOps engineer
    - **mobile**: Mobile developer
    - **data**: Data engineer
  - **role**: Role
  - **count**: Number
  - **skills**: Skills
  - **skillsPlaceholder**: E.g. React, Azure, Python
  - **addRole**: Add a role
  - **remove**: Remove this role
  - **decrease**: Fewer
  - **increase**: More
  - **startLabel**: When do you want to start?
  - **startOptions**:
    - **asap**: As soon as possible
    - **weeks**: In 2 to 3 weeks
    - **flexible**: Take your time, I want the best match
  - **modeLabel**: How do you want to work together?
  - **modes**:
    - **remote**: Remote
    - **onsite**: On site
    - **hybrid**: Hybrid
  - **next**: Next
  - **back**: Back
  - **submit**: Send my team request
  - **summaryTitle**: Your team
  - **people**: people
  - **summaryEmpty**: Choose at least one role.
  - **summaryStart**: Expected start from
  - **summaryLead**: Plus your Dutch technical architect and project manager
  - **priceNote**: Price on request. You receive a proposal after a short introductory call.

### Why it is faster with us

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/waarom-sneller | https://www.heliosbenelux.nl/en/why-faster |
| Title tag | Waarom het bij ons sneller gaat | Helios Benelux | Why it is faster with us | Helios Benelux |
| Meta description | Geen maandenlange selectie en geen tussenpersonen. Wel een team dat binnen drie weken in jouw sprints meedraait, met een Nederlandse tech lead als vast aanspreekpunt. | No months of selection and no middlemen. Just a team that joins your sprints within three weeks, with a Dutch tech lead as your fixed point of contact. |
| H1 | Waarom het bij ons sneller gaat | Why it is faster with us |
| H1 keywords (orange) | sneller | faster |
| Schema | BreadcrumbList | BreadcrumbList |

**Nederlands**

- **fasterPage**:
  - **title**: Waarom het bij ons sneller gaat
  - **titleAccent**: sneller
  - **description**: Van kennismaking tot een team dat binnen 3 weken in jouw sprints meedraait. Zo werkt het, en zo verschilt het van zelf werven of klassiek uitbesteden.
  - **lead**: Geen maandenlange selectie en geen tussenpersonen. Wel een team dat binnen drie weken in jouw sprints meedraait, met een Nederlandse tech lead als vast aanspreekpunt.
  - **gridTitle**: Zes redenen in één oogopslag
  - **gridLead**: Elk blok is één stap die we korter maken dan gebruikelijk: van het eerste gesprek tot opschalen per sprint.
  - **compareTitle**: Vergeleken met de gebruikelijke routes
  - **compareLead**: Indicatief: elke organisatie en elke rol is anders. Dit is wat we in de praktijk zien.
  - **cols**:
    - Zelf werven
    - Klassiek uitbesteden
    - Helios Benelux
  - **rows**:
    - Tijd tot start
      - **values**:
        - Vaak 3 tot 6 maanden
        - 4 tot 8 weken
        - Binnen 3 weken
    - Wie kiest de engineers
      - **values**:
        - Jij, na een lange selectie
        - De leverancier
        - Jij, uit ons voorstel
    - Aanspreekpunt
      - **values**:
        - Je eigen organisatie
        - Een accountmanager
        - Een Nederlandse tech lead
    - Op- en afschalen
      - **values**:
        - Traag en kostbaar
        - Per contractwijziging
        - Per sprint
    - Werkwijze
      - **values**:
        - Jouw tools en ritme
        - Hun tools en proces
        - Jouw tools en sprints
  - **model**: Bekijk het hybride model

**English**

- **fasterPage**:
  - **title**: Why it is faster with us
  - **titleAccent**: faster
  - **description**: From a first meeting to a team working in your sprints within 3 weeks. How it works, and how it differs from hiring yourself or classic outsourcing.
  - **lead**: No months of selection and no middlemen. Just a team that joins your sprints within three weeks, with a Dutch tech lead as your fixed point of contact.
  - **gridTitle**: Six reasons at a glance
  - **gridLead**: Each block is one step we make shorter than usual: from the first conversation to scaling per sprint.
  - **compareTitle**: Compared with the usual routes
  - **compareLead**: Indicative: every organisation and every role is different. This is what we see in practice.
  - **cols**:
    - Hiring yourself
    - Classic outsourcing
    - Helios Benelux
  - **rows**:
    - Time to start
      - **values**:
        - Often 3 to 6 months
        - 4 to 8 weeks
        - Within 3 weeks
    - Who chooses the engineers
      - **values**:
        - You, after a long selection
        - The supplier
        - You, from our proposal
    - Point of contact
      - **values**:
        - Your own organisation
        - An account manager
        - A Dutch tech lead
    - Scaling up or down
      - **values**:
        - Slow and costly
        - Per contract change
        - Per sprint
    - Way of working
      - **values**:
        - Your tools and rhythm
        - Their tools and process
        - Your tools and sprints
  - **model**: See the hybrid model

### Our work (overview)

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk | https://www.heliosbenelux.nl/en/our-work |
| Primary query | software case studies | software development case studies |
| Title tag | Ons werk | Helios Benelux | Our work | Helios Benelux |
| Meta description | Een selectie van projecten van onze teams, van webmail voor miljoenen gebruikers tot IoT in de fabriek. Klantnamen noemen we alleen met toestemming. | A selection of projects by our teams, from web email for millions of users to IoT on the factory floor. We only name clients with their permission. |
| H1 | Software die draait bij echte klanten | Software running at real clients |
| H1 keywords (orange) | echte klanten | real clients |
| Schema | BreadcrumbList | BreadcrumbList |

**Nederlands**

- **work**:
  - **homeTitle**: Wat we voor klanten bouwden
  - **homeLead**: Een greep uit projecten van onze teams: van webmail voor miljoenen gebruikers tot IoT in de fabriek.
  - **title**: Software die draait bij echte klanten
  - **titleAccent**: echte klanten
  - **tldr**: In het kort
  - **requirements**: Wat de klant vroeg
  - **role**: Onze rol
  - **faqTitle**: Vragen over dit project
  - **faqLead**: Korte antwoorden op wat opdrachtgevers ons het vaakst vragen over een project als dit.
  - **lead**: Een selectie van projecten van onze teams, van webmail voor miljoenen gebruikers tot IoT in de fabriek. Klantnamen noemen we alleen met toestemming.
  - **all**: Bekijk al ons werk
  - **readMore**: Lees de case
  - **reference**: Groepscase op heliossolutions.co
  - **pageTitle**: Ons werk
  - **pageDescription**: Projecten van Helios Benelux en de Helios-groep: SaaS, data en BI, IoT en AI, zorg en modernisering.
  - **filterLabel**: Filter op sector
  - **filterAll**: Alle sectoren
  - **count**: {n} projecten
  - **featured**: Uitgelicht
  - **challenge**: De uitdaging
  - **solution**: Wat we bouwden
  - **outcomes**: Resultaat
  - **tech**: Technologie
  - **client**: Klant
  - **industry**: Sector
  - **service**: Dienst
  - **related**: Vergelijkbare projecten
  - **relatedLead**: Projecten met een vergelijkbare vraag en een vergelijkbare aanpak.
  - **next**: Volgende case
  - **ctaTitle**: Een vergelijkbaar project?
  - **ctaBody**: Vertel ons wat je wilt bouwen. We denken graag mee.
  - **solbiTitle**: Dit soort inzicht zonder zelf dashboards te bouwen?
  - **solbiBody**: SOL BI by Helios beantwoordt vragen over je bedrijfsdata in gewone taal.
  - **solbiLink**: Bekijk SOL BI

**English**

- **work**:
  - **homeTitle**: What we built for clients
  - **homeLead**: A selection of projects by our teams: from webmail for millions of users to IoT on the factory floor.
  - **title**: Software running at real clients
  - **titleAccent**: real clients
  - **tldr**: In short
  - **requirements**: What the client asked for
  - **role**: Our role
  - **faqTitle**: Questions about this project
  - **faqLead**: Short answers to what clients ask us most about a project like this.
  - **lead**: A selection of projects by our teams, from web email for millions of users to IoT on the factory floor. We only name clients with their permission.
  - **all**: See all our work
  - **readMore**: Read the case
  - **reference**: Group case on heliossolutions.co
  - **pageTitle**: Our work
  - **pageDescription**: Projects by Helios Benelux and the Helios group: SaaS, data and BI, IoT and AI, healthcare and modernisation.
  - **filterLabel**: Filter by industry
  - **filterAll**: All industries
  - **count**: {n} projects
  - **featured**: Featured
  - **challenge**: The challenge
  - **solution**: What we built
  - **outcomes**: Result
  - **tech**: Technology
  - **client**: Client
  - **industry**: Industry
  - **service**: Service
  - **related**: Similar projects
  - **relatedLead**: Projects with a similar question and a similar approach.
  - **next**: Next case
  - **ctaTitle**: A similar project?
  - **ctaBody**: Tell us what you want to build. We are happy to think along.
  - **solbiTitle**: Want this kind of insight without building dashboards?
  - **solbiBody**: SOL BI by Helios answers questions about your business data in plain language.
  - **solbiLink**: See SOL BI

### Insights

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/inzichten | https://www.heliosbenelux.nl/en/insights |
| Title tag | Inzichten | Helios Benelux | Insights | Helios Benelux |
| Meta description | Wat we leren in projecten, opgeschreven voor directeuren, CTO's en productowners in de Benelux. | What we learn on projects, written down for directors, CTOs and product owners in the Benelux. |
| H1 | Inzichten voor wie software laat bouwen | Insights for anyone having software built |
| H1 keywords (orange) | Inzichten | Insights |
| Schema | Article per insight, BreadcrumbList | Article per insight, BreadcrumbList |

**Nederlands**

- **insights**:
  - **homeTitle**: Inzichten
  - **homeLead**: Praktische artikelen over teams op afstand, AI, data en modernisering.
  - **all**: Alle inzichten
  - **title**: Inzichten voor wie software laat bouwen
  - **titleAccent**: Inzichten
  - **lead**: Wat we leren in projecten, opgeschreven voor directeuren, CTO's en productowners in de Benelux.
  - **pageTitle**: Inzichten
  - **pageDescription**: Artikelen van Helios Benelux over remote engineeringteams, AI en data, legacy-modernisering en nearshoring.
  - **filterLabel**: Filter op onderwerp
  - **filterAll**: Alle onderwerpen
  - **categories**:
    - **teams**: Teams
    - **ai-data**: AI en data
    - **modernisation**: Modernisering
    - **nearshore**: Nearshoring
  - **readTime**: {n} min lezen
  - **by**: Redactie Helios Benelux
  - **latest**: Nieuwste artikel
  - **readArticle**: Lees het artikel
  - **related**: Meer inzichten
  - **relatedLead**: Meer praktische artikelen over teams op afstand, AI, data en modernisering.
  - **toc**: In dit artikel
  - **published**: Gepubliceerd
  - **empty**: Geen artikelen in dit onderwerp. Kies een ander onderwerp.
  - **ctaTitle**: Speelt dit ook bij jou?
  - **ctaBody**: Plan een vrijblijvend gesprek met een van onze architecten.

**English**

- **insights**:
  - **homeTitle**: Insights
  - **homeLead**: Practical articles on remote teams, AI, data and modernisation.
  - **all**: All insights
  - **title**: Insights for anyone having software built
  - **titleAccent**: Insights
  - **lead**: What we learn on projects, written down for directors, CTOs and product owners in the Benelux.
  - **pageTitle**: Insights
  - **pageDescription**: Articles by Helios Benelux on remote engineering teams, AI and data, legacy modernisation and nearshoring.
  - **filterLabel**: Filter by topic
  - **filterAll**: All topics
  - **categories**:
    - **teams**: Teams
    - **ai-data**: AI and data
    - **modernisation**: Modernisation
    - **nearshore**: Nearshoring
  - **readTime**: {n} min read
  - **by**: Helios Benelux editorial team
  - **latest**: Latest article
  - **readArticle**: Read the article
  - **related**: More insights
  - **relatedLead**: More practical articles on remote teams, AI, data and modernisation.
  - **toc**: In this article
  - **published**: Published
  - **empty**: No articles on this topic. Choose another topic.
  - **ctaTitle**: Does this sound familiar?
  - **ctaBody**: Book a no-obligation call with one of our architects.

**Articles**


### Partner (TechBuddy)

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/partner/techbuddy | https://www.heliosbenelux.nl/en/partner/techbuddy |
| Title tag | Zet je ervaring en netwerk in | Helios Benelux | Put your experience and network to work | Helios Benelux |
| Meta description | Word TechBuddy of channel partner van Helios Benelux. | Become a TechBuddy or channel partner of Helios Benelux. |
| H1 | Zet je ervaring en netwerk in | Put your experience and network to work |
| H1 keywords (orange) | ervaring en netwerk | experience and network |
| Schema | BreadcrumbList | BreadcrumbList |

**Nederlands**

- **partnerPage**:
  - **title**: Zet je ervaring en netwerk in
  - **titleAccent**: ervaring en netwerk
  - **description**: Word TechBuddy of channel partner van Helios Benelux en ontvang een deel van de omzet uit klanten die je aanbrengt.
  - **lead**: Word TechBuddy of channel partner van Helios Benelux.
  - **roles**:
    - TechBuddy
      - **tagline**: Word onze Nederlandse tech lead
      - **body**: Ons hybride model draait om Nederlandse tech leads die kwaliteit, cultuur en communicatie overbruggen. Heb je ervaring met het leveren van technische oplossingen? Dan ben jij misschien de TechBuddy die we zoeken.
    - Channel partner
      - **tagline**: Word deel van ons partnernetwerk
      - **body**: Vertrouwt je netwerk op jouw advies? Breng klanten aan en deel mee in de omzet, terwijl Helios Benelux de levering verzorgt.
  - **shareTitle**: 7% van de omzet
  - **shareFlow**:
    - Jij brengt een klant aan
    - Wij verkopen en leveren
    - Jij ontvangt 7%
  - **shareItems**:
    - Over de omzet uit klanten die jij aanbrengt
    - Geen actief verkoopwerk: wij doen presales en sales
    - Geen juridische of contractuele verplichtingen richting klanten: die liggen bij ons
  - **whoTitle**: Wie we zijn
  - **whoBody**: Helios Benelux B.V. is het Nederlandse bedrijf van de Helios-groep. Een Nederlandse technisch architect en projectmanager sturen remote engineeringteams aan, voor Nederlandse en Belgische opdrachtgevers.
  - **industriesTitle**: Sectoren waarvoor we werken
  - **industries**:
    - Automotive en mobiliteit
    - Zorg
    - Maakindustrie
    - Bouw en engineering
    - Fintech en verzekeringen
    - Retail en e-commerce
    - Transport en logistiek
    - Onderwijs en e-learning
    - Marketing en media
  - **offeringsTitle**: Wat we leveren
  - **offerings**:
    - Productontwikkeling en SaaS
    - AI en machine learning
    - Data, BI en analytics
    - Cloud en DevOps
    - IoT en edge
    - Legacy-modernisering
    - Enterprise-oplossingen
    - QA en testen
  - **formTitle**: Word partner
  - **linkedin**: LinkedIn-profiel
  - **roleLabel**: Ik wil
  - **roleOptions**:
    - **techbuddy**: TechBuddy worden
    - **channel**: Channel partner worden
  - **experience**: Je ervaring of netwerk
  - **submit**: Aanmelden als partner

**English**

- **partnerPage**:
  - **title**: Put your experience and network to work
  - **titleAccent**: experience and network
  - **description**: Become a Helios Benelux TechBuddy or channel partner and earn a share of the revenue from clients you bring in.
  - **lead**: Become a TechBuddy or channel partner of Helios Benelux.
  - **roles**:
    - TechBuddy
      - **tagline**: Be our native tech lead
      - **body**: Our hybrid model relies on native tech leads who bridge quality, culture and communication. Do you have experience delivering technical solutions? You may be the TechBuddy we are looking for.
    - Channel partner
      - **tagline**: Join our partner network
      - **body**: Does your network trust your advice? Bring in clients and share in the revenue, while Helios Benelux takes care of delivery.
  - **shareTitle**: 7% of revenue
  - **shareFlow**:
    - You introduce a client
    - We sell and deliver
    - You receive 7%
  - **shareItems**:
    - On the revenue from clients you bring in
    - No active sales work: we handle pre-sales and sales
    - No legal or contractual obligations to clients: we carry those
  - **whoTitle**: Who we are
  - **whoBody**: Helios Benelux B.V. is the Dutch company of the Helios group. A Dutch technical architect and project manager lead remote engineering teams for clients in the Netherlands and Belgium.
  - **industriesTitle**: Industries we serve
  - **industries**:
    - Automotive and mobility
    - Healthcare
    - Manufacturing
    - Construction and engineering
    - Fintech and insurance
    - Retail and e-commerce
    - Transport and logistics
    - Education and e-learning
    - Marketing and media
  - **offeringsTitle**: What we deliver
  - **offerings**:
    - Product development and SaaS
    - AI and machine learning
    - Data, BI and analytics
    - Cloud and DevOps
    - IoT and edge
    - Legacy modernisation
    - Enterprise solutions
    - QA and testing
  - **formTitle**: Become a partner
  - **linkedin**: LinkedIn profile
  - **roleLabel**: I want to
  - **roleOptions**:
    - **techbuddy**: Become a TechBuddy
    - **channel**: Become a channel partner
  - **experience**: Your experience or network
  - **submit**: Sign up as a partner

### Contact

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/contact | https://www.heliosbenelux.nl/en/contact |
| Primary query | softwarebedrijf Nieuwegein | software company Nieuwegein Utrecht |
| Title tag | Kom langs voor koffie of plan een online gesprek | Helios Benelux | Drop by for coffee or book an online call | Helios Benelux |
| Meta description | Vertel ons waar je mee bezig bent. We reageren binnen één werkdag. | Tell us what you are working on. We reply within one working day. |
| H1 | Kom langs voor koffie of plan een online gesprek | Drop by for coffee or book an online call |
| H1 keywords (orange) | koffie | coffee |
| Schema | Organization (address, contact point), FAQPage, BreadcrumbList | Organization (address, contact point), FAQPage, BreadcrumbList |

**Nederlands**

- **contactPage**:
  - **title**: Kom langs voor koffie of plan een online gesprek
  - **titleAccent**: koffie
  - **description**: Neem contact op met Helios Benelux in Nieuwegein. Bel, mail of stuur een bericht.
  - **lead**: Vertel ons waar je mee bezig bent. We reageren binnen één werkdag.
  - **office**: Ons kantoor
  - **mapCaption**: Tussen de A2, A12 en A27, vlak bij Utrecht
  - **directions**: Routebeschrijving
  - **formTitle**: Stuur ons een bericht
  - **nextTitle**: Wat gebeurt er hierna?
  - **nextSteps**:
    - We lezen je bericht
      - **body**: Een Nederlandse architect of projectmanager bekijkt je vraag, niet een callcenter.
    - We plannen een gesprek
      - **body**: Binnen één werkdag nemen we contact op voor een kennismaking van een half uur.
    - Je krijgt een voorstel
      - **body**: Een teamvoorstel of advies op maat, met een duidelijke volgende stap.
- **callback**:
  - **title**: Liever teruggebeld?
  - **body**: Laat je nummer achter en kies een moment. We bellen je op een werkdag terug.
  - **timeLabel**: Voorkeurstijd
  - **slots**:
    - 09:00 – 10:00
    - 10:00 – 12:00
    - 13:00 – 15:00
    - 15:00 – 17:00
  - **submit**: Bel mij terug

**English**

- **contactPage**:
  - **title**: Drop by for coffee or book an online call
  - **titleAccent**: coffee
  - **description**: Contact Helios Benelux in Nieuwegein. Call, email or send us a message.
  - **lead**: Tell us what you are working on. We reply within one working day.
  - **office**: Our office
  - **mapCaption**: Between the A2, A12 and A27, close to Utrecht
  - **directions**: Directions
  - **formTitle**: Send us a message
  - **nextTitle**: What happens next?
  - **nextSteps**:
    - We read your message
      - **body**: A Dutch architect or project manager looks at your question, not a call centre.
    - We schedule a call
      - **body**: Within one working day we get in touch for a half-hour introduction.
    - You get a proposal
      - **body**: A tailored team proposal or advice, with a clear next step.
- **callback**:
  - **title**: Prefer a call back?
  - **body**: Leave your number and pick a time. We will call you back on a working day.
  - **timeLabel**: Preferred time
  - **slots**:
    - 09:00 – 10:00
    - 10:00 – 12:00
    - 13:00 – 15:00
    - 15:00 – 17:00
  - **submit**: Call me back

**Veelgestelde vragen** (FAQPage)

- **Waar zit Helios Benelux?**
  Het kantoor van Helios Benelux staat aan de Edisonbaan 14a, 3439 MN Nieuwegein, vlak bij Utrecht en goed bereikbaar via de A2, A12 en A27. Je bent welkom voor een kop koffie; een online gesprek plannen kan ook.
- **Hoe snel reageert Helios Benelux op een aanvraag?**
  Helios Benelux reageert binnen één werkdag op een aanvraag via het contactformulier. Liever teruggebeld? Laat je nummer achter en een van de architecten belt je op een moment dat jou uitkomt.
- **Wat kan ik in een eerste gesprek verwachten?**
  Een eerste gesprek met Helios Benelux is vrijblijvend. Een architect bespreekt je vraag, je huidige situatie en je planning, en geeft aan welke aanpak past: een team op afstand, technisch advies, AI en data of modernisering. Daarna ontvang je een voorstel met rollen, profielen en een inschatting.

**Frequently asked questions** (FAQPage)

- **Where is Helios Benelux located?**
  The Helios Benelux office is at Edisonbaan 14a, 3439 MN Nieuwegein, the Netherlands, close to Utrecht and easy to reach via the A2, A12 and A27 motorways. You are welcome to drop by for coffee, or to book an online call.
- **How quickly does Helios Benelux respond?**
  Helios Benelux replies to a request through the contact form within one working day. Prefer a call back? Leave your number and one of the architects will call you at a time that suits you.
- **What can I expect from a first conversation?**
  A first conversation with Helios Benelux is free of obligation. An architect discusses your question, your current situation and your planning, and suggests the approach that fits: a remote team, technical advice, AI and data or modernisation. You then receive a proposal with roles, profiles and an estimate.

### Thank you

**Nederlands**

- **thanks**:
  - **title**: Bedankt, we hebben je bericht ontvangen
  - **titleAccent**: Bedankt
  - **body**: We nemen binnen één werkdag contact met je op. Intussen kun je alvast ons werk bekijken.
  - **work**: Bekijk ons werk
  - **home**: Terug naar de homepage

**English**

- **thanks**:
  - **title**: Thank you, we have received your message
  - **titleAccent**: Thank you
  - **body**: We will get in touch within one working day. In the meantime, have a look at our work.
  - **work**: See our work
  - **home**: Back to the homepage

## 4. Case studies (25)

Every case page shows, in this order: H1 (title, keywords in orange), summary, client / service / industry, **In short** (answer-first, 40 to 60 words), challenge, what the client asked for, solution, results, our role, technology, FAQ. Schema: Article, FAQPage, BreadcrumbList.

| # | Case | Industry | Service | Technology | Old URL(s) |
|---|---|---|---|---|---|
| 1 | Secure SaaS web email for organisations, used by more than 6 million people | IT & communication | SaaS product engineering | React, Ext JS, Microsoft Exchange (MAPI), Scrum | /casestudy/web-based-email-service/ |
| 2 | Cloud platform for staff augmentation: from on-premise software to multi-tenant SaaS | Staffing & HR | Legacy modernisation & cloud | .NET, C#, Angular | /casestudy/cloud-based-solution-for-staff-augmentation-process/ |
| 3 | White-label online bike rental platform for a rental company in Amsterdam | Mobility & logistics | SaaS product engineering | .NET, Angular | /casestudy/smart-bike-renting-system/ |
| 4 | Patient identification and secure data sharing between care providers with blockchain | Healthcare | Interoperability & data security | Angular, Ethereum | /casestudy/patient-identificatie-en-data-management-via-gebruik-van-blockchain/ |
| 5 | Real-time Power BI dashboards for predictive lift maintenance | Industry | Data & BI | Power BI, Power Query, DAX, Azure SQL Database | /casestudy/data-visualisation-using-powerbi/ |
| 6 | IoT and AI software that controls more than 40 types of fabrication and CNC machine | Industry | IoT & AI | .NET, WPF | /casestudy/iot-ai-based-software-for-cnc-machines/ |
| 7 | IoT telemonitoring app for chronic conditions: home readings, alerts and video calls | Healthcare | IoT & mobile | Android, iOS, Swift, Java, JavaScript | /casestudy/iot-based-health-telemonitoring-application/ |
| 8 | IoT software for real-time concrete temperature and strength measurement in construction | Construction | IoT software | .NET, C#, jQuery, Silverlight, SQL Server | /casestudy/iot-enabled-concrete-temperature-strength-measurement-software/ |
| 9 | GDPR compliance platform for businesses: requests, audits and data breaches in one place | Compliance | SaaS product engineering | Angular, JavaScript | /casestudy/platform-for-gdpr-compliance-integration/ |
| 10 | Magento webshops in the Netherlands and Ireland: new platform, optimisation, Magento 2 | Retail & e-commerce | E-commerce | Magento, Magento 2, JavaScript, XML, CashFlows, Exchequer | /casestudy/e-commerce-platform-promotional-product/<br>/casestudy/maximizing-ecommerce-revenue-through-webshop-optimization/<br>/casestudy/webshop-upgrade-magento-1-to-magento-2/ |
| 11 | Fleet apps, driver messaging and AI driver scorecards for a telematics provider | Mobility & logistics | Mobile apps | Xamarin, Angular, Ext JS, React, Symfony, Android, iOS, Swift, JavaScript | /casestudy/mobile-application-for-optimized-fleet-management/<br>/casestudy/communicator-application-for-fleet-drivers-and-managers/<br>/casestudy/ai-led-driver-behavioral-scorecards-to-improve-safety/ |
| 12 | Blockchain and AI platform for secure, transparent football transfers | Sports | Blockchain | Hyperledger, MySQL, React | /casestudy/ai-blockchain-based-platform-for-empowering-football-transfers/ |
| 13 | AI car recognition from photos for a European used-car business | Automotive | AI & computer vision | Python, TensorFlow, Android, iOS, AngularJS | /casestudy/ai-driven-car-recognition-system/ |
| 14 | Rebuilt SaaS platform for car insurance sold through car dealers and call centres | Insurance | SaaS product engineering | .NET, C#, JavaScript, MySQL | /casestudy/an-online-platform-for-car-insurance/ |
| 15 | Cloud ERP for childcare centres with apps for directors, teachers and parents | Childcare | SaaS product engineering | .NET, Ext JS, Android, iOS | /casestudy/cloud-based-erp-solution-for-child-care-centers/ |
| 16 | Online marketplace and apps for local artisan producers in Switzerland | Retail & e-commerce | E-commerce | PHP, Symfony, MySQL, SQLite, Android, iOS | /casestudy/e-commerce-platform-for-local-artisans/ |
| 17 | E-learning platform with certification for management training in Amsterdam | Education | Web platform | .NET, Angular, Joomla, MySQL | /casestudy/e-learning-platform/ |
| 18 | Vending machine management software moved to the cloud, with multilingual inventory | Retail & e-commerce | Legacy modernisation & cloud | .NET, Bootstrap, jQuery | /casestudy/optimization-of-vending-machine-management-software/ |
| 19 | Platform to find doctors and book appointments online for German healthcare | Healthcare | Web platform | CodeIgniter, JavaScript, jQuery | /casestudy/platform-for-finding-doctors-appointment-scheduling/ |
| 20 | Emergency app that automatically alerts family in a medical emergency, Germany | Healthcare | Mobile apps | Android, Angular, Knockout.js | /casestudy/application-for-medical-emergency-help/ |
| 21 | 3D product customiser and rebuilt e-commerce platform for a US drinkware manufacturer | Retail & e-commerce | E-commerce | .NET, Demandware, JavaScript, HTML5, CSS3 | /casestudy/e-commerce-platform-customization/ |
| 22 | Ethereum blockchain registry and marketplace for a European luxury watchmaker | Luxury goods | Blockchain | Ethereum, Truffle Suite, jQuery | /casestudy/ethereum-based-solution-for-luxury-watches/ |
| 23 | Smartphone as key: IoT access control with Bluetooth Low Energy for homes and workplaces | Security & access | IoT & mobile | iOS, Objective-C, REST API, Bluetooth Low Energy (BLE) | /casestudy/iot-based-lock-access-system/ |
| 24 | White-label taxi booking app for iOS and Android for a global telematics provider | Mobility & logistics | Mobile apps | iOS, Android, Swift, JSON, GPS | /casestudy/mobile-application-for-taxi-booking/ |
| 25 | Mobile prepaid card app with enriched transaction data for a European fintech | Fintech | Mobile apps | PHP, Symfony, MongoDB | /casestudy/mobile-prepaid-card-processing-system/ |

### Veilige SaaS-webmail voor organisaties, gebruikt door meer dan 6 miljoen mensen

*Secure SaaS web email for organisations, used by more than 6 million people*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/web-based-email-service | https://www.heliosbenelux.nl/en/our-work/web-based-email-service |
| Title tag | SaaS-webmail voor 6 miljoen gebruikers | Helios Benelux | SaaS webmail for 6 million users | Helios Benelux |
| Meta description | Een Nederlandse softwareaanbieder wilde veilige, betaalbare webmail met chat, video en agenda. Nu gebruiken meer dan 6 miljoen mensen de app. | A Dutch software provider wanted secure, affordable web email with chat, video and calendar. More than 6 million people now use the app. |
| Industry / service | IT & communicatie / SaaS-productontwikkeling | IT & communication / SaaS product engineering |
| Client | Nederlandse aanbieder van zakelijke communicatiesoftware | Dutch provider of business communication software |
| Key figure | 6M+ gebruikers | 6M+ users |
| Technology | React, Ext JS, Microsoft Exchange (MAPI), Scrum | |

#### Nederlands

**In het kort** (53 words): Helios Benelux bouwde voor een Nederlandse aanbieder van zakelijke communicatiesoftware een veilige SaaS-mailclient met e-mail, chat, videobellen, taken en agenda. De webapp praat via het MAPI-protocol met Microsoft Exchange, is uitbreidbaar met plug-ins en is getoetst met penetratietesten. Meer dan 6 miljoen mensen gebruiken de mailclient, die in Europa een bekende naam is.

**Uitdaging**: De klant wilde organisaties een veilige manier van communiceren bieden tegen een betaalbare prijs: e-mail, videobellen en chat in één webapp, plus taken toewijzen en afspraken plannen in een agenda. De mailclient moest via het MAPI-protocol met Microsoft Exchange communiceren en penetratietesten doorstaan. Daarnaast moest de bestaande software naar moderne technologie, en ging het om een zeer grote webapplicatie die goed gepland en geschat moest worden.

**Wat de klant vroeg**
- E-mailservice als SaaS
- Plug-in-architectuur voor vergaand maatwerk
- Penetratietesten voor een zeer veilige mailclient
- Eenvoudige gebruikerservaring
- Migratie naar de nieuwste technologie
- Afstemming met het Nederlandse team dat de backend (Exchange-server) beheert

**Oplossing**
- SaaS-webapp met een eenvoudige interface voor e-mail, chat, videobellen, taken en agenda
- Eigen nabouw van de Microsoft-API om MAPI-communicatie met Exchange mogelijk te maken
- Losgekoppelde plug-in-architectuur, met technische documentatie, zodat klanten functies kunnen aanpassen
- Overstap van waterval naar Scrum: van mijlpalen via alfa- en bètaversies naar sprints
- Vernieuwing van de interface van webaccess naar Ext JS, met React voor de volgende stap
- Penetratietesten om het platform veilig te maken

**Resultaat**
- Meer dan 6 miljoen gebruikers; de mailclient is een bekende naam in Europa
- Veilig delen van bestanden en gegevens
- E-mail als vastgelegde communicatie, naast chat en videobellen
- Agenda en taaktoewijzing in dezelfde omgeving
- Product dat per klant aan te passen is

**Onze rol**: Helios Benelux is al ruim 11 jaar de vaste offshore ontwikkelpartner van deze klant en werkt nauw samen met het Nederlandse team dat de Exchange-backend beheert.

**FAQ**
- **Wat is MAPI en waarom was het belangrijk voor deze webmail?**
  MAPI (Messaging Application Programming Interface) is de interface van Microsoft waarmee software berichten uitwisselt met Microsoft Exchange. Voor de SaaS-mailclient van deze Nederlandse klant was MAPI nodig om rechtstreeks met de Exchange-server te praten. Helios Benelux heeft daarvoor de benodigde Microsoft-API zelf nagebouwd, in afstemming met het Nederlandse team dat de Exchange-backend beheert.
- **Hoe maak je een webmailclient veilig genoeg voor zakelijk gebruik?**
  Bij deze SaaS-mailclient was beveiliging een harde eis. Helios Benelux toetste het platform met penetratietesten: gecontroleerde aanvallen die zwakke plekken opsporen voordat anderen dat doen. Daarnaast ondersteunt de mailclient het veilig delen van bestanden en gegevens, en legt e-mail de communicatie vast. Zo kunnen organisaties vertrouwelijk communiceren, en dat voor een betaalbare prijs.
- **Kunnen organisaties de mailclient aanpassen aan hun eigen werkwijze?**
  Ja. Helios Benelux bouwde de mailclient op een losgekoppelde plug-in-architectuur. Functies zijn losse onderdelen die je kunt toevoegen of aanpassen zonder de rest van de applicatie te raken. Voor deze architectuur schreef het team technische documentatie, zodat uitbreidingen goed te onderhouden blijven. Daardoor is het product per klant aan te passen, terwijl e-mail, chat, video en agenda in één omgeving blijven.

#### English

**In short** (60 words): Helios Benelux built a secure SaaS email client for a Dutch provider of business communication software, combining email, chat, video calls, tasks and calendar. The web app talks to Microsoft Exchange over the MAPI protocol, can be extended with plug-ins and was hardened through penetration testing. More than 6 million people use it, and it is well known across Europe.

**Challenge**: The client wanted to give organisations a secure way to communicate at an affordable price: email, video conferencing and chat in one web app, plus task assignment and meeting scheduling in a calendar. The email client had to talk to Microsoft Exchange over the MAPI protocol and pass penetration testing. The existing software also had to move to modern technology, and the sheer size of the web application made planning and estimation a challenge in itself.

**What the client asked for**
- An email service delivered as SaaS
- A plug-in architecture for extensive customisation
- Penetration testing for a highly secure email client
- A simple user experience
- Migration to the latest technology
- Coordination with the on-shore team in the Netherlands that runs the backend (Exchange server)

**Solution**
- A SaaS web app with a simple interface for email, chat, video calls, tasks and calendar
- Our own replication of the Microsoft API to enable MAPI communication with Exchange
- A loosely coupled plug-in architecture, with technical documentation, so customers can tailor features
- A move from waterfall to Scrum: from milestones through alpha and beta releases to sprints
- A front-end upgrade from web access to Ext JS, with React as the next step
- Penetration testing to secure the platform

**Results**
- More than 6 million users; the email client is well known across Europe
- Secure sharing of files and data
- Email as recorded communication, alongside chat and video calls
- Calendar and task assignment in the same environment
- A product that can be customised per customer

**Our role**: Helios Benelux has been this client's trusted offshore engineering partner for more than 11 years, working closely with the on-shore team in the Netherlands that runs the Exchange backend.

**FAQ**
- **What is MAPI and why did it matter for this web email service?**
  MAPI (Messaging Application Programming Interface) is Microsoft's interface that lets software exchange messages with Microsoft Exchange. The Dutch client's SaaS email client needed MAPI to talk directly to the Exchange server. Helios Benelux replicated the required Microsoft API itself, coordinating with the on-shore team in the Netherlands that runs the Exchange backend.
- **How do you make a web email client secure enough for business use?**
  For this SaaS email client, security was a hard requirement. Helios Benelux tested the platform through penetration testing: controlled attacks that find weak spots before anyone else does. The email client also supports secure sharing of files and data, and email keeps a record of communication. Organisations can communicate confidentially, at an affordable price.
- **Can organisations tailor the email client to the way they work?**
  Yes. Helios Benelux built the email client on a loosely coupled plug-in architecture. Features are separate components that can be added or changed without touching the rest of the application. The team wrote technical documentation for this architecture so extensions stay maintainable. As a result, the product can be customised per customer while email, chat, video and calendar stay in one environment.

### Cloudplatform voor detachering: van on-premise software naar multi-tenant SaaS

*Cloud platform for staff augmentation: from on-premise software to multi-tenant SaaS*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/cloud-based-solution-for-staff-augmentation-process | https://www.heliosbenelux.nl/en/our-work/cloud-based-solution-for-staff-augmentation-process |
| Title tag | Detacheringssoftware naar multi-tenant SaaS | Helios Benelux | Staffing software moved to multi-tenant SaaS | Helios Benelux |
| Meta description | Een Nederlands detacheringsbureau verving zijn oude systeem door een SaaS-platform voor vacatures, kandidaten, huisvesting, vervoer en salarissen. | A Dutch staffing consultancy replaced its old system with a SaaS platform for vacancies, candidates, housing, transport and payroll. |
| Industry / service | Detachering & HR / Legacy-modernisering & cloud | Staffing & HR / Legacy modernisation & cloud |
| Client | Nederlands detacheringsbureau | Dutch staff augmentation consultancy |
| Technology | .NET, C#, Angular | |

#### Nederlands

**In het kort** (50 words): Helios Benelux bouwde voor een Nederlands detacheringsbureau een multi-tenant cloudplatform ter vervanging van verouderde on-premise software. Het platform beheert vacatures, kandidaten met hun skills en beschikbaarheid, huisvesting, vervoer, contracten en salarissen volgens de belastingregels van het lopende jaar. Het resultaat: minder handmatige fouten, lagere kosten en een beter bijgehouden administratie.

**Uitdaging**: Het bureau beheerde klantvragen, de inzet van medewerkers en hun huisvesting en vervoer in bestaande on-premise software. Die wilde het vervangen door een cloudplatform met meer functies, betere prestaties en een betere interface. Lastig was dat het om een omvangrijke applicatie ging die toch goed moest werken op elk scherm, met veel functies die onderling op elkaar aansluiten.

**Wat de klant vroeg**
- SaaS-platform dat meerdere detacheringsbureaus onafhankelijk van elkaar kunnen gebruiken
- Skillmatrix met alle gegevens van kandidaten en hun beschikbaarheid
- Bedrijfsprofielen om vacatures en gevraagde skills bij te houden
- Login voor kandidaten om hun cv, skills en persoonlijke gegevens te uploaden
- Huisvesting en vervoer toewijzen en bijhouden

**Oplossing**
- Multi-tenant SaaS-platform dat alle taken rond detachering voor alle klanten bundelt
- Mobielvriendelijke applicatie die online en offline werkt
- Kandidaten beheren hun eigen profiel en volgen hun sollicitaties; bedrijven beheren vacatures en contracten
- Salarisberekening inclusief de inkomstenbelastingregels van het lopende jaar
- Rapportages per kandidaat en per klantbedrijf
- Sms-meldingen waar nodig

**Resultaat**
- Geen handmatige fouten meer in de administratie
- Tijdwinst en lagere kosten
- Informatie is makkelijk te vinden
- Overzichtelijke, goed bijgehouden dossiers
- Hogere productiviteit en efficiëntie

**FAQ**
- **Wat is een multi-tenant SaaS-platform voor detachering?**
  Een multi-tenant SaaS-platform is één cloudapplicatie die meerdere organisaties tegelijk gebruiken, elk met hun eigen afgeschermde gegevens. Helios Benelux bouwde zo’n platform voor een Nederlands detacheringsbureau. Meerdere detacheringsbureaus kunnen het onafhankelijk van elkaar gebruiken voor vacatures, kandidaten, huisvesting, vervoer, contracten en salarissen, zonder eigen servers of installatie.
- **Kan een detacheringsplatform ook salarissen berekenen?**
  Ja. Het cloudplatform dat Helios Benelux voor een Nederlands detacheringsbureau bouwde, berekent salarissen inclusief de inkomstenbelastingregels die voor het lopende jaar gelden. Omdat kandidaten, contracten en inzet in hetzelfde systeem staan, hoeft niemand gegevens over te typen. Dat was een van de redenen waarom het bureau na de overstap minder handmatige fouten en lagere administratiekosten had.
- **Werkt het detacheringsplatform ook op mobiel en zonder internet?**
  Ja. Helios Benelux bouwde het platform als mobielvriendelijke applicatie die zowel online als offline werkt. Dat was een uitdaging, omdat het om een omvangrijke applicatie gaat met veel functies die onderling samenwerken. Kandidaten kunnen er hun profiel beheren en sollicitaties volgen, en het platform stuurt waar nodig sms-meldingen. Het platform is gebouwd met .NET, C# en Angular.

#### English

**In short** (49 words): Helios Benelux built a multi-tenant cloud platform for a Dutch staff augmentation consultancy to replace outdated on-premise software. The platform manages vacancies, candidates with their skills and availability, housing, transport, contracts and payroll using the current year's tax rules. The result: fewer manual errors, lower costs and better-maintained records.

**Challenge**: The consultancy managed client requests, staff assignments and the housing and transport of its staff in existing on-premise software. It wanted to replace it with a cloud platform with more features, better performance and a better user interface. The difficulty: a large application that still had to work well on every screen, with many functions that depend on each other.

**What the client asked for**
- A SaaS platform that several staffing consultancies can use independently
- A skills matrix with all candidate details and their availability
- Company profiles to track job postings and required skills
- A candidate login to upload CVs, skills and personal details
- Assigning and tracking housing and transport

**Solution**
- A multi-tenant SaaS platform that brings all staff augmentation tasks for all clients together
- A mobile-friendly application that works online and offline
- Candidates manage their own profile and track applications; companies manage requirements and contracts
- Payroll calculation including the income tax rules for the current year
- Reports for every candidate and every client company
- SMS notifications where needed

**Results**
- Manual errors eliminated from administration
- Time saved and costs reduced
- Information is easy to access
- Streamlined, well-maintained records
- Higher productivity and efficiency

**FAQ**
- **What is a multi-tenant SaaS platform for staff augmentation?**
  A multi-tenant SaaS platform is a single cloud application used by several organisations at once, each with its own separated data. Helios Benelux built such a platform for a Dutch staff augmentation consultancy. Several staffing consultancies can use it independently for vacancies, candidates, housing, transport, contracts and payroll, without their own servers or installation.
- **Can a staff augmentation platform also calculate payroll?**
  Yes. The cloud platform Helios Benelux built for a Dutch staffing consultancy calculates salaries including the income tax rules that apply in the current year. Because candidates, contracts and assignments live in the same system, nobody has to retype data. That is one reason the consultancy saw fewer manual errors and lower administration costs after the switch.
- **Does the staff augmentation platform work on mobile and offline?**
  Yes. Helios Benelux built the platform as a mobile-friendly application that works both online and offline. That was a challenge, because it is a large application with many functions working in sync. Candidates can manage their profile and track applications, and the platform sends SMS notifications where needed. It is built with .NET, C# and Angular.

### White-label platform voor online fietsverhuur voor een verhuurder in Amsterdam

*White-label online bike rental platform for a rental company in Amsterdam*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/smart-bike-renting-system | https://www.heliosbenelux.nl/en/our-work/smart-bike-renting-system |
| Title tag | Platform voor online fietsverhuur, Amsterdam | Helios Benelux | Online bike rental platform, Amsterdam | Helios Benelux |
| Meta description | Een fietsverhuurder in Amsterdam wilde online reserveren en verhuren, en het platform als SaaS aanbieden aan andere eigenaren van fietsvloten. | An Amsterdam bike rental company wanted online booking and rental, and to offer the platform as SaaS to other bicycle fleet owners. |
| Industry / service | Mobiliteit & logistiek / SaaS-productontwikkeling | Mobility & logistics / SaaS product engineering |
| Client | Fietsverhuurbedrijf in Amsterdam (bestaande klant) | Bike rental company in Amsterdam (existing client) |
| Technology | .NET, Angular | |

#### Nederlands

**In het kort** (52 words): Helios Benelux bouwde voor een fietsverhuurbedrijf in Amsterdam een white-label SaaS-platform voor online fietsverhuur. Klanten reserveren vooraf, betalen via meerdere betaalmethoden en leveren de fiets overal in. Eigenaren van fietsvloten richten er hun eigen verhuurportaal mee in. De eerste versie moest binnen zeer korte tijd klaar zijn; klachten worden nu sneller afgehandeld.

**Uitdaging**: De fietsverhuurder wilde dat klanten fietsen online kunnen boeken, huren en vooraf reserveren. Het doel was een white-label SaaS-oplossing waarmee ook andere eigenaren van fietsvloten hun eigen verhuurportaal kunnen inrichten. De eerste versie van de webapplicatie moest binnen een zeer korte termijn opgeleverd worden.

**Wat de klant vroeg**
- Webapp om fietsen online te boeken en te huren
- Veilige betaalomgeving met meerdere betaalmethoden
- Eenvoudig inleveren van gehuurde fietsen
- Online facturen maken en nog niet gefactureerde ritten opsporen
- Vragen en problemen van klanten afhandelen en volgen

**Oplossing**
- Webapp voor online boeken, vooraf reserveren en huren van fietsen
- White-label SaaS-portaal dat elke vlooteigenaar naar eigen wens inricht
- Veilige betaalomgeving met meerdere betaalmethoden
- Inleveren van fietsen op elke locatie
- Backoffice voor administratie, facturen en openstaande betalingen
- Registratie en opvolging van klantvragen en klachten

**Resultaat**
- Klanten boeken eenvoudig een fiets en leveren hem overal in
- Klachten worden sneller ingediend en vragen sneller beantwoord
- Eenvoudiger backoffice voor administratie, facturen en openstaande betalingen
- Ruimte voor kortingen en loyaliteitsvoordelen om klanten te binden

**Onze rol**: De fietsverhuurder was al klant van Helios Benelux en vroeg het team om dit verhuurplatform te bouwen.

**FAQ**
- **Wat is een white-label verhuurplatform?**
  Een white-label verhuurplatform is verhuursoftware die andere bedrijven onder hun eigen naam en huisstijl gebruiken. Helios Benelux bouwde zo’n platform als SaaS voor een fietsverhuurder in Amsterdam. Eigenaren van fietsvloten kunnen er hun eigen verhuurportaal mee inrichten, zonder zelf software te ontwikkelen. De verhuurder kan het platform zo ook aan andere vlooteigenaren aanbieden.
- **Welke functies heeft een online fietsverhuurplatform nodig?**
  Het fietsverhuurplatform dat Helios Benelux voor een Amsterdamse verhuurder bouwde, combineert online boeken en vooraf reserveren, een veilige betaalomgeving met meerdere betaalmethoden en inleveren op elke locatie. In de backoffice maak je online facturen, spoor je niet gefactureerde ritten op en zie je openstaande betalingen. Daarnaast registreert het platform klantvragen en klachten, zodat het team die sneller afhandelt.
- **Met welke technologie is het fietsverhuurplatform gebouwd?**
  Helios Benelux bouwde het white-label fietsverhuurplatform met .NET voor de backend en Angular voor de webapplicatie. .NET is het ontwikkelplatform van Microsoft voor betrouwbare zakelijke applicaties; Angular is een framework van Google voor interactieve webapps. Met deze combinatie kon de eerste versie binnen de zeer korte termijn worden opgeleverd die de Amsterdamse fietsverhuurder had gesteld.

#### English

**In short** (60 words): Helios Benelux built a white-label SaaS platform for online bike rental for a bike rental company in Amsterdam. Customers book in advance, pay through several payment methods and return bikes anywhere. Bicycle fleet owners use it to set up their own rental portal. The first version had to be ready within a very short time; complaints are now handled faster.

**Challenge**: The bike rental company wanted customers to be able to book, rent and reserve bikes online in advance. The goal was a white-label SaaS solution that other bicycle fleet owners could also use to set up their own rental portal. The first version of the web application had to be delivered within a very short time.

**What the client asked for**
- A web app to book and rent bikes online
- A secure payment gateway with multiple payment methods
- Easy return of rented bikes
- Online invoicing and tracing of unbilled invoices
- Handling and tracking customer queries and issues

**Solution**
- A web app for booking, reserving in advance and renting bikes online
- A white-label SaaS portal that each fleet owner sets up their own way
- A secure payment gateway with multiple payment methods
- Bikes can be returned at any location
- A back office for records, invoices and pending payments
- Logging and follow-up of customer queries and complaints

**Results**
- Customers book a bike easily and return it anywhere
- Complaints are filed faster and queries answered sooner
- A simpler back office for records, invoices and pending payments
- Room for discounts and loyalty benefits to keep customers engaged

**Our role**: The bike rental company was already a Helios Benelux client and asked the team to build this rental platform.

**FAQ**
- **What is a white-label rental platform?**
  A white-label rental platform is rental software that other companies use under their own name and branding. Helios Benelux built such a platform as SaaS for a bike rental company in Amsterdam. Bicycle fleet owners can use it to set up their own rental portal without developing software themselves, and the rental company can offer the platform to other fleet owners.
- **What features does an online bike rental platform need?**
  The bike rental platform Helios Benelux built for an Amsterdam rental company combines online booking and advance reservations, a secure payment gateway with multiple payment methods, and returns at any location. In the back office, staff create invoices online, trace unbilled rentals and see pending payments. The platform also logs customer queries and complaints so the team can resolve them faster.
- **Which technology was the bike rental platform built with?**
  Helios Benelux built the white-label bike rental platform with .NET for the backend and Angular for the web application. .NET is Microsoft's development platform for dependable business applications; Angular is Google's framework for interactive web apps. This combination made it possible to deliver the first version within the very short timeline the Amsterdam rental company had set.

### Patiëntidentificatie en veilige gegevensdeling tussen zorgverleners met blockchain

*Patient identification and secure data sharing between care providers with blockchain*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/patient-identificatie-en-data-management-via-gebruik-van-blockchain | https://www.heliosbenelux.nl/en/our-work/patient-identificatie-en-data-management-via-gebruik-van-blockchain |
| Title tag | Patiëntdata veilig delen met blockchain | Helios Benelux | Secure patient data sharing on blockchain | Helios Benelux |
| Meta description | Patiëntgegevens zaten vast in losse systemen van zorgverleners. Helios bouwde een blockchainplatform waarop de patiënt zelf bepaalt wie meekijkt. | Patient data was stuck in separate care-provider systems. Helios built a blockchain platform where patients decide who may see their data. |
| Industry / service | Zorg / Interoperabiliteit & databeveiliging | Healthcare / Interoperability & data security |
| Client | Europese aanbieder van zorgoplossingen | European healthcare solutions provider |
| Technology | Angular, Ethereum | |

#### Nederlands

**In het kort** (53 words): Helios Benelux bouwde voor een Europese aanbieder van zorgoplossingen een blockchainplatform voor patiëntidentificatie en gegevensbeheer. Diagnoses worden centraal en beveiligd opgeslagen, en de patiënt geeft zorgverleners zelf tijdelijk toegang. Artsen, ziekenhuizen en zorginstellingen registreren zich op het platform. Zo hebben behandelaars met toegang de gegevens beschikbaar en blijft gevoelige informatie afgeschermd voor anderen.

**Uitdaging**: Interoperabiliteit, het uitwisselen van gegevens tussen systemen, is een van de grote uitdagingen in de zorg. Patiëntgegevens reizen niet mee met de patiënt, maar blijven in de databases van zorgverleners. Zo ontstaan informatie-eilanden en kunnen zorgverleners niet altijd bij alle gegevens wanneer dat nodig is. De klant wilde gegevens centraal opslaan met blockchain en patiënten zelf tijdelijk toegang laten geven.

**Wat de klant vroeg**
- Patiënten kunnen hun eigen dossier inzien
- De patiënt bepaalt met wie zijn gegevens worden gedeeld
- Gegevens zijn niet beschikbaar voor zorgverleners zonder toestemming
- Interoperabiliteit tussen zorgverleners

**Oplossing**
- Centrale opslag van de relevante patiëntgegevens met blockchaintechnologie
- Diagnoses gedeeld via een blockchain-kluis
- Tijdelijke toegang die de patiënt zelf aan zorgverleners verleent
- Registratie voor artsen, ziekenhuizen en medische instellingen
- Meldingssysteem dat zorgverleners, centra en patiënten op de hoogte houdt
- Toegangsbeheer voor ziekenhuizen en artsen

**Resultaat**
- Makkelijke toegang tot diagnoses
- Sterke beveiliging van patiëntgegevens
- Gevoelige informatie blijft afgeschermd
- Gegevens beschikbaar voor alle behandelaars die toegang krijgen

**FAQ**
- **Waarom blockchain gebruiken voor patiëntgegevens?**
  Een blockchain is een gedeeld register waarin vastgelegde gegevens niet ongemerkt te wijzigen zijn. Voor een Europese aanbieder van zorgoplossingen gebruikte Helios Benelux blockchain om patiëntgegevens centraal en beveiligd op te slaan, in plaats van verspreid over de databases van losse zorgverleners. Diagnoses worden gedeeld via een blockchain-kluis, zodat behandelaars met toestemming dezelfde gegevens zien.
- **Hoe bepaalt de patiënt wie zijn medische gegevens mag zien?**
  Op het blockchainplatform dat Helios Benelux bouwde, kan de patiënt zijn eigen dossier inzien en zorgverleners zelf tijdelijk toegang geven. Zonder die toestemming zijn de gegevens niet beschikbaar voor andere zorgverleners. Artsen, ziekenhuizen en medische instellingen registreren zich op het platform, en een meldingssysteem houdt patiënten en zorgverleners op de hoogte van nieuwe diagnoses en toegangsverzoeken.
- **Met welke technologie is het platform voor patiëntgegevens gebouwd?**
  Helios Benelux bouwde het platform voor patiëntidentificatie en gegevensbeheer met Angular en Ethereum. Angular is een framework van Google voor interactieve webapplicaties en vormt de interface voor patiënten en zorgverleners. Ethereum is een blockchainplatform waarop afspraken als code kunnen draaien; het zorgt hier voor de beveiligde opslag van diagnoses en het toegangsbeheer voor ziekenhuizen en artsen.

#### English

**In short** (57 words): Helios Benelux built a blockchain platform for patient identification and data management for a European healthcare solutions provider. Diagnoses are stored centrally and securely, and patients grant care providers temporary access themselves. Doctors, hospitals and care institutions register on the platform. Practitioners with access have the data they need, while sensitive information stays shielded from everyone else.

**Challenge**: Interoperability, the exchange of data between systems, is one of the big challenges in healthcare. Patient data does not travel with the patient but stays in each care provider's database. This creates information islands, and providers cannot always reach all of a patient's data when they need it. The client wanted to store data centrally with blockchain and let patients grant temporary access themselves.

**What the client asked for**
- Patients can view their own records
- Patients control who their data is shared with
- Data is not available to care providers without permission
- Interoperability between care providers

**Solution**
- Central storage of the relevant patient data using blockchain technology
- Diagnoses shared through a blockchain vault
- Temporary access that patients grant to care providers themselves
- Registration for doctors, hospitals and medical institutions
- A notification system that keeps providers, centres and patients informed
- Access management for hospitals and doctors

**Results**
- Easy access to diagnoses
- Strong security for patient data
- Sensitive information stays protected
- Data available to every practitioner who is granted access

**FAQ**
- **Why use blockchain for patient data?**
  A blockchain is a shared ledger in which recorded data cannot be changed unnoticed. For a European healthcare solutions provider, Helios Benelux used blockchain to store patient data centrally and securely, instead of spreading it across the databases of individual care providers. Diagnoses are shared through a blockchain vault, so practitioners with permission see the same data.
- **How does the patient decide who may see their medical data?**
  On the blockchain platform Helios Benelux built, patients can view their own records and grant care providers temporary access themselves. Without that permission, the data is not available to other providers. Doctors, hospitals and medical institutions register on the platform, and a notification system keeps patients and providers informed about new diagnoses and access requests.
- **Which technology was the patient data platform built with?**
  Helios Benelux built the platform for patient identification and data management with Angular and Ethereum. Angular is Google's framework for interactive web applications and provides the interface for patients and care providers. Ethereum is a blockchain platform that can run agreements as code; here it handles the secure storage of diagnoses and access management for hospitals and doctors.

### Realtime Power BI-dashboards voor voorspellend onderhoud aan liften

*Real-time Power BI dashboards for predictive lift maintenance*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/data-visualisation-using-powerbi | https://www.heliosbenelux.nl/en/our-work/data-visualisation-using-powerbi |
| Title tag | Power BI-dashboards voor liftonderhoud | Helios Benelux | Power BI dashboards for lift maintenance | Helios Benelux |
| Meta description | Een aanbieder van liftdiagnose had zijn liften via IoT aan de cloud gekoppeld, maar miste overzicht. Power BI-rapporten geven technici nu direct inzicht. | A lift diagnostics provider had connected its lifts to the cloud through IoT but lacked overview. Power BI reports now give technicians instant insight. |
| Industry / service | Industrie / Data & BI | Industry / Data & BI |
| Client | Aanbieder van liftdiagnose, monitoring op afstand en voorspellend onderhoud | Provider of lift diagnostics, remote monitoring and predictive maintenance |
| Technology | Power BI, Power Query, DAX, Azure SQL Database | |

#### Nederlands

**In het kort** (56 words): Helios Benelux zette Power BI in voor een aanbieder van liftdiagnose, monitoring op afstand en voorspellend onderhoud. De IoT-data uit liften gaf geen helder beeld van de KPI’s. Het team loste de data-inconsistentie op, koppelde Power BI aan Azure SQL Database en bouwde interactieve rapporten op realtime liftdata. Technici zien nu reparatiepunten voordat een storing optreedt.

**Uitdaging**: De klant koppelt liften via IoT aan de cloud, verzamelt sensordata en zet die om in bedrijfsinzichten. Toch ontbrak een helder beeld van de liftprestaties: KPI’s waren lastig te monitoren en te rapporteren, en de data was inconsistent. De klant zocht een business-intelligencetool voor datavisualisatie en analyse.

**Wat de klant vroeg**
- Problemen met inconsistente data oplossen
- Een business-intelligencetool integreren voor datavisualisatie en analyse
- KPI’s eenvoudig en nauwkeurig monitoren en rapporteren

**Oplossing**
- Walkthrough en uitleg van Power BI voor het team van de klant
- Interactieve rapporten op maat met realtime liftdata, via een directe koppeling met Azure SQL Database
- Data inladen met Power Query
- Analyse- en rekenvraagstukken opgelost met DAX, waaronder de verwerking van UTC-tijden
- Power BI-rapporten als pdf, die automatisch worden verzonden

**Resultaat**
- Technici kunnen direct diagnosticeren en zien reparatiepunten voordat een storing optreedt
- Intuïtieve rapporten op maat
- Datavisualisatie voor helder inzicht in KPI’s
- Betere prestaties van de liften

**Onze rol**: De klant werkte voor de invoering van Power BI samen met Helios Solutions, het moederbedrijf van Helios Benelux.

**FAQ**
- **Wat is Power BI en wat heb je eraan bij onderhoudsdata?**
  Power BI is het business-intelligenceplatform van Microsoft waarmee je data uit verschillende bronnen combineert in interactieve rapporten en dashboards. Voor een aanbieder van liftdiagnose en voorspellend onderhoud gebruikte Helios Benelux Power BI om IoT-data uit liften zichtbaar te maken. KPI’s zijn nu eenvoudig te monitoren en te rapporteren, en technici zien de status van liften direct.
- **Hoe helpen Power BI-dashboards bij voorspellend onderhoud aan liften?**
  Voorspellend onderhoud betekent dat je reparaties plant op basis van data, voordat er iets kapotgaat. De interactieve Power BI-rapporten die Helios Benelux bouwde, gebruiken realtime liftdata uit Azure SQL Database. Daardoor kunnen technici direct diagnosticeren en reparatiepunten herkennen voordat een storing optreedt. Pdf-rapporten worden automatisch verzonden, zodat iedereen dezelfde cijfers ziet.
- **Hoe koppel je Power BI aan IoT-data in Azure?**
  Bij deze liftcase loste Helios Benelux eerst de inconsistenties in de data op. Daarna koppelde het team Power BI rechtstreeks aan Azure SQL Database, de clouddatabase van Microsoft waarin de sensordata staat. Met Power Query wordt de data ingeladen en met DAX, de formuletaal van Power BI, worden berekeningen gemaakt, waaronder de juiste verwerking van UTC-tijden.

#### English

**In short** (58 words): Helios Benelux implemented Power BI for a provider of lift diagnostics, remote monitoring and predictive maintenance. IoT data from the lifts gave no clear picture of the KPIs. The team resolved data inconsistencies, connected Power BI to Azure SQL Database and built interactive reports on real-time lift data. Technicians now spot points of repair before a breakdown occurs.

**Challenge**: The client connects lifts to the cloud through IoT, gathers sensor data and turns it into business insights. Yet it lacked a clear picture of lift operations: KPIs were hard to monitor and report, and the data was inconsistent. The client was looking for a business intelligence tool for data visualisation and analytics.

**What the client asked for**
- Resolve data inconsistency issues
- Integrate a business intelligence tool for data visualisation and analytics
- Easy, accurate KPI monitoring and reporting

**Solution**
- A Power BI walkthrough and explanation for the client's team
- Custom interactive reports on real-time lift data, through a direct connection to Azure SQL Database
- Data loading with Power Query
- Analysis and calculation problems solved with DAX, including UTC time handling
- Power BI reports as PDFs, sent automatically

**Results**
- Technicians can diagnose instantly and spot points of repair before a breakdown
- Intuitive custom reports
- Data visualisation for a clear view of KPIs
- Better lift performance

**Our role**: The client partnered with Helios Solutions, the parent company of Helios Benelux, to implement Power BI.

**FAQ**
- **What is Power BI and how does it help with maintenance data?**
  Power BI is Microsoft's business intelligence platform for combining data from different sources into interactive reports and dashboards. For a provider of lift diagnostics and predictive maintenance, Helios Benelux used Power BI to make IoT data from lifts visible. KPIs are now easy to monitor and report, and technicians see the status of lifts instantly.
- **How do Power BI dashboards support predictive lift maintenance?**
  Predictive maintenance means planning repairs based on data, before something breaks. The interactive Power BI reports Helios Benelux built use real-time lift data from Azure SQL Database. Technicians can diagnose instantly and recognise points of repair before a breakdown occurs. PDF reports are sent automatically, so everyone works from the same figures.
- **How do you connect Power BI to IoT data in Azure?**
  In this lift case, Helios Benelux first resolved the inconsistencies in the data. The team then connected Power BI directly to Azure SQL Database, Microsoft's cloud database that holds the sensor data. Power Query loads the data, and DAX, the formula language of Power BI, handles the calculations, including correct handling of UTC times.

### IoT- en AI-software die meer dan 40 typen fabricage- en CNC-machines aanstuurt

*IoT and AI software that controls more than 40 types of fabrication and CNC machine*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/iot-ai-based-software-for-cnc-machines | https://www.heliosbenelux.nl/en/our-work/iot-ai-based-software-for-cnc-machines |
| Title tag | IoT- en AI-software voor CNC-machines | Helios Benelux | IoT and AI software for CNC machines | Helios Benelux |
| Meta description | Een Amerikaanse fabrikant van maatwerk-plaatwerk wilde minder materiaalverlies en meer output. Wij vernieuwden zijn software met IoT en voorspellende AI. | A US custom fabrication company wanted less material scrap and more output. We rebuilt its machine software with IoT and AI-based predictive analytics. |
| Industry / service | Industrie / IoT & AI | Industry / IoT & AI |
| Client | Amerikaanse marktleider in maatwerkoplossingen voor plaatbewerking en fabricage | US industry leader in custom fabrication solutions |
| Key figure | 40+ typen machines aangestuurd | 40+ machine types controlled |
| Technology | .NET, WPF | |

#### Nederlands

**In het kort** (52 words): Helios Benelux bouwde voor een Amerikaanse marktleider in maatwerk-fabricage de bestaande machinesoftware om tot een IoT- en AI-toepassing met voorspellende analyses. De software stuurt meer dan 40 typen fabricagemachines en CNC-machines aan, wordt centraal in de cloud beheerd en optimaliseert instellingen en materiaalgebruik. Resultaat: minder materiaalverlies, hogere precisie en een nieuwe inkomstenbron.

**Uitdaging**: De klant werkte met software die per machine draaide en met vaste wiskundige berekeningen rekende. Hij wilde zijn machines centraal en op afstand beheren, met een goed beveiligd IoT-systeem en voorspellende analyses op basis van AI. Daarvoor moesten de vaste berekeningen dynamisch worden, zonder dat de precisie van de output achteruitging, en moest de communicatie tussen software en machines synchroon verlopen.

**Wat de klant vroeg**
- Migratie en upgrade van de bestaande software naar een IoT- en AI-oplossing
- Centraal beheer op afstand, in de cloud
- Een goed beveiligd IoT-systeem
- Voorspellende analyses op basis van AI
- Eenvoudiger productiebeheer en verbonden operationele inzichten
- Vergaand maatwerk voor uiteenlopende productie-eisen

**Oplossing**
- Responsieve touch-interface met slimme navigatie, geschikt voor gebruik aan de machine
- Synchronisatie van data en beheer van snijafval
- 2D- en 3D-visualisatie van snij- en ponsbewerkingen
- Componentenbeheer en een algoritme voor het fabricageproces
- AI-optimalisatie van machine-instellingen en materiaalgebruik
- Rolgebaseerde toegang op meerdere niveaus en een alarmsysteem voor fouten, gereedschap en back-ups

**Resultaat**
- Minder materiaalverlies en meer productie
- Hogere precisie en nauwkeurigheid
- Tijd- en arbeidsbesparing
- Efficiënter productiebeheer
- Een nieuwe inkomstenbron voor de klant

**Onze rol**: Helios Benelux verdiepte zich eerst in de maakindustrie en de werking van CNC-machines en bouwde daarna de bestaande oplossing van de klant om tot een IoT- en AI-systeem.

**FAQ**
- **Wat doet IoT- en AI-software voor CNC- en fabricagemachines?**
  De software die Helios Benelux bouwde, stuurt meer dan 40 typen fabricagemachines en CNC-machines aan vanuit één centraal systeem in de cloud. Via IoT komen machinedata binnen; AI gebruikt die data om machine-instellingen en materiaalgebruik te optimaliseren. Zo produceert de klant meer met minder materiaalverlies. Operators werken via een touch-interface met 2D- en 3D-weergave van het snijden en ponsen.
- **Welke technologie is gebruikt voor deze machinesoftware?**
  Helios Benelux bouwde de toepassing met .NET en WPF. WPF (Windows Presentation Foundation) is het Microsoft-framework voor desktopinterfaces op Windows en is geschikt voor touchschermen naast de machine. De vaste wiskundige berekeningen uit de oude software zijn omgezet naar dynamische berekeningen, met als harde eis dat de precisie van de output gelijk bleef.
- **Hoe zijn de machines en gegevens beveiligd?**
  Een goed beveiligd IoT-systeem was een van de kerneisen van de klant. Helios Benelux bouwde toegang op basis van rollen op meerdere niveaus, zodat elke gebruiker alleen ziet en doet wat bij zijn functie hoort. Een alarmsysteem houdt fouten en gereedschap bij en regelt back-ups. Het beheer verloopt centraal in de cloud, in plaats van los per machine.

#### English

**In short** (59 words): Helios Benelux upgraded the existing machine software of a US industry leader in custom fabrication into an IoT and AI application with predictive analytics. It controls more than 40 types of fabrication machine and CNC machines, is managed centrally in the cloud and optimises settings and material use. The result: less scrap, higher precision and a new revenue stream.

**Challenge**: The client ran software that worked per machine and relied on fixed mathematical calculations. It wanted to manage its machines centrally and remotely, with a well-secured IoT system and AI-based predictive analytics. That meant turning the fixed calculations into dynamic ones without losing precision in the output, and keeping communication between software and machines synchronous.

**What the client asked for**
- Migration and upgrade of the existing software to an IoT and AI solution
- Central, remote management in the cloud
- A well-secured IoT system
- AI-based predictive analytics
- Easier production management and connected operational intelligence
- Extensive customisation for different production requirements

**Solution**
- Responsive touch interface with smart navigation, built for use at the machine
- Data synchronisation and waste control management
- 2D and 3D visualisation of cutting and punching
- Component management and a fabrication process algorithm
- AI optimisation of machine settings and material use
- Multi-level role-based access and an alarm system for errors, tools and backups

**Results**
- Less material scrap and more production
- Higher precision and accuracy
- Savings in time and effort
- More efficient production management
- A new revenue stream for the client

**Our role**: Helios Benelux first learned the manufacturing domain and how CNC machines work, then upgraded the client’s existing solution into an IoT and AI system.

**FAQ**
- **What does IoT and AI software for CNC and fabrication machines do?**
  The software Helios Benelux built controls more than 40 types of fabrication machine and CNC machines from one central system in the cloud. IoT brings in machine data, and AI uses that data to optimise machine settings and material use, so the client produces more with less scrap. Operators work through a touch interface with 2D and 3D views of cutting and punching.
- **Which technology was used for this machine software?**
  Helios Benelux built the application with .NET and WPF. WPF (Windows Presentation Foundation) is Microsoft’s framework for desktop interfaces on Windows and suits touch screens next to the machine. The fixed mathematical calculations of the old software were converted into dynamic calculations, with the firm requirement that the precision of the output stayed the same.
- **How are the machines and data secured?**
  A well-secured IoT system was one of the client’s core requirements. Helios Benelux built multi-level role-based access, so every user only sees and does what fits their role. An alarm system tracks errors and tools and handles backups. Management runs centrally in the cloud instead of separately on each machine.

### IoT-telemonitoring-app voor chronisch zieken: thuis meten, alerts en videoconsult

*IoT telemonitoring app for chronic conditions: home readings, alerts and video calls*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/iot-based-health-telemonitoring-application | https://www.heliosbenelux.nl/en/our-work/iot-based-health-telemonitoring-application |
| Title tag | IoT-telemonitoring-app voor chronisch zieken | Helios Benelux | IoT telemonitoring app for chronic patients | Helios Benelux |
| Meta description | Een Europese zorgaanbieder wilde metingen van medische apparaten automatisch verzamelen, zodat chronisch zieken veilig en zelfstandig thuis kunnen wonen. | A European care provider wanted medical-device readings collected automatically, so people with chronic illnesses can live safely and independently at home. |
| Industry / service | Zorg / IoT & mobiel | Healthcare / IoT & mobile |
| Client | Europese aanbieder van zorgoplossingen | European healthcare solutions provider |
| Technology | Android, iOS, Swift, Java, JavaScript | |

#### Nederlands

**In het kort** (52 words): Helios Benelux bouwde voor een Europese aanbieder van zorgoplossingen een IoT-app voor Android en iOS die metingen van glucosemeters, hartslagmeters, bloeddrukmeters en weegschalen automatisch ontvangt en analyseert. De app herinnert aan medicatie, stuurt SOS-meldingen bij afwijkende waarden en biedt videoconsulten. Zo kunnen mensen met een chronische aandoening veilig en zelfstandig thuis wonen.

**Uitdaging**: Acute complicaties bij chronische, degeneratieve aandoeningen voorkomen vraagt om continue metingen en tijdige actie. De klant wilde een app die zelf gegevens ophaalt uit medische apparaten en patiënten laat weten wanneer ze een handeling moeten uitvoeren of medicatie moeten innemen. De communicatie tussen app en apparaten moest betrouwbaar zijn, en gezondheidsgegevens moesten veilig worden geanalyseerd en verzonden.

**Wat de klant vroeg**
- Een IoT-app die gezondheidsgegevens zoals bloeddruk en glykemische index bewaakt, ophaalt, opslaat en analyseert
- Pushmeldingen om een handeling uit te voeren of medicatie in te nemen
- Geschikt voor uiteenlopende medische apparaten
- Automatische overdracht van meetgegevens
- Videobellen voor een consult
- SOS-melding bij veranderende vitale waarden, bijvoorbeeld bij stress of een aanval

**Oplossing**
- IoT-app voor gezondheidstelemonitoring op Android en iOS
- Telemonitoring-framework met fouttolerantie, privacy, beveiliging, opslag en communicatie
- Framework zo ingericht dat de benodigde medische apparaten eenvoudig te koppelen zijn
- Automatische overdracht van metingen van glucosemeters, hartslagmeters, bloeddrukmeters en weegschalen
- Pushmeldingen voor medicatie en SOS-meldingen bij afwijkende vitale waarden
- Videobellen met de zorgverlener via een API-koppeling

**Resultaat**
- Realtime telemonitoring van het welzijn van de patiënt
- Automatische rapportage van vitale metingen
- Bruikbare, tijdige waarschuwingen
- Tijd- en kostenbesparing
- Mensen met een chronische aandoening kunnen veilig en zelfstandig thuis wonen

**FAQ**
- **Welke medische apparaten koppelt de telemonitoring-app?**
  De telemonitoring-app van Helios Benelux haalt automatisch metingen op uit glucosemeters, hartslagmeters, bloeddrukmeters en digitale weegschalen. Het onderliggende framework is zo ingericht dat de benodigde medische apparaten eenvoudig te koppelen zijn. De patiënt hoeft waarden dus niet zelf over te typen: de meetgegevens gaan automatisch naar de app, die ze opslaat en analyseert.
- **Hoe worden gezondheidsgegevens in de app beschermd?**
  Gezondheidsgegevens veilig analyseren en verzenden was een van de belangrijkste uitdagingen. Helios Benelux bouwde daarom een telemonitoring-framework waarin fouttolerantie, privacy, beveiliging, opslag en communicatie vanaf het begin zijn meegenomen. Zo blijft de app werken als er iets misgaat en blijven medische gegevens afgeschermd, van het meetapparaat tot de zorgverlener.
- **Voor wie is een telemonitoring-app als deze bedoeld?**
  De app is bedoeld voor mensen met een chronische, degeneratieve aandoening en hun zorgverleners. Patiënten krijgen meldingen om medicatie in te nemen, een SOS-melding gaat uit bij veranderende vitale waarden en een videoconsult kan vanuit de app. De Europese zorgaanbieder die Helios Benelux de app liet bouwen, wilde zo acute complicaties helpen voorkomen en zelfstandig thuis wonen mogelijk maken.

#### English

**In short** (60 words): Helios Benelux built an IoT app for Android and iOS for a European healthcare solutions provider. It automatically receives and analyses readings from glucose meters, heart-rate monitors, blood-pressure monitors and scales. It reminds patients to take medication, sends SOS alerts when vital signs change and offers video consultations, so people with chronic illnesses can live safely and independently at home.

**Challenge**: Preventing acute complications of chronic degenerative diseases requires continuous measurement and timely action. The client wanted an app that collects data from medical devices by itself and tells patients when to take an action or medication. Communication between the app and the devices had to be reliable, and health data had to be analysed and transmitted securely.

**What the client asked for**
- An IoT app that monitors, retrieves, stores and analyses health data such as blood pressure and glycaemic index
- Push notifications to take an action or medication
- Compatibility with a wide range of medical devices
- Automatic transfer of measured data
- Video calls for consultation
- SOS notification when vital signs change, for example during stress or an attack

**Solution**
- IoT health telemonitoring app for Android and iOS
- Telemonitoring framework with fault tolerance, privacy, security, storage and communication mechanisms
- Framework configured so the required medical devices are easy to connect
- Automatic transfer of readings from glucose meters, heart-rate monitors, blood-pressure monitors and scales
- Medication reminders and SOS alerts when vital signs change
- Video calls with the care provider through an API integration

**Results**
- Real-time telemonitoring of a person’s well-being
- Automatic reporting of vital sign measurements
- Actionable, timely alerts
- Time and cost savings
- People with chronic illnesses can live safely and independently at home

**FAQ**
- **Which medical devices does the telemonitoring app connect to?**
  The telemonitoring app built by Helios Benelux automatically collects readings from glucose meters, heart-rate monitors, blood-pressure monitors and digital scales. The underlying framework is configured so the required medical devices are easy to connect. Patients do not have to type in values themselves: measurements go to the app automatically, where they are stored and analysed.
- **How is health data protected in the app?**
  Analysing and transmitting health data securely was one of the main challenges. Helios Benelux therefore built a telemonitoring framework with fault tolerance, privacy, security, storage and communication designed in from the start. That keeps the app working when something fails and keeps medical data shielded, from the measuring device to the care provider.
- **Who is a telemonitoring app like this for?**
  The app is meant for people with chronic degenerative diseases and their care providers. Patients get reminders to take medication, an SOS alert goes out when vital signs change, and a video consultation can start from the app. The European care provider that had Helios Benelux build it wanted to help prevent acute complications and let patients live independently at home.

### IoT-software voor realtime meting van betontemperatuur en druksterkte in de bouw

*IoT software for real-time concrete temperature and strength measurement in construction*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/iot-enabled-concrete-temperature-strength-measurement-software | https://www.heliosbenelux.nl/en/our-work/iot-enabled-concrete-temperature-strength-measurement-software |
| Title tag | IoT-meting van betontemperatuur en -sterkte | Helios Benelux | IoT concrete strength monitoring | Helios Benelux |
| Meta description | Een Nederlands betontechnologiebedrijf wilde druksterkte en hydratatietemperatuur van beton op afstand volgen. Het project begon in 2007. | A Dutch concrete technology company wanted to monitor the compressive strength and hydration temperature of concrete remotely. The project began in 2007. |
| Industry / service | Bouw / IoT-software | Construction / IoT software |
| Client | Nederlands kennisbedrijf in betontechnologie dat beslissingsondersteunende tools voor bouworganisaties ontwikkelt | Dutch concrete technology specialist that develops decision support tools for construction organisations |
| Key figure | 20–30 sensoren per bouwlocatie | 20–30 sensors per site |
| Technology | .NET, C#, jQuery, Silverlight, SQL Server | |

#### Nederlands

**In het kort** (54 words): Helios Benelux bouwde voor een Nederlands bedrijf in betontechnologie een SaaS-webapplicatie met IoT-sensoren die de druksterkte en hydratatietemperatuur van beton realtime meet. Het project begon in 2007 als data-analyse van druksterkte. Het systeem verwerkt sensordata van meerdere bouwlocaties, slaat alarm via e-mail en sms en regelt de temperatuur automatisch. Dat bespaart kosten en middelen.

**Uitdaging**: De klant ontwikkelt beslissingsondersteunende tools (DST’s) die bouworganisaties in één oogopslag inzicht en controle geven over hun bouwmateriaal, en biedt diensten als remote sensing van beton, duurzaamheidsonderzoek en inspectie. Op elke bouwlocatie staan 20 tot 30 sensoren, die elke 5 seconden waarden doorgeven zoals temperatuur, luchtvochtigheid en wind. Die grote hoeveelheid ongestructureerde data uit verschillende bronnen moest volgens ingestelde parameters worden omgezet in gestructureerde, bruikbare informatie.

**Wat de klant vroeg**
- Een SaaS-webapplicatie met IoT-functies
- Realtime bewaking en meting van de druksterkte van beton
- Meting van het verloop van de hydratatietemperatuur

**Oplossing**
- Data-analyse en grafieken van de druksterkte van beton, het startpunt in 2007
- Een robuust systeem dat de sterkte van beton realtime bewaakt
- Internetverbonden sensoren die temperatuur en vocht meten
- Geautomatiseerde alarmering via e-mail en sms
- Automatische temperatuurregeling
- Een geïntegreerde module voor documenten en financiën

**Resultaat**
- Geautomatiseerde bewaking van de betontemperatuur
- Beheer op afstand mogelijk
- Eenvoudiger beheer van documenten en financiën
- Besparing op middelen en lagere productiekosten
- Hogere productiviteit, steun voor HSE (gezondheid, veiligheid en milieu) en bewaking van de productkwaliteit

**Onze rol**: Helios Benelux begon in 2007 met data-analyse en grafieken voor de druksterkte van beton en breidde de oplossing later uit tot een SaaS-webapplicatie met IoT.

**FAQ**
- **Hoe meet IoT-software de temperatuur en sterkte van beton?**
  In het systeem van Helios Benelux staan op elke bouwlocatie 20 tot 30 internetverbonden sensoren die elke 5 seconden waarden doorgeven, zoals temperatuur, vocht en wind. De software volgt daarmee realtime het verloop van de hydratatietemperatuur en de druksterkte van het beton. Bij afwijkingen gaat automatisch een alarm uit via e-mail en sms, en de temperatuur kan automatisch worden bijgeregeld.
- **Wat gebeurt er met alle sensordata?**
  Sensoren op meerdere bouwlocaties leveren samen een grote hoeveelheid ongestructureerde data uit verschillende bronnen. Helios Benelux ontwikkelde een applicatie die deze data volgens ingestelde parameters omzet in gestructureerde informatie. Bouworganisaties zien zo in één oogopslag hoe hun beton zich ontwikkelt, en kunnen de bouwplaats op afstand beheren. Documenten en financiën zitten in dezelfde omgeving.
- **Met welke technologie is de betonmonitoring gebouwd?**
  De oplossing is gebouwd met .NET en C#, met jQuery en Silverlight aan de gebruikerskant en SQL Server als database. Helios Benelux begon in 2007 met data-analyse en grafieken voor de druksterkte van beton. Later is die basis uitgebreid tot een SaaS-webapplicatie met IoT-functies, zodat meerdere bouwlocaties en sensoren via het web te volgen zijn.

#### English

**In short** (58 words): Helios Benelux built a SaaS web application with IoT sensors for a Dutch concrete technology company that measures the compressive strength and hydration temperature of concrete in real time. It began in 2007 as compressive-strength analytics. The system processes sensor data from several construction sites, raises alarms by email and SMS and regulates temperature automatically, which saves costs.

**Challenge**: The client develops decision support tools (DSTs) that give construction organisations insight into and control over their building materials at a glance, and offers services such as remote concrete sensing, durability testing and inspection. Each construction site has 20 to 30 sensors that send readings every 5 seconds, including temperature, humidity and wind. That large volume of unstructured data from different sources had to be turned into structured, usable information based on configured parameters.

**What the client asked for**
- A SaaS web application with IoT features
- Real-time monitoring and measurement of concrete compressive strength
- Measurement of how the hydration temperature develops

**Solution**
- Data analytics and graphs of concrete compressive strength, the starting point in 2007
- A robust system that monitors concrete strength in real time
- Internet-connected sensors that measure temperature and moisture
- Automated alarms by email and SMS
- Automatic temperature regulation
- An integrated document and finance management module

**Results**
- Automated monitoring of concrete temperature
- Remote management made possible
- Easier management of documents and finances
- Resource savings and lower production costs
- Higher productivity, support for HSE (health, safety and environment) and safeguarded product quality

**Our role**: Helios Benelux started in 2007 with data analytics and graphs for concrete compressive strength and later extended the solution into a SaaS web application with IoT.

**FAQ**
- **How does IoT software measure concrete temperature and strength?**
  In the system Helios Benelux built, each construction site has 20 to 30 internet-connected sensors that send readings every 5 seconds, such as temperature, moisture and wind. The software uses them to track the hydration temperature and compressive strength of the concrete in real time. Deviations trigger an automatic alarm by email and SMS, and temperature can be regulated automatically.
- **What happens to all the sensor data?**
  Sensors across several construction sites produce a large volume of unstructured data from different sources. Helios Benelux developed an application that turns this data into structured information based on configured parameters. Construction organisations can see at a glance how their concrete is developing and manage the site remotely. Documents and finances live in the same environment.
- **Which technology was used to build the concrete monitoring software?**
  The solution is built with .NET and C#, with jQuery and Silverlight on the user side and SQL Server as the database. Helios Benelux began in 2007 with data analytics and graphs for concrete compressive strength. That foundation was later extended into a SaaS web application with IoT features, so several construction sites and their sensors can be followed through the web.

### AVG-complianceplatform voor bedrijven: verzoeken, audits en datalekken op één plek

*GDPR compliance platform for businesses: requests, audits and data breaches in one place*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/platform-for-gdpr-compliance-integration | https://www.heliosbenelux.nl/en/our-work/platform-for-gdpr-compliance-integration |
| Title tag | AVG-complianceplatform voor bedrijven | Helios Benelux | GDPR compliance platform for businesses | Helios Benelux |
| Meta description | Een Ierse organisatie wilde bedrijven online helpen AVG-compliant te worden. Wij bouwden een cloudplatform om naleving te volgen en te bewaken. | An Irish company wanted to help businesses become GDPR compliant online. We built a cloud platform to track and monitor compliance. |
| Industry / service | Compliance / SaaS-productontwikkeling | Compliance / SaaS product engineering |
| Client | Ierse aanbieder van AVG-compliancediensten | Irish provider of GDPR compliance services |
| Technology | Angular, JavaScript | |

#### Nederlands

**In het kort** (57 words): Helios Benelux bouwde voor een Ierse aanbieder van compliancediensten een multi-tenant webplatform waarmee bedrijven hun naleving van de AVG volgen en bewaken. Het platform registreert verzoeken van klanten, heeft een auditmodule, brengt data en risico’s in kaart en legt datalekken vast. Verbindingen zijn versleuteld. Het platform werd in korte tijd geleverd, rond de invoering van de AVG.

**Uitdaging**: Toen de AVG (de Europese privacywet, in het Engels GDPR) van kracht werd, zag de klant behoefte aan een platform dat uitlegt wat de regels zijn en hoe een organisatie compliant wordt. Het online platform moest naleving volgen, bewaken en als dienst aanbieden. De doorlooptijd was kort vanwege de ingangsdatum van de wet, de beveiligingseisen waren hoog en de wet moest volledig worden begrepen voordat die van kracht was.

**Wat de klant vroeg**
- Een webapplicatie die AVG-compliancediensten aan bedrijven aanbiedt
- Een centraal cloudsysteem voor beheer en monitoring
- Een eenvoudige backend en een dynamische gebruikersinterface
- Verzoeken van klanten kunnen volgen en bewaken
- Een auditmodule om de vereiste regels bij te houden
- Multi-tenant opslag voor data uit verschillende platforms

**Oplossing**
- Multi-tenant cloudplatform in Angular, met een dynamische interface op basis van design thinking
- Toegangs- en mappingrechten voor meerdere bedrijven in één omgeving
- Registratie en opvolging van verzoeken van klanten
- Auditmodule die bijhoudt aan welke AVG-eisen is voldaan
- Data-assets om gegevensstromen in kaart te brengen en mogelijke risico’s te herkennen
- Register om datalekken te volgen, te bewaken en vast te leggen, met versleutelde verbindingen

**Resultaat**
- Organisaties houden nauwlettend toezicht op gebruikersgegevens en voldoen aantoonbaar aan de AVG
- Eén platform voor meerdere bedrijven, met eigen toegangs- en mappingrechten
- Veilige, versleutelde verbindingen
- Inzicht in data en mogelijke risico’s
- Datalekken worden centraal gevolgd en vastgelegd

**Onze rol**: Helios Benelux verdiepte zich in de AVG nog voordat die van kracht werd en leverde het platform binnen een korte doorlooptijd.

**FAQ**
- **Wat doet een AVG-complianceplatform?**
  Een AVG-complianceplatform helpt organisaties bij te houden of ze voldoen aan de Algemene verordening gegevensbescherming, de Europese privacywet die sinds mei 2018 geldt. Het platform dat Helios Benelux bouwde, volgt verzoeken van klanten, houdt in een auditmodule de vereiste regels bij, brengt data en risico’s in kaart en legt datalekken vast. Bedrijven krijgen er ook uitleg over het AVG-beleid en de weg naar compliance.
- **Hoe zijn de gegevens op het platform beveiligd?**
  Een hoog beveiligingsniveau was een harde eis, omdat het platform zelf met gevoelige gegevens werkt. Helios Benelux gebruikte versleutelde verbindingen en een multi-tenant opslagstructuur, zodat de data van elk bedrijf gescheiden blijft. Toegangs- en mappingrechten bepalen per bedrijf wie wat mag zien. Datalekken worden in het platform gevolgd, bewaakt en vastgelegd.
- **Voor wie is dit AVG-platform bedoeld?**
  Het platform is gebouwd voor een Ierse aanbieder die AVG-compliance als dienst levert aan andere bedrijven. Omdat het multi-tenant is, beheert die aanbieder meerdere klantorganisaties in één centraal cloudsysteem, met data uit verschillende platforms. Helios Benelux bouwde de webapplicatie met Angular en JavaScript, met een eenvoudige backend en een dynamische interface voor dagelijks gebruik.

#### English

**In short** (58 words): Helios Benelux built a multi-tenant web platform for an Irish compliance services provider that lets businesses track and monitor their GDPR compliance. The platform logs customer requests, includes an audit module, maps data and risks, and records data breaches. Connections are encrypted. The platform was delivered on a short timeline, around the time the GDPR came into force.

**Challenge**: When the GDPR (the EU data protection regulation) came into force, the client saw the need for a platform that explains the rules and how an organisation becomes compliant. The online platform had to track, monitor and offer GDPR compliance as a service. Delivery time was short because of the regulation’s start date, security requirements were high, and the regulation had to be fully understood before it took effect.

**What the client asked for**
- A web application that offers GDPR compliance services to businesses
- A central cloud-based system for management and monitoring
- An easy-to-use back end and a dynamic user interface
- The ability to monitor and track customer requests
- An audit module to track the required compliance rules
- Multi-tenant storage for data from different platforms

**Solution**
- Multi-tenant cloud platform in Angular, with a dynamic interface shaped by design thinking
- Access and mapping rights for multiple companies in one environment
- Logging and follow-up of customer requests
- Audit module that tracks which GDPR requirements are met
- Data assets to map data and identify potential risks
- A register to track, monitor and store data breach incidents, with encrypted connections

**Results**
- Organisations keep a close watch over user data and stay in line with the GDPR
- One platform for multiple companies, each with its own access and mapping rights
- Secure, encrypted connections
- Insight into data and potential risks
- Data breaches tracked and recorded in one place

**Our role**: Helios Benelux studied the GDPR in depth before it came into force and delivered the platform on a short timeline.

**FAQ**
- **What does a GDPR compliance platform do?**
  A GDPR compliance platform helps organisations keep track of whether they meet the General Data Protection Regulation, the EU data protection law that has applied since May 2018. The platform Helios Benelux built tracks customer requests, keeps the required rules in an audit module, maps data and risks and records data breaches. Businesses also find information on GDPR policies and the route to compliance.
- **How is data on the platform secured?**
  High-end security was a firm requirement, because the platform itself handles sensitive data. Helios Benelux used encrypted connections and a multi-tenant storage structure, so each company’s data stays separate. Access and mapping rights determine, per company, who may see what. Data breach incidents are tracked, monitored and stored within the platform.
- **Who is this GDPR platform for?**
  The platform was built for an Irish provider that delivers GDPR compliance as a service to other businesses. Because it is multi-tenant, the provider manages several client organisations in one central cloud system, with data from different platforms. Helios Benelux built the web application with Angular and JavaScript, with an easy-to-use back end and a dynamic interface for daily use.

### Magento-webshops in Nederland en Ierland: nieuw platform, optimalisatie en Magento 2

*Magento webshops in the Netherlands and Ireland: new platform, optimisation, Magento 2*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/e-commerce-magento | https://www.heliosbenelux.nl/en/our-work/e-commerce-magento |
| Title tag | Magento-webshops en migratie naar Magento 2 | Helios Benelux | Magento web shops and Magento 2 migration | Helios Benelux |
| Meta description | Drie Magento-projecten: een nieuw platform voor een Nederlandse promotieartikelenleverancier, een Ierse ruitersportwebshop en een upgrade naar Magento 2. | Three Magento projects: a new platform for a Dutch promotional products supplier, an Irish equestrian webshop and an upgrade to Magento 2. |
| Industry / service | Retail & e-commerce / E-commerce | Retail & e-commerce / E-commerce |
| Client | Een Nederlandse leverancier van promotieartikelen, een Ierse ruitersportwinkel (via een Ierse digital agency) en een Nederlands bedrijf in winkel- en onlineverkoop | A Dutch promotional products supplier, an Irish equestrian store (through an Irish digital agency) and a Dutch bricks-and-mortar and online retailer |
| Technology | Magento, Magento 2, JavaScript, XML, CashFlows, Exchequer | |
| Merged from | /casestudy/e-commerce-platform-promotional-product/, /casestudy/maximizing-ecommerce-revenue-through-webshop-optimization/, /casestudy/webshop-upgrade-magento-1-to-magento-2/ | |

#### Nederlands

**In het kort** (55 words): Helios Benelux bouwde en vernieuwde Magento-webshops voor drie retailers: een nieuw platform voor een Nederlandse leverancier van promotieartikelen met meer dan 15.000 producten, een migratie naar Magento voor een grote Ierse ruitersportwinkel en een upgrade van Magento 1 naar Magento 2 voor een Nederlands retailbedrijf. Resultaat: minder verlaten winkelwagens, beter vindbare producten en betere verkoopinzichten.

**Uitdaging**: De Nederlandse leverancier van promotieartikelen, met ruim 10 jaar ervaring en meer dan 15.000 producten, wilde zijn Magento-webshop vernieuwen. Elke leverancier levert productdata in een eigen XML-formaat met eigen productkenmerken, soms meer dan 50.000 productbestanden per leverancier. Een Ierse digital agency moest de webshop van een van de grootste ruitersportwinkels van Ierland onder een krappe deadline van een eigen CMS naar Magento overzetten. En een Nederlands retailbedrijf moest van Magento 1 naar Magento 2, omdat de ondersteuning voor Magento 1 stopte, terwijl een aantal plug-ins in Magento 2 niet bestond en de klantdata complex was.

**Wat de klant vroeg**
- Upgrade van de bestaande Magento-webshop met nieuwe functies, en beheer van leveranciers met verschillende betaalstructuren en productkenmerken
- Eenvoudig beheer en dagelijkse bediening van de webshop
- Migratie van een eigen CMS naar Magento, inclusief de data uit de oude winkel
- Koppeling met de betaalprovider CashFlows en met Exchequer voor financieel beheer en boekhouding
- Migratie van Magento 1 naar Magento 2, met een thema op basis van een Adobe XD-ontwerp
- Overzetten van de database en migratie van modules naar de nieuwe technologie

**Oplossing**
- Webconnector die de XML-bestanden van leveranciers ophaalt, met code aangepast aan elk XML-formaat en een plug-in die de producten in Magento importeert
- Cronjobs die terugkerende taken automatiseren, plus ondersteuning voor het overzetten van XML-bestanden
- Een ordermanagementsysteem (OMS) voor overzichtelijke orderafhandeling
- Magento-webshop op een vooraf ontworpen thema, in iteraties opgeleverd op volgorde van browserprioriteit, op tijd voor de lancering op een evenement
- Datamigratie via csv-bestanden van de klant, een gestroomlijnd afrekenproces en koppelingen met sociale media
- Responsief, overzichtelijk Magento 2-thema met gepersonaliseerde winkelervaring en dynamische productfilters
- Sneller afrekenen met meerdere betaalmethoden, en maatwerkmodules waar plug-ins in Magento 2 ontbraken
- Beheerdashboard voor verkoop, orders, klantenservice en het toekennen van beheerrollen

**Resultaat**
- Minder verlaten winkelwagens
- Eenvoudiger zoeken naar producten en een betere vindbaarheid in zoekmachines
- Uitgebreide verkoopanalyses in een overzichtelijk dashboard
- Betere prestaties en schaalbaarheid, en een goede gebruikservaring op mobiel
- Hogere conversie, meer verkoop en meer omzet voor de Ierse webshop

**Onze rol**: Helios Benelux werkte rechtstreeks voor de twee Nederlandse klanten, met advies vooraf, en als ontwikkelpartner van een Ierse digital agency die een krappe deadline moest halen.

**FAQ**
- **Waarom overstappen van Magento 1 naar Magento 2?**
  Adobe beëindigde de ondersteuning voor Magento 1 in 2020; daarna komen er geen beveiligingsupdates meer. Een Nederlands retailbedrijf liet Helios Benelux daarom zijn webshop naar Magento 2 overzetten, inclusief database, modules en een nieuw thema op basis van een Adobe XD-ontwerp. Waar plug-ins in Magento 2 ontbraken, zijn maatwerkmodules gebouwd. Het resultaat: sneller afrekenen, dynamische productfilters en betere verkoopanalyses.
- **Hoe importeer je productdata van veel leveranciers in Magento?**
  Bij een Nederlandse leverancier van promotieartikelen levert elke leverancier zijn productdata in een eigen XML-formaat, met eigen productkenmerken en soms meer dan 50.000 productbestanden. Helios Benelux bouwde een webconnector die de XML-bestanden ophaalt, paste de code aan elk formaat aan en importeerde de producten met een plug-in in Magento. Cronjobs automatiseren de terugkerende taken, zodat de webshop met ruim 15.000 producten actueel blijft.
- **Welke koppelingen heeft een Magento-webshop nodig?**
  Dat hangt af van je bedrijf. Voor een grote Ierse ruitersportwinkel koppelde Helios Benelux de Magento-webshop aan de betaalprovider CashFlows, aan Exchequer voor financieel beheer en boekhouding en aan sociale media. De bestaande data uit het oude CMS is via csv-bestanden overgezet. Bij de andere projecten kwamen een ordermanagementsysteem, meerdere betaalmethoden en een beheerdashboard met rollen erbij.

#### English

**In short** (60 words): Helios Benelux built and renewed Magento webshops for three retailers: a new platform for a Dutch promotional products supplier with more than 15,000 products, a migration to Magento for one of Ireland’s largest equestrian stores, and a Magento 1 to Magento 2 upgrade for a Dutch retail company. The result: less cart abandonment, easier product search and better sales insight.

**Challenge**: The Dutch promotional products supplier, with more than 10 years of experience and over 15,000 products, wanted to renew its Magento webshop. Every supplier delivers product data in its own XML format with its own product attributes, sometimes more than 50,000 product files per supplier. An Irish digital agency had to move the webshop of one of Ireland’s largest equestrian stores from a custom CMS to Magento on a tight deadline. And a Dutch retail company had to move from Magento 1 to Magento 2 because support for Magento 1 was ending, while several plug-ins did not exist for Magento 2 and the customer data was complex.

**What the client asked for**
- Upgrade of the existing Magento webshop with new features, and management of suppliers with different payment structures and product attributes
- Easy management and day-to-day operation of the webshop
- Migration from a custom CMS to Magento, including the data from the old store
- Integration with the CashFlows payment gateway and with Exchequer for financial management and accounting
- Migration from Magento 1 to Magento 2, with a theme based on an Adobe XD design
- Transfer of the database and migration of modules to the new technology

**Solution**
- A web connector that extracts suppliers’ XML files, with code adapted to each XML format and a plug-in that imports the products into Magento
- Cron jobs that automate recurring tasks, plus support for transferring XML files
- An order management system (OMS) for effective order handling
- A Magento webshop on a pre-designed theme, released in iterations by browser priority, in time for a launch at an event
- Data migration from the client’s CSV files, a streamlined checkout and social media integration
- A responsive, easy-to-navigate Magento 2 theme with personalised shopping and dynamic product filters
- Faster checkout with multiple payment gateways, and custom modules where plug-ins were missing in Magento 2
- An admin dashboard for sales, orders, customer service and assigning administrative roles

**Results**
- Less cart abandonment
- Simpler product search and improved SEO
- Advanced sales analytics in an intuitive dashboard
- Better performance and scalability, and a good experience on mobile
- Higher conversion, more sales and more revenue for the Irish webshop

**Our role**: Helios Benelux worked directly for the two Dutch clients, including upfront consulting, and as the engineering partner of an Irish digital agency facing a tight deadline.

**FAQ**
- **Why move from Magento 1 to Magento 2?**
  Adobe ended support for Magento 1 in 2020, after which no more security updates are released. A Dutch retail company therefore had Helios Benelux move its webshop to Magento 2, including the database, modules and a new theme based on an Adobe XD design. Where plug-ins were missing in Magento 2, custom modules were built. The result: faster checkout, dynamic product filters and better sales analytics.
- **How do you import product data from many suppliers into Magento?**
  At a Dutch promotional products supplier, every supplier delivers product data in its own XML format, with its own product attributes and sometimes more than 50,000 product files. Helios Benelux built a web connector that extracts the XML files, adapted the code to each format and imported the products into Magento with a plug-in. Cron jobs automate recurring tasks, so the webshop with over 15,000 products stays up to date.
- **Which integrations does a Magento webshop need?**
  That depends on your business. For one of Ireland’s largest equestrian stores, Helios Benelux connected the Magento webshop to the CashFlows payment gateway, to Exchequer for financial management and accounting, and to social media. Existing data from the old CMS was moved over using CSV files. The other projects added an order management system, multiple payment gateways and an admin dashboard with roles.

### Fleetmanagement-app, chauffeurscommunicatie en AI-rijscores voor een telematicabedrijf

*Fleet apps, driver messaging and AI driver scorecards for a telematics provider*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/telematics-fleet-management | https://www.heliosbenelux.nl/en/our-work/telematics-fleet-management |
| Title tag | Fleetmanagement-apps en AI-rijscores | Helios Benelux | Fleet management apps and AI driver scores | Helios Benelux |
| Meta description | Een internationale telematica-aanbieder kreeg van Helios een fleetmanagement-app, een communicatie-app voor chauffeurs en AI-scores voor veiliger rijgedrag. | For a global telematics provider, Helios built a fleet management app, a driver–manager communicator and AI scorecards for safer driving. |
| Industry / service | Mobiliteit & logistiek / Mobiele apps | Mobility & logistics / Mobile apps |
| Client | Internationale aanbieder van fleetmanagement, telematica, ELD en voertuigbeveiliging, actief in Afrika, Europa en Zuidoost-Azië | Global provider of fleet management, telematics, ELD and vehicle security services, active in Africa, Europe and South-East Asia |
| Technology | Xamarin, Angular, Ext JS, React, Symfony, Android, iOS, Swift, JavaScript | |
| Merged from | /casestudy/mobile-application-for-optimized-fleet-management/, /casestudy/communicator-application-for-fleet-drivers-and-managers/, /casestudy/ai-led-driver-behavioral-scorecards-to-improve-safety/ | |

#### Nederlands

**In het kort** (51 words): Helios Benelux bouwde voor een internationale aanbieder van fleetmanagement, ELD en voertuigtelematica drie samenhangende oplossingen: native mobiele apps om wagenparken live te volgen, een communicatie-app waarmee fleetmanagers taken aan chauffeurs toewijzen, en een ELD-app met AI-camerabeelden en rijgedragscores. Resultaat: realtime inzicht, minder papierwerk, betere communicatie en meer veiligheid op de weg.

**Uitdaging**: De klant wilde zijn bestaande webgebaseerde fleetmanagementoplossing vernieuwen, zodat vlooteigenaren hun voertuigen altijd en overal kunnen volgen. Daarnaast was er behoefte aan directe communicatie tussen fleetmanagers en chauffeurs, en aan software die gegevens uit de ELD (Electronic Logging Device) verwerkt en rij- en rusttijden bijhoudt. De bestaande API’s waren niet geschikt voor Android en iOS, en omdat de oplossing op vier servers draaide, laadden locaties traag op de kaart.

**Wat de klant vroeg**
- De bestaande webapplicatie omzetten naar native mobiele apps, met een eigen kaart die de live locatie en beweging van meerdere vloten toont
- Realtime communicatie met chauffeurs: taken toewijzen en de status volgen
- Chauffeurs accepteren taken en uploaden een digitale handtekening, op een beveiligd platform
- Registratie van RODS (Record of Duty Status) en HOS (Hours of Service), oftewel dienst-, rij- en rusttijden
- Monitoring van grote wagenparken, inclusief motor, snelheid en kilometerstand, en het volgen van klantverzoeken
- Minder papierwerk voor chauffeurs en fleetmanagers door automatisering

**Oplossing**
- Native mobiele apps (Xamarin) met een eenvoudige, overzichtelijke interface, gebouwd op API’s die uit de bestaande webapplicatie zijn gehaald
- Een eigen kaart zonder Google Maps of Apple Maps, met realtime tracking van meerdere vloten
- Een wachtrij (queue) op serverniveau, zodat locaties sneller op de kaart laden
- GPS-monitoring van het wagenpark met directe meldingen en notificaties
- Een communicator-app voor Android en iOS: taken toewijzen en accepteren, status bijwerken, chatten en na acceptatie en handtekening een kaartweergave
- Beveiliging op orde: de SSL-certificeringseisen gehaald door het TLS-protocol te upgraden, en gebruikers op verschillende locaties herkennen via inloggegevens en locatiekeuze in hun profiel
- Een ELD-app die rij- en rusttijden over tijdzones heen registreert en chauffeurs hun dagplanning, nieuwe opdrachten en bewijs van afronding op één plek geeft
- AI-rijgedragscores en slimme camera’s die dode hoeken zichtbaar maken, met gesproken meldingen waarschuwen voor gevaar en beelden vastleggen als bewijs bij onterechte schadeclaims

**Resultaat**
- Realtime volgen van voertuigen bespaart tijd en kosten en maakt het wagenparkbeheer transparant
- Efficiëntere workflow, betere communicatie en lagere operationele kosten
- Geautomatiseerde fleetprocessen: minder papierwerk en geen dubbel werk voor chauffeurs en managers
- Slimme, digitale registratie van rij- en rusttijden met de ELD
- Minder ongelukken, en chauffeurs zijn beter beschermd tegen onterechte schadeclaims

**Onze rol**: Helios ontwikkelde voor deze klant meerdere softwareproducten op basis van een agile samenwerkingsmodel.

**FAQ**
- **Wat is een ELD en waarom registreer je rij- en rusttijden digitaal?**
  Een ELD (Electronic Logging Device) is een apparaat in het voertuig dat motor- en ritgegevens vastlegt, zoals dienst-, rij- en rusttijden. Helios Benelux bouwde voor een telematica-aanbieder een mobiele app die deze ELD-gegevens verwerkt, ook over verschillende tijdzones heen. Zo houden chauffeurs en fleetmanagers hun registratie bij zonder papierwerk en worden chauffeurs niet overbelast.
- **Hoe maak je van een bestaande fleetmanagement-webapp een native mobiele app?**
  Helios Benelux haalde de relevante API’s uit de bestaande webapplicatie, omdat die niet direct geschikt waren voor Android en iOS, en bouwde daarop native apps met Xamarin. In plaats van Google Maps of Apple Maps kwam er een eigen kaart met realtime posities van meerdere vloten. Een wachtrij op de server zorgt dat locaties snel laden, ook al draait de oplossing op vier servers.
- **Hoe helpen AI-rijgedragscores en slimme camera’s chauffeurs?**
  In de oplossing van Helios Benelux beoordelen AI-scorecards het rijgedrag van chauffeurs. Slimme camera’s maken dode hoeken zichtbaar en waarschuwen met gesproken meldingen voor gevaar. De camerabeelden worden vastgelegd, zodat een chauffeur kan aantonen dat hij niet schuldig was aan een ongeluk. Zo dragen de scores en camera’s bij aan minder ongelukken en bescherming tegen onterechte schadeclaims.

#### English

**In short** (57 words): Helios Benelux built three connected solutions for a global provider of fleet management, ELD and vehicle telematics: native mobile apps to track fleets live, a communicator app that lets fleet managers assign tasks to drivers, and an ELD app with AI camera footage and driver scorecards. The result: real-time visibility, less paperwork, better communication and safer driving.

**Challenge**: The client wanted to renew its existing web-based fleet management solution so fleet owners could monitor their vehicles from anywhere, at any time. It also needed direct communication between fleet managers and drivers, and software that collects data from the ELD (Electronic Logging Device) and keeps track of driving and rest hours. The existing APIs were not compatible with Android and iOS, and because the solution was hosted on four servers, locations loaded slowly on the map.

**What the client asked for**
- Convert the existing web application into native mobile apps, with a custom map showing the live location and movement of multiple fleets
- Real-time communication with drivers: assign tasks and track their status
- Drivers accept tasks and upload a digital signature, on a secure platform
- Tracking of RODS (Record of Duty Status) and HOS (Hours of Service), in other words duty, driving and rest hours
- Monitoring of large fleets, including engine, speed and odometer readings, and tracking of customer requests
- Less paperwork for drivers and fleet managers through automation

**Solution**
- Native mobile apps (Xamarin) with a simple, clear interface, built on APIs extracted from the existing web application
- A custom map without Google Maps or Apple Maps, with real-time tracking of multiple fleets
- A queue at server level so locations load faster on the map
- GPS fleet monitoring with instant alerts and notifications
- A communicator app for Android and iOS: assign and accept tasks, update status, chat, and a map view once a task is accepted and signed
- Security in order: SSL certification criteria met by upgrading the TLS protocol, and users in different locations identified through their login credentials and the location chosen in their profile
- An ELD app that records driving and rest hours across time zones and gives drivers their daily schedule, new jobs and proof of completion in one place
- AI driver behaviour scorecards and smart cameras that show blind spots, warn of danger through voice messages and record footage as evidence against false accident claims

**Results**
- Real-time vehicle tracking saves time and cost and makes fleet management transparent
- More efficient workflow, better communication and lower operational costs
- Automated fleet operations: less paperwork and no repeated tasks for drivers and managers
- Smart, digital record keeping of driving and rest hours with the ELD
- Fewer accidents, and drivers are better protected against false accident claims

**Our role**: Helios developed several software products for this client under an agile engagement model.

**FAQ**
- **What is an ELD and why record driving hours digitally?**
  An ELD (Electronic Logging Device) is an in-vehicle device that records engine and trip data, such as duty, driving and rest hours. Helios Benelux built a mobile app for a telematics provider that processes this ELD data, including across different time zones. Drivers and fleet managers keep their records without paperwork, and drivers are protected from being overworked.
- **How do you turn an existing fleet management web app into a native mobile app?**
  Helios Benelux extracted the relevant APIs from the existing web application, because they were not directly compatible with Android and iOS, and built native apps on top of them with Xamarin. Instead of Google Maps or Apple Maps, it created a custom map with real-time positions of multiple fleets. A server-side queue makes locations load quickly, even though the solution runs on four servers.
- **How do AI driver scorecards and smart cameras help drivers?**
  In the solution Helios Benelux built, AI scorecards assess drivers’ driving behaviour. Smart cameras show blind spots and warn drivers of potential danger through voice messages in real time. The footage is recorded, so a driver can prove they were not at fault in an accident. Together, the scorecards and cameras help reduce accidents and protect drivers from false claims.

### Blockchain- en AI-platform voor veilige, transparante voetbaltransfers

*Blockchain and AI platform for secure, transparent football transfers*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/ai-blockchain-based-platform-for-empowering-football-transfers | https://www.heliosbenelux.nl/en/our-work/ai-blockchain-based-platform-for-empowering-football-transfers |
| Title tag | Blockchain en AI voor voetbaltransfers | Helios Benelux | Blockchain and AI for football transfers | Helios Benelux |
| Meta description | Een SaaS-platform op Hyperledger waarop clubs, agenten en spelers transfers veilig, transparant en volgens de regels afhandelen. | A SaaS platform on Hyperledger where clubs, agents and players handle transfers securely, transparently and in line with the regulations. |
| Industry / service | Sport / Blockchain | Sports / Blockchain |
| Client | Initiatiefnemer van een transferplatform voor voetbalcompetities | Founder of a transfer platform for football leagues |
| Technology | Hyperledger, MySQL, React | |

#### Nederlands

**In het kort** (53 words): Helios Benelux bouwde voor een initiatiefnemer in de voetbalwereld een SaaS-platform op blockchain (Hyperledger) voor transfers van individuele spelers. Clubs, agenten en spelers wisselen er veilig informatie uit, volgen biedingen en transferstatus realtime en tekenen contracten digitaal. AI-analyses ondersteunen betere prestaties. Het resultaat: transfers die eenvoudiger, transparanter en aantoonbaar volgens de regels verlopen.

**Uitdaging**: In 2018 kwam de klant met het idee voor software waarmee voetbalcompetities transfers van individuele spelers eenvoudig en volgens de regels via blockchain kunnen afhandelen. De afstemming tussen clubs moest efficiënter, en spelers moesten meer transparantie en vertrouwen krijgen in het proces. Alle communicatie tussen competities, clubs en agenten moest daarbij zeer goed beveiligd zijn.

**Wat de klant vroeg**
- Een SaaS-platform voor voetbalprofessionals, competities en transfers
- Beveiligde communicatie op basis van blockchain, met hoge beveiliging voor contact tussen competities
- Een soepele overgang van een speler van de ene club naar de andere
- Transparante, onveranderlijke gegevens met aantoonbare herkomst (provenance) en redundantie
- AI-gestuurde voorspellende analyses om prestaties te verbeteren
- Een mobiele app bij het platform

**Oplossing**
- Een SaaS-platform dat transfers vereenvoudigt, met snelle prijsvorming en beveiligde voetbalcontracten
- Biedingsinteresse wordt alleen geaccepteerd van gecertificeerde clubs, na authenticatie
- Realtime updates van transferprijs en -status voor clubs, en een dashboard met de gedetailleerde transferstatus voor spelers
- Digitale handtekening voor contracten en veilige, toegankelijke opslag van geverifieerde contracten
- Agenten beheren transferprocessen en communiceren veilig met clubs; een mobiele app verbindt spelers en clubleden
- Bevestiging dat elke transfer aan de regelgeving voldoet

**Resultaat**
- Informatie wordt veilig uitgewisseld tussen clubs, agenten en spelers
- Betere communicatie tussen spelers en clubs
- Transfers verlopen transparant, met onveranderlijke en controleerbare gegevens
- Naleving van de regelgeving wordt per transfer bevestigd

**Onze rol**: Het AI-team van Helios werkte samen met blockchainspecialisten om deze oplossing te bouwen.

**FAQ**
- **Waarom gebruik je blockchain voor voetbaltransfers?**
  Blockchain is een gedeeld register waarin gegevens niet ongemerkt kunnen worden gewijzigd. Voor voetbaltransfers betekent dat: elke stap, van bieding tot ondertekend contract, is vastgelegd en controleerbaar voor alle partijen. In het platform dat Helios Benelux bouwde, zorgt blockchain voor transparantie, onveranderlijke gegevens, aantoonbare herkomst en redundantie, en voor beveiligde communicatie tussen competities, clubs en agenten.
- **Welke technologie zit achter het transferplatform?**
  Het voetbaltransferplatform van Helios Benelux draait op Hyperledger, een open-source blockchainframework voor zakelijke toepassingen waarbij bekende partijen samenwerken. Daarnaast gebruikt het platform MySQL voor gegevensopslag en React voor de webinterface. Het AI-team van Helios werkte samen met blockchainspecialisten, en AI-gestuurde voorspellende analyses ondersteunen prestaties. Er hoort ook een mobiele app bij het platform.
- **Wie gebruiken het platform en wat kunnen ze ermee?**
  Het platform van Helios Benelux is bedoeld voor clubs, spelersagenten en spelers. Gecertificeerde clubs brengen geauthenticeerde biedingen uit en zien transferprijs en -status realtime. Agenten beheren het transferproces en communiceren veilig met clubs. Spelers volgen hun transfer in een dashboard. Contracten worden digitaal ondertekend, veilig opgeslagen en getoetst aan de regelgeving.

#### English

**In short** (58 words): Helios Benelux built a SaaS platform on blockchain (Hyperledger) for individual football player transfers, for a founder with a vision for football leagues. Clubs, agents and players exchange information securely, follow bids and transfer status in real time and sign contracts digitally. AI analytics support better performance. The result: transfers that are simpler, more transparent and demonstrably compliant.

**Challenge**: In 2018 the client came up with the idea for software that lets football leagues handle individual player transfers simply and compliantly through blockchain. Coordination between clubs had to become more efficient, and players needed more transparency and confidence in the process. All interaction between leagues, clubs and agents also had to be highly secure.

**What the client asked for**
- A SaaS platform for football professionals, leagues and transfers
- Secure blockchain-based communication, with high security for interactions between leagues
- A smooth transfer of a player from one club to another
- Transparent, immutable data with provenance and redundancy
- AI-driven predictive analytics to improve performance
- A mobile app for the platform

**Solution**
- A SaaS platform that simplifies transfers, with rapid price discovery and secure football contracts
- Bidding interest is only accepted from certified clubs, after authentication
- Real-time updates of transfer price and status for clubs, and a dashboard with detailed transfer status for players
- Digital signatures for contracts and secure, accessible storage of verified contracts
- Agents manage transfer processes and interact securely with clubs; a mobile app connects players and club members
- Confirmation that every transfer meets regulatory requirements

**Results**
- Information is exchanged securely between clubs, agents and players
- Better communication between players and clubs
- Transfers are transparent, with immutable and verifiable data
- Regulatory compliance is confirmed for each transfer

**Our role**: Helios’s AI team worked alongside blockchain experts to build this solution.

**FAQ**
- **Why use blockchain for football transfers?**
  A blockchain is a shared ledger in which data cannot be changed unnoticed. For football transfers, that means every step, from bid to signed contract, is recorded and verifiable by all parties. In the platform Helios Benelux built, blockchain provides transparency, immutable data, provenance and redundancy, as well as secure communication between leagues, clubs and agents.
- **Which technology is behind the transfer platform?**
  The football transfer platform Helios Benelux built runs on Hyperledger, an open-source blockchain framework for business use cases in which known parties work together. It also uses MySQL for data storage and React for the web interface. Helios’s AI team worked with blockchain experts, and AI-driven predictive analytics support performance. The platform also comes with a mobile app.
- **Who uses the platform and what can they do with it?**
  The platform Helios Benelux built is meant for clubs, player agents and players. Certified clubs place authenticated bids and see transfer price and status in real time. Agents manage the transfer process and interact securely with clubs. Players follow their transfer in a dashboard. Contracts are signed digitally, stored securely and checked against the regulations.

### AI-herkenning van auto’s op foto’s voor een Europese occasionhandel

*AI car recognition from photos for a European used-car business*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/ai-driven-car-recognition-system | https://www.heliosbenelux.nl/en/our-work/ai-driven-car-recognition-system |
| Title tag | AI-herkenning van auto’s op foto’s | Helios Benelux | AI car recognition from photos | Helios Benelux |
| Meta description | Een Europese occasionspecialist laat auto’s op verkoopfoto’s automatisch herkennen op merk en model, en beheert prijzen per type, merk en model. | A European used-car leader automatically recognises cars by brand and model in sellers’ photos, and manages prices by type, brand and model. |
| Industry / service | Automotive / AI & computer vision | Automotive / AI & computer vision |
| Client | Toonaangevend Europees bedrijf in gebruikte auto’s | Leading European used-car business |
| Technology | Python, TensorFlow, Android, iOS, AngularJS | |

#### Nederlands

**In het kort** (55 words): Helios Benelux bouwde voor een toonaangevend Europees bedrijf in gebruikte auto’s een AI-platform dat auto’s herkent op foto’s die verkopers online plaatsen. Het systeem onderscheidt merk en model, deelt auto’s automatisch in segmenten in en koppelt prijsbeheer aan type, merk en model. Zo is het proces geautomatiseerd en kost de online verkoop veel minder handwerk.

**Uitdaging**: De klant wilde zijn online verkoop verbeteren met een systeem dat auto’s herkent aan de hand van foto’s en het exterieur, en daarbij merk en model onderscheidt. Het importeren en beheren van gegevens over nieuwe en gebruikte auto’s was omslachtig. Daarnaast moesten prijsparameters worden bepaald voor veel auto’s en modellen, en moest de oplossing werken met verschillende soorten video en camera’s.

**Wat de klant vroeg**
- Een AI-platform dat gebruikte auto’s online herkent en onderscheidt
- Automatische segmentatie van occasions op model
- Prijsbeheer op basis van type, merk en model
- Een module die werkt met video en verschillende camera’s
- Mobiele apps bij het platform
- Een prettige gebruikerservaring met een modern JavaScript-framework

**Oplossing**
- Automatisch onderscheid tussen nieuwe en gebruikte auto’s
- AI-segmentatie op basis van de foto’s die verkopers plaatsen (Python en TensorFlow)
- Realtime segmentatie met één klik
- Prijsbeheer per autotype, model en merk
- Getest op compatibiliteit met verschillende video- en cameratypes, met apps voor Android en iOS
- Een intuïtieve gebruikersinterface in AngularJS

**Resultaat**
- Auto’s worden efficiënt herkend op de online geplaatste foto’s
- Prijsbeheer per type, merk en model op één plek
- Het proces is geautomatiseerd, met veel minder handmatig werk

**FAQ**
- **Hoe herkent AI een auto op een foto?**
  Computer vision is het onderdeel van AI dat computers leert beelden te interpreteren. Een model wordt getraind op veel voorbeeldfoto’s en leert zo kenmerken te herkennen. In het platform dat Helios Benelux bouwde voor een Europese occasionhandel, herkent het systeem elementen in de foto’s die verkopers online plaatsen, en onderscheidt het daarmee merk en model van de auto.
- **Welke technologie is gebruikt voor de autoherkenning?**
  Helios Benelux bouwde het herkenningsplatform met Python en TensorFlow, het veelgebruikte open-source framework voor machine learning van Google. De gebruikersinterface is gemaakt in AngularJS en er zijn mobiele apps voor Android en iOS. De oplossing is getest op compatibiliteit met verschillende video- en cameratypes, zodat beelden uit uiteenlopende bronnen kunnen worden verwerkt.
- **Hoe helpt automatische autoherkenning bij prijsbeheer?**
  Zodra het platform van Helios Benelux een auto heeft herkend en ingedeeld op type, merk en model, kan de prijs op basis van die segmentatie worden beheerd. Dat was nodig omdat de klant prijsparameters moest bepalen voor veel auto’s en modellen. Door herkenning en segmentatie te automatiseren, is het importeren en beheren van autogegevens veel minder handwerk.

#### English

**In short** (53 words): Helios Benelux built an AI platform for a leading European used-car business that recognises cars in the photos sellers post online. The system distinguishes brand and model, segments cars automatically and links price management to car type, brand and model. The process is now automated, and selling online takes far less manual effort.

**Challenge**: The client wanted to improve its online sales with a system that recognises cars from images and exteriors and distinguishes brand and model. Importing and managing data on new and used cars was cumbersome. Pricing parameters also had to be defined for many cars and models, and the solution had to work with different video and camera types.

**What the client asked for**
- An AI platform that recognises and distinguishes used cars online
- Automated segmentation of used cars by model
- Price management based on type, brand and model
- A module that works with video and different camera types
- Mobile apps for the platform
- A strong user experience with a modern JavaScript framework

**Solution**
- Automatic distinction between new and used cars
- AI segmentation based on the images sellers post (Python and TensorFlow)
- Real-time, one-click segmentation
- Price management by car type, model and brand
- Compatibility tested with different video and camera types, with apps for Android and iOS
- An intuitive user interface built in AngularJS

**Results**
- Cars are recognised efficiently from the photos posted online
- Price management by type, brand and model in one place
- The process is automated, with far less manual work

**FAQ**
- **How does AI recognise a car in a photo?**
  Computer vision is the field of AI that teaches computers to interpret images. A model is trained on many example images and learns to recognise their features. In the platform Helios Benelux built for a European used-car business, the system recognises elements in the photos sellers post online and uses them to distinguish the car’s brand and model.
- **Which technology was used for the car recognition?**
  Helios Benelux built the recognition platform with Python and TensorFlow, Google’s widely used open-source machine learning framework. The user interface was built in AngularJS, and there are mobile apps for Android and iOS. The solution was tested for compatibility with different video and camera types, so images from a range of sources can be processed.
- **How does automatic car recognition help with pricing?**
  Once the platform Helios Benelux built has recognised a car and classified it by type, brand and model, its price can be managed based on that segmentation. This mattered because the client had to define pricing parameters for many cars and models. Automating recognition and segmentation means importing and managing car data takes far less manual work.

### Vernieuwd SaaS-platform voor autoverzekeringen, verkocht via dealers en callcenters

*Rebuilt SaaS platform for car insurance sold through car dealers and call centres*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/an-online-platform-for-car-insurance | https://www.heliosbenelux.nl/en/our-work/an-online-platform-for-car-insurance |
| Title tag | SaaS-platform voor autoverzekeringen | Helios Benelux | SaaS platform for car insurance | Helios Benelux |
| Meta description | Een verzekeringsmakelaar liet zijn boekingsplatform voor autoverzekeringen herbouwen als SaaS-platform voor 150 autodealers en ruim 200 agenten. | An insurance broker had its car insurance booking platform rebuilt as a SaaS platform for 150 car dealers and more than 200 call centre agents. |
| Industry / service | Verzekeringen / SaaS-productontwikkeling | Insurance / SaaS product engineering |
| Client | Gevestigde verzekeringsmakelaar, gesteund door een van de grootste verzekeraars van Europa | Established insurance broker, backed by one of Europe’s largest insurance organisations |
| Key figure | 150 autodealers in het verkoopnetwerk | 150 car dealers in the sales network |
| Technology | .NET, C#, JavaScript, MySQL | |

#### Nederlands

**In het kort** (56 words): Helios Benelux herbouwde voor een gevestigde verzekeringsmakelaar, gesteund door een van de grootste verzekeraars van Europa, het boekingsplatform voor autoverzekeringen. Het platform wordt gebruikt door 150 autodealers en callcenters met ruim 200 agenten. Het werd een SaaS-webapplicatie met automatische premieberekening, een beheerdashboard, een koppeling met het voertuigregistratiesysteem SAMS en analytics. Resultaat: eenvoudiger beheer en extra inkomsten.

**Uitdaging**: De makelaar verkocht autoverzekeringen via een netwerk van 150 autodealers en marketingcallcenters met ruim 200 agenten, met een eigen boekingsplatform. De backend van dat platform gaf problemen en de frontend was niet intuïtief en lastig in gebruik. De klant wilde het platform volledig opnieuw laten ontwerpen en ontwikkelen.

**Wat de klant vroeg**
- Het platform opnieuw ontwerpen en ontwikkelen, met nieuwe functies
- Een beheersysteem met dashboard voor overzicht en eenvoudig beheer
- Een geoptimaliseerde backend

**Oplossing**
- Een SaaS-webapplicatie voor autoverzekeringen, gericht op autodealers
- Automatische berekening van premiebedragen
- Een dashboard dat door meerdere beheerders kan worden ingericht
- Een web-API-koppeling met SAMS, het voertuigregistratiesysteem
- Koppelingen met externe diensten voor massamailings en het opvragen van voertuiggegevens
- Analytics voor het beheer van platform en klanten, plus een mobiele app

**Resultaat**
- Eenvoudiger beheer van verzekeringen en klanten
- Extra inkomsten voor de makelaar
- Rapportages en analytics die zorgen voor betere klantbetrokkenheid
- Een nieuwe, robuuste oplossingsarchitectuur

**Onze rol**: Helios was de denkpartner van de klant en leverde een nieuwe, robuuste oplossingsarchitectuur.

**FAQ**
- **Met welke systemen is het verzekeringsplatform gekoppeld?**
  Het autoverzekeringsplatform dat Helios Benelux herbouwde, is via een web-API gekoppeld aan SAMS, een voertuigregistratiesysteem. Daarnaast zijn er koppelingen met externe diensten voor massamailings en voor het opvragen van voertuiggegevens. Door deze integraties hoeven dealers en callcenteragenten minder gegevens handmatig in te voeren en kan de premie automatisch worden berekend.
- **Voor wie is het platform bedoeld?**
  Het platform van Helios Benelux is gebouwd voor een verzekeringsmakelaar die autoverzekeringen verkoopt via 150 autodealers en marketingcallcenters met ruim 200 agenten. Dealers en agenten sluiten er verzekeringen af met automatische premieberekening. Beheerders werken met een dashboard dat meerdere admins zelf kunnen inrichten, en analytics geven inzicht in platform en klanten. Er is ook een mobiele app.
- **Welke technologie is gebruikt?**
  Helios Benelux herbouwde het autoverzekeringsplatform met .NET en C# voor de applicatielogica, JavaScript voor de gebruikersinterface en MySQL als database. Het platform is opgezet als SaaS-webapplicatie, zodat dealers en callcenters het via de browser gebruiken. Helios trad op als denkpartner van de klant en leverde een nieuwe, robuuste oplossingsarchitectuur.

#### English

**In short** (66 words): Helios Benelux rebuilt the car insurance booking platform of an established insurance broker backed by one of Europe’s largest insurance organisations. The platform is used by 150 car dealers and call centres with more than 200 agents. It became a SaaS web application with automatic premium calculation, an admin dashboard, integration with the SAMS vehicle registration system and analytics. The result: easier management and additional revenue.

**Challenge**: The broker sold car insurance through a network of 150 car dealers and marketing call centres with more than 200 agents, using its own booking platform. The platform’s backend caused problems, and the frontend lacked intuitiveness and ease of use. The client wanted the platform fully redesigned and redeveloped.

**What the client asked for**
- Redesign and redevelop the platform, with new features
- An admin system with a dashboard for tracking and easy management
- An optimised backend

**Solution**
- A SaaS web application for car insurance, aimed at vehicle dealers
- Automatic calculation of premium amounts
- A dashboard that multiple admins can configure
- A web API integration with SAMS, the vehicle registration system
- Third-party integrations for mass mailing and tracking vehicle information
- Analytics for managing the platform and customers, plus a mobile app

**Results**
- Easier management of insurance policies and customers
- An additional revenue stream for the broker
- Reporting and analytics that enable better engagement
- A new, robust solution architecture

**Our role**: Helios acted as the client’s thinking partner and delivered a new, robust solution architecture.

**FAQ**
- **Which systems is the insurance platform integrated with?**
  The car insurance platform Helios Benelux rebuilt is connected through a web API to SAMS, a vehicle registration system. It also integrates with third-party services for mass mailing and for tracking vehicle information. These integrations mean dealers and call centre agents enter less data by hand, and premiums can be calculated automatically.
- **Who is the platform for?**
  The platform Helios Benelux built serves an insurance broker that sells car insurance through 150 car dealers and marketing call centres with more than 200 agents. Dealers and agents book policies with automatic premium calculation. Administrators work with a dashboard that multiple admins can configure, and analytics give insight into the platform and customers. There is also a mobile app.
- **Which technology was used?**
  Helios Benelux rebuilt the car insurance platform with .NET and C# for the application logic, JavaScript for the user interface and MySQL as the database. The platform is set up as a SaaS web application, so dealers and call centres use it in the browser. Helios acted as the client’s thinking partner and delivered a new, robust solution architecture.

### Cloud-ERP voor kinderopvang met apps voor directie, medewerkers en ouders

*Cloud ERP for childcare centres with apps for directors, teachers and parents*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/cloud-based-erp-solution-for-child-care-centers | https://www.heliosbenelux.nl/en/our-work/cloud-based-erp-solution-for-child-care-centers |
| Title tag | Cloud-ERP en apps voor kinderopvang | Helios Benelux | Cloud ERP and apps for childcare centres | Helios Benelux |
| Meta description | Een Amerikaanse kinderopvangorganisatie met ruim 20 jaar ervaring automatiseerde haar beheer met een modulair cloud-ERP, ook geschikt voor andere centra. | A US childcare provider with more than 20 years of experience automated its management with a modular cloud ERP that other centres can use too. |
| Industry / service | Kinderopvang / SaaS-productontwikkeling | Childcare / SaaS product engineering |
| Client | Aanbieder van kinderdagopvang in de Verenigde Staten, met ruim 20 jaar ervaring | Day care provider in the United States, with more than 20 years of experience |
| Key figure | 350+ schermen ontworpen | 350+ screens designed |
| Technology | .NET, Ext JS, Android, iOS | |

#### Nederlands

**In het kort** (56 words): Helios Benelux bouwde voor een Amerikaanse kinderopvangorganisatie met ruim twintig jaar ervaring een cloudgebaseerd ERP-systeem, uitgewerkt vanuit een eisendocument van 350 pagina’s en geschikt voor andere kinderdagverblijven. Directie, pedagogisch medewerkers en ouders werken via een webportaal en mobiele apps met aanwezigheid, inspecties, een noodmodule en rapportages. Het resultaat: geautomatiseerd beheer en transparantie voor medewerkers en ouders.

**Uitdaging**: De klant wilde software die het beheer van een kinderdagverblijf eenvoudig maakt, en die ook door andere kinderdagverblijven goed te gebruiken is. Het eisendocument telde 350 pagina’s. De applicatie moest modulair worden opgebouwd in Ext JS, een complex en niet open-source framework, en binnen de afgesproken termijn moesten meer dan 350 schermen worden ontworpen.

**Wat de klant vroeg**
- Een cloudgebaseerd ERP-systeem op actuele technologie
- Een intuïtief ontwerp voor eenvoudig beheer
- Transparantie in het systeem voor de veiligheid van kinderen
- Een dynamische kalender voor monitoring
- Betere communicatie tussen alle betrokkenen
- Webportaal en mobiele apps voor directie, pedagogisch medewerkers en ouders

**Oplossing**
- Aanpasbare, onderling verbonden modules als ERP-pakket
- Een aanpasbaar aanwezigheidsoverzicht
- Een efficiënte voorziening voor inspecties
- Een noodmodule (emergency bin)
- Een beheerportaal en mobiele apps voor Android en iOS voor elke doelgroep
- Aanpasbare rapportages

**Resultaat**
- Geautomatiseerd beheer van het kinderdagverblijf
- Transparantie in de dagelijkse gang van zaken voor medewerkers en ouders
- Een eenvoudige, intuïtieve frontend
- Rapportages in realtime

**FAQ**
- **Wat is een ERP-systeem voor kinderopvang?**
  Een ERP-systeem (Enterprise Resource Planning) brengt de bedrijfsprocessen van een organisatie samen in één softwarepakket. Voor kinderopvang gaat het om zaken als aanwezigheid, planning, inspecties, communicatie en rapportages. Helios Benelux bouwde zo’n cloud-ERP voor een Amerikaanse kinderopvangorganisatie, met aanpasbare, onderling verbonden modules, zodat ook andere kinderdagverblijven het systeem kunnen gebruiken.
- **Hoe zorgt het systeem voor transparantie en veiligheid van kinderen?**
  Transparantie voor de veiligheid van kinderen was een kerneis van het kinderopvang-ERP dat Helios Benelux bouwde. Directie, pedagogisch medewerkers en ouders hebben elk een eigen portaal of mobiele app. Een aanpasbaar aanwezigheidsoverzicht, een dynamische kalender, een inspectievoorziening en een noodmodule geven inzicht in wat er gebeurt, en rapportages zijn in realtime beschikbaar.
- **Welke technologie is gebruikt en hoe is de omvang beheersbaar gehouden?**
  Helios Benelux bouwde het kinderopvang-ERP met .NET en Ext JS, met mobiele apps voor Android en iOS. Ext JS is een uitgebreid, niet open-source JavaScript-framework voor complexe zakelijke applicaties. Met een eisendocument van 350 pagina’s en meer dan 350 schermen koos Helios voor een modulaire opbouw, zodat het systeem in losse, onderling verbonden onderdelen kon worden ontwikkeld en aangepast.

#### English

**In short** (61 words): Helios Benelux built a cloud-based ERP system for a US childcare provider with more than twenty years of experience, based on a 350-page requirements document and suitable for other day care centres. Directors, teachers and parents use a web portal and mobile apps for attendance, inspections, an emergency module and reports. The result: automated management and transparency for teachers and parents.

**Challenge**: The client wanted software that makes day care management simple and that other day care centres could use well too. The requirements document ran to 350 pages. The application had to be built modularly in Ext JS, a complex framework that is not open source, and more than 350 screens had to be designed within the agreed timeline.

**What the client asked for**
- A cloud-based ERP system built on current technology
- An intuitive UI design for easy management
- Transparency in the system for children’s safety
- A dynamic calendar for monitoring
- Better communication between all stakeholders
- Web portal and mobile apps for the managing director, teachers and parents

**Solution**
- Customisable, interconnected modules as an ERP package
- A customised attendance view
- An efficient inspection facility
- An emergency bin module
- An admin portal and mobile apps for Android and iOS for each stakeholder
- Customisable reports

**Results**
- Automated day care management
- Operational transparency for teachers and parents
- An easy, intuitive frontend
- Real-time reports

**FAQ**
- **What is an ERP system for childcare?**
  An ERP (Enterprise Resource Planning) system brings an organisation’s business processes together in one software package. For childcare, that covers attendance, scheduling, inspections, communication and reports. Helios Benelux built a cloud ERP of this kind for a US childcare provider, with customisable, interconnected modules so other day care centres can use the system as well.
- **How does the system support transparency and children’s safety?**
  Transparency for children’s safety was a core requirement of the childcare ERP Helios Benelux built. Directors, teachers and parents each have their own portal or mobile app. A customised attendance view, a dynamic calendar, an inspection facility and an emergency module show what is happening, and reports are available in real time.
- **Which technology was used, and how was the scale kept manageable?**
  Helios Benelux built the childcare ERP with .NET and Ext JS, with mobile apps for Android and iOS. Ext JS is an extensive JavaScript framework for complex business applications that is not open source. With a 350-page requirements document and more than 350 screens, Helios chose a modular structure, so the system could be developed and adapted in separate, interconnected parts.

### Online marktplaats en apps voor lokale ambachtelijke producenten in Zwitserland

*Online marketplace and apps for local artisan producers in Switzerland*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/e-commerce-platform-for-local-artisans | https://www.heliosbenelux.nl/en/our-work/e-commerce-platform-for-local-artisans |
| Title tag | Marktplaats en apps voor lokale makers | Helios Benelux | Marketplace and apps for local artisans | Helios Benelux |
| Meta description | Een Zwitserse handelaar in ambachtelijke specialiteiten kreeg een webplatform en mobiele apps waarop lokale makers hun producten verkopen. | A Swiss trader in artisan specialities got a web platform and mobile apps where local makers sell and promote their products. |
| Industry / service | Retail & e-commerce / E-commerce | Retail & e-commerce / E-commerce |
| Client | Zwitserse handelaar in ambachtelijke specialiteiten | Swiss trader in artisan speciality goods |
| Technology | PHP, Symfony, MySQL, SQLite, Android, iOS | |

#### Nederlands

**In het kort** (54 words): Helios Benelux bouwde voor een Zwitserse handelaar in ambachtelijke specialiteiten een online marktplaats met web- en mobiele apps. Lokale makers, zoals boeren, bakkers, slagers, brouwers en distilleerders, registreren zich eenvoudig en verkopen hun producten. Klanten kopen bij meerdere makers op één plek. Het resultaat: lagere transactiekosten, betere e-commerce-analyses en meer inkomen voor de makers.

**Uitdaging**: De klant wilde lokale makers een eenvoudig online platform geven om ambachtelijke en handgemaakte producten te verkopen en te promoten. De zoekfunctie en de conversie van productpagina’s moesten beter. De deadline was relatief kort en de eisen veranderden tijdens het project regelmatig.

**Wat de klant vroeg**
- Een online marktplaats voor de aan- en verkoop van ambachtelijke en handgemaakte producten
- Een intuïtieve, interactieve gebruikersinterface
- Koppelingen met meerdere betaalproviders
- Een model met meerdere partijen: klant, maker en beheerder
- E-commerce-tracking

**Oplossing**
- Webapp en mobiele apps (Android en iOS) voor het kopen en verkopen van ambachtelijke producten
- Drie rollen in één platform: klant, maker en back-office-beheerder
- Overzichtelijke e-commerce-dashboards voor elke rol
- Koppelingen met meerdere betaalproviders
- Eenvoudige registratie en stevige authenticatie voor makers
- Delen via sociale kanalen zoals WhatsApp, Facebook en Instagram

**Resultaat**
- Eén plek voor lokale ambachtelijke producten
- Een aantrekkelijke gebruikersinterface en gebruikservaring
- Effectieve tracking van e-commerce-analyses
- Lagere transactiekosten
- Meer klanten en een beter inkomen voor lokale makers

**Onze rol**: Het team van Helios ontwikkelde de webapp en de mobiele apps waarmee mensen unieke producten van meerdere makers kopen.

**FAQ**
- **Wat is een marktplaats met meerdere partijen voor ambachtelijke producten?**
  Een marktplaats met meerdere partijen brengt kopers, verkopers en een beheerder samen in één platform. Bij dit Zwitserse project bouwde Helios Benelux drie rollen: klanten die producten kopen, ambachtelijke makers die zich registreren en hun aanbod beheren, en een back-office-beheerder. Elke rol heeft een eigen e-commerce-dashboard, zodat iedereen alleen ziet wat voor hem of haar relevant is.
- **Met welke technologie is het ambachtelijke e-commerceplatform gebouwd?**
  Het platform voor de Zwitserse handelaar draait op PHP met het Symfony-framework en een MySQL-database. Daarnaast bouwde Helios Benelux mobiele apps voor Android en iOS, met SQLite voor lokale opslag op het toestel. Symfony is een veelgebruikt PHP-framework voor webapplicaties die moeten groeien, en MySQL en SQLite zijn breed ondersteunde databases voor respectievelijk de server en de mobiele app.
- **Hoe helpt zo’n platform lokale makers om meer te verkopen?**
  Op het platform dat Helios Benelux bouwde, registreren lokale makers zoals boeren, bakkers en brouwers zich eenvoudig en verkopen ze direct online. Ze delen hun producten via WhatsApp, Facebook en Instagram. Klanten vinden het aanbod van meerdere makers op één plek. Volgens de klant leverde dat de makers een groter klantenbestand en een beter inkomen op, bij lagere transactiekosten.

#### English

**In short** (56 words): Helios Benelux built an online marketplace with web and mobile apps for a Swiss trader in artisan specialities. Local makers such as farmers, bakers, butchers, brewers and distillers register easily and sell their goods. Customers buy from several makers in one place. The result: lower transaction costs, better e-commerce analytics and higher income for the makers.

**Challenge**: The client wanted to give local makers a simple online platform to sell and promote artisanal and handcrafted goods. Search and the conversion rate of product pages needed to improve. The deadline was relatively short and the requirements shifted regularly during the project.

**What the client asked for**
- An online marketplace for buying and selling artisanal and handcrafted goods
- An intuitive, interactive user interface
- Integration with multiple payment gateways
- A multi-stakeholder model: customer, artisan and admin
- E-commerce tracking

**Solution**
- Web app and mobile apps (Android and iOS) for buying and selling artisanal goods
- Three roles in one platform: customer, artisan and back-office admin
- Clear e-commerce dashboards for each role
- Integration with multiple payment gateways
- Easy registration and robust authentication for artisans
- Social sharing through channels such as WhatsApp, Facebook and Instagram

**Results**
- One place to find local artisanal goods
- An appealing user interface and user experience
- Effective e-commerce analytics tracking
- Lower transaction costs
- A larger customer base and better income for local artisans

**Our role**: The Helios team developed the web and mobile apps that let people buy unique products from multiple artisans.

**FAQ**
- **What is a multi-stakeholder marketplace for artisan products?**
  A multi-stakeholder marketplace brings buyers, sellers and an operator together in one platform. For this Swiss project, Helios Benelux built three roles: customers who buy products, artisans who register and manage what they offer, and a back-office admin. Each role has its own e-commerce dashboard, so everyone sees only what is relevant to them.
- **Which technology was used to build the artisan e-commerce platform?**
  The platform for the Swiss trader runs on PHP with the Symfony framework and a MySQL database. Helios Benelux also built mobile apps for Android and iOS, using SQLite for local storage on the device. Symfony is a widely used PHP framework for web applications that need to grow, while MySQL and SQLite are well-supported databases for the server and the mobile app respectively.
- **How does a platform like this help local makers sell more?**
  On the platform Helios Benelux built, local makers such as farmers, bakers and brewers register easily and sell directly online. They share their products through WhatsApp, Facebook and Instagram. Customers find goods from several makers in one place. According to the client, this gave the artisans a larger customer base and better income, at lower transaction costs.

### E-learningplatform met certificering voor managementtraining in Amsterdam

*E-learning platform with certification for management training in Amsterdam*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/e-learning-platform | https://www.heliosbenelux.nl/en/our-work/e-learning-platform |
| Title tag | E-learningplatform met certificering | Helios Benelux | E-learning platform with certification | Helios Benelux |
| Meta description | Een Amsterdamse aanbieder van professionele opleidingen kreeg een e-learningplatform met zelfstudiemodules, voortgangsregistratie en QIP-certificering. | An Amsterdam provider of professional training got an e-learning platform with self-paced modules, progress tracking and QIP certification. |
| Industry / service | Onderwijs / Webplatform | Education / Web platform |
| Client | Aanbieder van professionele opleidingen in Amsterdam | Professional training provider in Amsterdam |
| Technology | .NET, Angular, Joomla, MySQL | |

#### Nederlands

**In het kort** (50 words): Helios Benelux bouwde voor een Amsterdamse opleider een e-learningplatform waarop managers in hun eigen tempo leiderschaps- en managementvaardigheden ontwikkelen. Het platform combineert een leeromgeving, ledenbeheer en automatische QIP-certificering op basis van online activiteit. HR-afdelingen volgen de voortgang per medewerker. Het resultaat: leren via meerdere kanalen en dashboards met direct inzicht.

**Uitdaging**: De klant bood professionele trainingen aan het hoger management en verstrekte QIP-certificaten op basis van de online activiteiten van leden. Daarvoor was een zelfstudieplatform nodig met complexe berekeningen voor de certificering. Bestaande gegevens moesten uit Joomla worden gehaald, en het team moest zich een nieuwe technologie eigen maken.

**Wat de klant vroeg**
- Een online leerplatform
- Een leermanagementsysteem (LMS) voor leden
- Beloningen en certificering gekoppeld aan de leermodules
- Beheer van gebruikers-ID’s en toegangsrechten
- Ledenbeheer voor geregistreerde gebruikers

**Oplossing**
- Superbeheerder: inschrijving van gebruikers en voortgang per cursus volgen
- Instellen van QIP-certificering per gebruiker of organisatie
- Automatische e-mailmeldingen zodra een gebruiker een niveau afrondt
- HR-afdeling: voortgang per medewerker en per bedrijf, inclusief QIP-voortgang en ledenbeheer
- Individuele deelnemers: registratie als lid, een eigen trainingstracker en automatische kwalificatie voor QIP
- Deelnemers geven HR-professionals zelf toegang tot hun profiel

**Resultaat**
- Leren via meerdere kanalen (omnichannel)
- Eenvoudige toegang tot informatie via dashboards
- Geïntegreerd, interactief leren
- Gecertificeerde zelfstudiemodules voor professionals en particulieren

**FAQ**
- **Hoe werkt automatische certificering in een e-learningplatform?**
  In het e-learningplatform dat Helios Benelux voor een Amsterdamse opleider bouwde, berekent het systeem op basis van de online activiteiten van een deelnemer of die in aanmerking komt voor QIP-certificering. De superbeheerder stelt de certificering per gebruiker of organisatie in. Rondt iemand een niveau af, dan gaat er automatisch een e-mail uit. Deelnemers kwalificeren zich zo zonder handmatige controle.
- **Welke technologie gebruikte Helios Benelux voor het e-learningplatform?**
  Het e-learningplatform is gebouwd met .NET en Angular, met MySQL als database. De opleider gebruikte al Joomla, een bekend contentmanagementsysteem; Helios Benelux haalde de gegevens daaruit op en verwerkte ze in het nieuwe platform. Het ophalen van data uit Joomla en de complexe berekeningen voor QIP-certificering waren de belangrijkste technische uitdagingen van het project.
- **Wat kan een HR-afdeling met zo’n leerplatform?**
  Op het e-learningplatform van de Amsterdamse opleider volgt de HR-afdeling de leervoortgang per medewerker en voor het hele bedrijf. HR ziet ook hoe ver elke medewerker is met de QIP-certificering en beheert de lidmaatschappen van medewerkers. Deelnemers bepalen zelf of een HR-professional hun profiel mag inzien; die toegang geven ze vanuit hun eigen account.

#### English

**In short** (55 words): Helios Benelux built an e-learning platform for an Amsterdam training provider where managers develop leadership and management skills at their own pace. It combines a learning environment, membership management and automatic QIP certification based on online activity. HR departments track progress per employee. The result: learning across channels and dashboards with information at a glance.

**Challenge**: The client offered professional training to senior management and awarded QIP certificates based on members’ online activities. This called for a self-paced platform with complex calculations for certification. Existing data had to be fetched from Joomla, and the team had to get up to speed with a new technology.

**What the client asked for**
- An online education platform
- A learning management system (LMS) for members
- Rewards and certification linked to the learning modules
- User ID and access management
- Membership management for registered users

**Solution**
- Super admin: user enrolment and course progress tracking
- QIP certification set-up per user or organisation
- Automatic email alerts when a user completes a level
- HR department: progress per employee and per company, including QIP progress and membership management
- Individual learners: membership registration, a personal training tracker and automatic QIP qualification
- Learners grant HR professionals access to their own profile

**Results**
- Omnichannel learning
- Easy access to dashboard information
- Integrated, interactive learning
- Certified self-paced modules for professionals and individuals

**FAQ**
- **How does automatic certification work in an e-learning platform?**
  In the e-learning platform Helios Benelux built for an Amsterdam training provider, the system uses a learner’s online activities to calculate whether they qualify for QIP certification. The super admin sets up certification per user or organisation. When someone completes a level, an email is sent automatically. Learners therefore qualify without manual checks.
- **Which technology did Helios Benelux use for the e-learning platform?**
  The e-learning platform is built with .NET and Angular, with MySQL as the database. The training provider already used Joomla, a well-known content management system; Helios Benelux fetched the data from it and brought it into the new platform. Fetching data from Joomla and the complex QIP certification calculations were the main technical challenges of the project.
- **What can an HR department do with a learning platform like this?**
  On the Amsterdam training provider’s e-learning platform, the HR department tracks learning progress per employee and for the company as a whole. HR also sees how far each employee has got with QIP certification and manages employee memberships. Learners decide for themselves whether an HR professional may view their profile; they grant that access from their own account.

### Beheersoftware voor verkoopautomaten naar de cloud, met meertalig voorraadbeheer

*Vending machine management software moved to the cloud, with multilingual inventory*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/optimization-of-vending-machine-management-software | https://www.heliosbenelux.nl/en/our-work/optimization-of-vending-machine-management-software |
| Title tag | Verkoopautomaatbeheer naar de cloud | Helios Benelux | Vending machine software moved to the cloud | Helios Benelux |
| Meta description | Een Frans IT-bedrijf liet zijn software voor automatenbeheer naar de cloud brengen en uitbreiden. Daarna namen meer dan 100 klanten een abonnement. | A French IT company had its vending machine management software moved to the cloud and extended. Afterwards, more than 100 customers subscribed. |
| Industry / service | Retail & e-commerce / Legacy-modernisering & cloud | Retail & e-commerce / Legacy modernisation & cloud |
| Client | Frans IT-bedrijf met software voor automatenbeheer | French IT company with vending machine management software |
| Key figure | 100+ klanten in Frankrijk en Duitsland | 100+ customers in France and Germany |
| Technology | .NET, Bootstrap, jQuery | |

#### Nederlands

**In het kort** (53 words): Helios Benelux optimaliseerde voor een Frans IT-bedrijf een webapplicatie voor het voorraadbeheer van verkoopautomaten. Het team migreerde de software naar de cloud, maakte haar multi-tenant en meertalig, herstelde de beveiliging en voegde realtime voorraadtracking toe. Daarna steeg de verkoop en nam de klant meer dan 100 abonnees in Frankrijk en Duitsland aan boord.

**Uitdaging**: Het bedrijf had een webapplicatie waarmee gebruikers de voorraad van verkoopautomaten beheren. De prestaties moesten beter, via een migratie naar de cloud, aanpassing van bestaande functies en nieuwe functies. De beveiligingsarchitectuur was gebrekkig en de voorraadstand van de automaten liep niet synchroon.

**Wat de klant vroeg**
- Optimalisatie van de bestaande applicatie
- Ondersteuning voor meerdere klanten op één platform (multi-tenancy)
- Meertaligheid
- Realtime voorraadtracking
- Betere beveiliging

**Oplossing**
- Migratie van de applicatie naar de cloud
- Configuratie voor multi-tenancy, zodat meerdere klanten veilig hetzelfde platform gebruiken
- Productbeheer waarmee je een product met één klik toevoegt of wijzigt
- Meertalige database in het Frans, Engels, Nederlands, Duits en Spaans
- Rolgebaseerd toegangsbeheer om de gebrekkige beveiligingsarchitectuur te herstellen
- Synchronisatie van de voorraadstand van de automaten

**Resultaat**
- Hogere verkoop na de optimalisatie
- Abonnementen voor meer dan 100 klanten in Frankrijk en Duitsland
- Centrale controle en zicht op alle kanalen
- Optimale voorraadniveaus dankzij realtime tracking
- Betere beveiliging met duidelijke verantwoordelijkheden per rol

**FAQ**
- **Wat levert het op om beheersoftware voor verkoopautomaten naar de cloud te brengen?**
  Voor een Frans IT-bedrijf migreerde Helios Benelux de software voor automatenbeheer naar de cloud en maakte haar geschikt voor meerdere klanten tegelijk. Daarnaast kwamen er nieuwe functies bij, zoals realtime voorraadtracking en productbeheer met één klik. Na de optimalisatie steeg de verkoop en kon de klant abonnementen leveren aan meer dan 100 klanten in Frankrijk en Duitsland.
- **Hoe is de beveiliging van de automatensoftware verbeterd?**
  De oorspronkelijke beveiligingsarchitectuur van de automatensoftware was gebrekkig. Helios Benelux voerde rolgebaseerd toegangsbeheer in: elke gebruiker ziet en doet alleen wat bij zijn of haar rol hoort. Samen met de multi-tenantopzet, waarbij klanten elkaars gegevens niet zien, leverde dat betere beveiliging op met een duidelijke structuur van verantwoordelijkheden.
- **Welke talen ondersteunt de software en waarom is dat belangrijk?**
  Helios Benelux ontwierp voor de automatensoftware een meertalige database in het Frans, Engels, Nederlands, Duits en Spaans. Voor een SaaS-product dat in meerdere Europese landen wordt verkocht, is dat een voorwaarde: gebruikers werken in hun eigen taal. De software is gebouwd met .NET, Bootstrap en jQuery en bedient klanten in onder meer Frankrijk en Duitsland.

#### English

**In short** (53 words): Helios Benelux optimised a web application for vending machine inventory management for a French IT company. The team migrated the software to the cloud, made it multi-tenant and multilingual, fixed its security and added real-time inventory tracking. Sales then rose and the client signed up more than 100 subscribers in France and Germany.

**Challenge**: The company had a web application that let users manage vending machine inventory. Performance had to improve through a move to the cloud, changes to existing features and new ones. The security architecture was broken and the stock levels of the machines were out of sync.

**What the client asked for**
- Optimisation of the existing application
- Support for multiple customers on one platform (multi-tenancy)
- Multilingual support
- Real-time inventory tracking
- Enhanced security

**Solution**
- Migration of the application to the cloud
- Multi-tenancy configuration, so several customers can safely share the platform
- Product management that lets you add or edit a product in one click
- Multilingual database in French, English, Dutch, German and Spanish
- Role-based access control to repair the broken security architecture
- Synchronisation of the machines’ stock levels

**Results**
- Higher sales after the optimisation
- Subscriptions for more than 100 customers in France and Germany
- Centralised control and omnichannel visibility
- Optimised stock levels through real-time inventory tracking
- Improved security with a clear accountability structure

**FAQ**
- **What does moving vending machine management software to the cloud deliver?**
  For a French IT company, Helios Benelux migrated its vending machine management software to the cloud and made it serve several customers at once. New features followed, such as real-time inventory tracking and one-click product management. After the optimisation, sales rose and the client was able to sell subscriptions to more than 100 customers in France and Germany.
- **How was the security of the vending software improved?**
  The original security architecture of the vending software was broken. Helios Benelux introduced role-based access control: each user sees and does only what belongs to their role. Together with the multi-tenant set-up, in which customers cannot see each other’s data, this delivered improved security with a clear accountability structure.
- **Which languages does the software support, and why does that matter?**
  Helios Benelux designed a multilingual database for the vending software in French, English, Dutch, German and Spanish. For a SaaS product sold in several European countries, this is essential: users work in their own language. The software is built with .NET, Bootstrap and jQuery and serves customers in countries including France and Germany.

### Platform om artsen te vinden en online afspraken te maken, voor de Duitse zorg

*Platform to find doctors and book appointments online for German healthcare*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/platform-for-finding-doctors-appointment-scheduling | https://www.heliosbenelux.nl/en/our-work/platform-for-finding-doctors-appointment-scheduling |
| Title tag | Artsen vinden en online afspraken maken | Helios Benelux | Find a doctor and book appointments online | Helios Benelux |
| Meta description | Een Duitse informatieaanbieder met gegevens van ruim 370.000 zorginstellingen kreeg een platform voor online afspraken, vacatures en een apotheekwebshop. | A German information provider with data on 370,000+ institutions got a platform for online appointments, job openings and a pharmacy webshop. |
| Industry / service | Zorg / Webplatform | Healthcare / Web platform |
| Client | Duitse aanbieder van adres- en informatiegegevens over zorg- en welzijnsinstellingen | German address and information provider for medical and social institutions |
| Technology | CodeIgniter, JavaScript, jQuery | |

#### Nederlands

**In het kort** (51 words): Helios Benelux bouwde voor een Duitse adres- en informatieaanbieder met gegevens van ruim 370.000 zorg- en welzijnsinstellingen een online platform. Patiënten vinden artsen via filters op locatie, type en beoordelingen en boeken online een afspraak. Het platform koppelt een apotheekwebshop, vacatures en een gezondheidsencyclopedie. Artsen werken patiëntprofielen bij en plaatsen vacatures.

**Uitdaging**: De klant beschikte over gegevens van meer dan 370.000 medische en sociale instellingen. Hij wilde een platform dat deze zorgverleners en instellingen verbindt, met uitgebreide functies voor online afspraken. Daarnaast moest er een webshop komen waar patiënten voorgeschreven medicijnen online kopen.

**Wat de klant vroeg**
- Een platform om online artsen te vinden en afspraken te boeken
- Een webshop om medicijnen online te bestellen
- Uitgebreid zoeken met navigatie en filters, bijvoorbeeld op soort arts
- Gebruikers kunnen diagnoses en behandelingen uploaden
- Gebruikers kunnen vacatures en opleidingen bij zorginstellingen vinden
- Artsen kunnen vacatures publiceren en patiëntgegevens bijwerken

**Oplossing**
- Online platform met dynamische filters op locatie, type en beoordelingen
- Koppeling met een externe API voor een gezondheidsencyclopedie en kennisupdates
- Integratie met een apotheekwebshop
- Integratie van vacatures in de zorg
- Artsen publiceren vacatures voor hun praktijk en plaatsen artikelen en kennisupdates
- Artsen werken patiëntprofielen bij met behandeling, recept en vervolgplan

**Resultaat**
- Patiënten vinden eenvoudig een arts in de buurt
- Zorgprofessionals vinden makkelijker een baan in de zorg
- Medicijnen online bestellen
- Meer gemak in de behandeling voor artsen
- Een netwerk van artsen en verpleegkundige zorg dat artsen online met patiënten verbindt

**Onze rol**: Helios bouwde het platform dat een netwerk vormt van artsen en verpleegkundige zorg, met vacatures en online contact tussen artsen en patiënten.

**FAQ**
- **Wat kan een patiënt doen op een platform om artsen te vinden?**
  Op het platform dat Helios Benelux voor een Duitse informatieaanbieder bouwde, zoekt een patiënt artsen met dynamische filters op locatie, soort arts en beoordelingen, en boekt direct online een afspraak. Patiënten kunnen diagnoses en behandelingen uploaden, voorgeschreven medicijnen bestellen via de gekoppelde apotheekwebshop en informatie opzoeken in een geïntegreerde gezondheidsencyclopedie.
- **Welke externe systemen zijn aan het zorgplatform gekoppeld?**
  Helios Benelux koppelde het zorgplatform aan drie externe onderdelen: een API van een derde partij voor een gezondheidsencyclopedie en kennisupdates, een apotheekwebshop voor het online bestellen van medicijnen en een overzicht van vacatures in de zorg. Het platform zelf is gebouwd met het PHP-framework CodeIgniter, JavaScript en jQuery en ontsluit gegevens van ruim 370.000 instellingen.
- **Wat hebben artsen aan zo’n platform?**
  Artsen gebruiken het platform dat Helios Benelux bouwde om vacatures voor hun praktijk te publiceren, artikelen en kennisupdates te plaatsen en patiëntprofielen bij te werken met behandeling, recept en vervolgplan. Zo ontstaat een netwerk van artsen en verpleegkundige zorg waarin artsen online met patiënten in contact komen en makkelijker personeel vinden.

#### English

**In short** (56 words): Helios Benelux built an online platform for a German address and information provider holding data on more than 370,000 medical and social institutions. Patients find doctors with filters for location, type and reviews, and book appointments online. The platform links a pharmacy webshop, job openings and a health encyclopaedia. Doctors update patient profiles and post vacancies.

**Challenge**: The client held data on more than 370,000 medical and social institutions. It wanted a platform that connects these practitioners and institutions, with advanced online appointment booking. A webshop was also needed where patients can buy prescribed medicines online.

**What the client asked for**
- A platform to find doctors online and book appointments
- A webshop for ordering medicines online
- Advanced search with navigation and filters, for example by type of doctor
- Users can upload diagnoses and treatments
- Users can find jobs and training at medical institutions
- Doctors can publish job openings and update patient data

**Solution**
- Online platform with dynamic filters for location, type and reviews
- Integration with a third-party API for a health encyclopaedia and knowledge updates
- Integration with a pharmacy webshop
- Integration of healthcare job openings
- Doctors publish job openings at their practice and post articles and knowledge updates
- Doctors update patient profiles with treatment, prescription and follow-up plans

**Results**
- Patients easily find doctors nearby
- Easier job search in the healthcare sector
- Online ordering of medicines
- More convenience in treatment for doctors
- A network of doctors and nursing care that connects doctors with patients online

**Our role**: Helios built the platform that forms a network of doctors and nursing care, with job openings and online contact between doctors and patients.

**FAQ**
- **What can a patient do on a platform for finding doctors?**
  On the platform Helios Benelux built for a German information provider, a patient searches for doctors with dynamic filters for location, type of doctor and reviews, and books an appointment online straight away. Patients can upload diagnoses and treatments, order prescribed medicines through the linked pharmacy webshop and look up information in an integrated health encyclopaedia.
- **Which external systems are connected to the healthcare platform?**
  Helios Benelux connected the healthcare platform to three external components: a third-party API for a health encyclopaedia and knowledge updates, a pharmacy webshop for ordering medicines online, and a listing of healthcare job openings. The platform itself is built with the PHP framework CodeIgniter, JavaScript and jQuery, and opens up data on more than 370,000 institutions.
- **What do doctors gain from a platform like this?**
  Doctors use the platform Helios Benelux built to publish job openings at their practice, post articles and knowledge updates, and update patient profiles with treatment, prescription and follow-up plans. This creates a network of doctors and nursing care in which doctors connect with patients online and find staff more easily.

### Noodhulp-app die automatisch familie waarschuwt bij een medisch noodgeval, Duitsland

*Emergency app that automatically alerts family in a medical emergency, Germany*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/application-for-medical-emergency-help | https://www.heliosbenelux.nl/en/our-work/application-for-medical-emergency-help |
| Title tag | Noodhulp-app die familie direct waarschuwt | Helios Benelux | Emergency app that alerts family instantly | Helios Benelux |
| Meta description | Een Duitse klant kreeg een Android-app die bij een medisch noodgeval automatisch noodcontacten belt, een bericht stuurt en de locatie deelt. | A German client got an Android app that automatically calls emergency contacts, sends a message and shares the location in a medical emergency. |
| Industry / service | Zorg / Mobiele apps | Healthcare / Mobile apps |
| Client | Duitse opdrachtgever in de zorg | German client in healthcare |
| Technology | Android, Angular, Knockout.js | |

#### Nederlands

**In het kort** (52 words): Helios Benelux bouwde voor een Duitse klant een Android-app voor mensen met een hoog risico op bewustzijnsverlies, zoals zwaargewonde sporters, chronisch zieken en zelfstandig wonende ouderen. Voert de gebruiker geen veiligheidscode in, dan belt de app automatisch noodcontacten, speelt een ingesproken bericht af en deelt de locatie, zonder noodknop of ingeschakelde gps.

**Uitdaging**: De klant wilde het waarschuwen van familie en noodcontacten automatiseren voor mensen die het bewustzijn kunnen verliezen. Een mobiele app moest bellen en berichten sturen zonder dat iemand op een noodknop drukt, een ingesproken bericht via de luidspreker afspelen en de locatie delen zonder dat gps aanstaat. Daarnaast moest het team zich nieuwe technologie zoals Angular 5 en Knockout.js eigen maken.

**Wat de klant vroeg**
- Een mobiele app die vrienden en familie automatisch waarschuwt bij een medisch noodgeval
- Oproepen naar noodcontacten zonder op een noodknop te drukken
- De automatische oproep speelt een ingesproken audiobestand af via de luidspreker
- Een opgeslagen sms-bericht naar het noodcontact van de patiënt
- Locatie delen, zodat bekend is waar de persoon in nood zich bevindt

**Oplossing**
- Automatisch meldingsproces: de gebruiker bevestigt met een code dat alles in orde is
- Het alarm gaat af wanneer de code niet wordt ingevoerd
- Bij een alarm speelt de app een ingesproken bericht af via de luidspreker
- De locatie van de gebruiker wordt per bericht gedeeld
- Android-API om het ingesproken bericht automatisch uit te zenden
- Meertaligheid via taalinstellingen die in XML zijn vastgelegd

**Resultaat**
- Medische hulp bereikte mensen met een medisch noodgeval
- Meertalige ondersteuning voor gebruikers in verschillende landen
- Gebruikers krijgen informatie over hun gezondheid en welzijn

**Onze rol**: Helios stelde mensen in een kritieke medische situatie in staat hulp in te roepen en hun locatie te delen, zonder gps aan te zetten of een noodknop in te drukken.

**FAQ**
- **Hoe werkt een noodhulp-app zonder noodknop?**
  De noodhulp-app die Helios Benelux voor een Duitse klant bouwde, werkt met een veiligheidscode. De gebruiker bevestigt met een code dat alles in orde is. Wordt de code niet ingevoerd, dan gaat het alarm af: de app belt automatisch de noodcontacten, speelt een ingesproken bericht af via de luidspreker en stuurt een bericht met de locatie van de gebruiker.
- **Voor wie is een app voor medische noodhulp bedoeld?**
  De Android-app die Helios Benelux ontwikkelde, is bedoeld voor mensen met een hoog risico op bewustzijnsverlies. De Duitse klant noemde drie groepen: zwaargewonde sporters, chronisch zieke patiënten en ouderen die zelfstandig wonen. Juist zij kunnen in een noodgeval vaak zelf geen knop meer indrukken, daarom waarschuwt de app familie en vrienden automatisch.
- **Welke technologie zit achter de noodhulp-app?**
  De noodhulp-app is een Android-app. Helios Benelux gebruikte een Android-API om het ingesproken bericht automatisch via de luidspreker uit te zenden, en legde de taalinstellingen vast in XML voor meertalige ondersteuning. Daarnaast werkte het team met Angular 5 en Knockout.js. Het delen van de locatie zonder ingeschakelde gps was een van de technische uitdagingen.

#### English

**In short** (61 words): Helios Benelux built an Android app for a German client, aimed at people at high risk of losing consciousness, such as critically injured athletes, chronically ill patients and seniors living independently. If the user does not enter a safety code, the app calls emergency contacts, plays a recorded message and shares the location, without an emergency button or GPS switched on.

**Challenge**: The client wanted to automate alerting family and emergency contacts for people who may lose consciousness. A mobile app had to call and send messages without anyone pressing an emergency button, play a recorded message on loudspeaker and share the location without GPS switched on. The team also had to get up to speed with new technology such as Angular 5 and Knockout.js.

**What the client asked for**
- A mobile app that automatically notifies close friends and family in a medical emergency
- Calls to emergency contacts without pressing an emergency button
- The automatic call plays a recorded audio file on loudspeaker
- A saved text message sent to the patient’s emergency contact
- Location sharing to know the whereabouts of the person in need

**Solution**
- Automated notification process: the user confirms they are safe by entering a code
- The alarm is triggered when the code is not entered
- When the alarm goes off, the app plays a recorded message on loudspeaker
- The user’s location is shared by message
- Android API to broadcast the recorded audio automatically
- Multilingual support through language properties defined in XML

**Results**
- Medical help reached people with medical emergencies
- Multilingual support for people in different locales worldwide
- Users get information about their health and wellness

**Our role**: Helios enabled people in a critical medical condition to call for help and share their location without turning on GPS or pressing an emergency button.

**FAQ**
- **How does an emergency app work without an emergency button?**
  The emergency app Helios Benelux built for a German client works with a safety code. The user confirms with a code that they are safe. If the code is not entered, the alarm goes off: the app automatically calls the emergency contacts, plays a recorded message on loudspeaker and sends a message with the user’s location.
- **Who is a medical emergency app intended for?**
  The Android app Helios Benelux developed is intended for people at high risk of losing consciousness. The German client named three groups: critically injured athletes, chronically ill patients and seniors living independently. These are the people who often cannot press a button themselves in an emergency, which is why the app alerts family and friends automatically.
- **Which technology is behind the emergency app?**
  The emergency app is an Android app. Helios Benelux used an Android API to broadcast the recorded message automatically on loudspeaker, and defined language properties in XML for multilingual support. The team also worked with Angular 5 and Knockout.js. Sharing the location without GPS switched on was one of the technical challenges.

### 3D-productconfigurator en nieuw e-commerceplatform voor een Amerikaanse drinkwarefabrikant

*3D product customiser and rebuilt e-commerce platform for a US drinkware manufacturer*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/e-commerce-platform-customization | https://www.heliosbenelux.nl/en/our-work/e-commerce-platform-customization |
| Title tag | 3D-productconfigurator en e-commerceplatform | Helios Benelux | 3D product configurator and e-commerce | Helios Benelux |
| Meta description | Een Amerikaanse drinkwarefabrikant liet zijn e-commerceplatform opnieuw bouwen, met een 3D-configurator waarmee klanten zelf bekers ontwerpen. | A US drinkware manufacturer had its e-commerce platform rebuilt, with a 3D customiser that lets buyers design their own tumblers. |
| Industry / service | Retail & e-commerce / E-commerce | Retail & e-commerce / E-commerce |
| Client | Amerikaanse fabrikant van drinkware, met verkoop via B2B-webkanalen en winkels | US drinkware manufacturer selling through B2B online channels and retail stores |
| Technology | .NET, Demandware, JavaScript, HTML5, CSS3 | |

#### Nederlands

**In het kort** (54 words): Helios Benelux bouwde voor een Amerikaanse drinkwarefabrikant met 70 jaar historie het e-commerceplatform opnieuw op. De oude Flash-configurator werd vervangen door een HTML5/CSS3-versie met 3D-weergave en 360°-rotatie die op elk apparaat werkt. Met een cloudbackend, betere catalogus- en voorraadfuncties en marketingautomatisering kreeg de klant een betere klantervaring en via iOS en Android meer klanten.

**Uitdaging**: De fabrikant verkoopt zijn drinkware via B2B-distributiekanalen online en via fysieke winkels. De bestaande productconfigurator draaide op Flash en het platform moest opnieuw worden ontworpen en gebouwd, met uitgebreide mogelijkheden om producten te personaliseren. De subsystemen moesten efficiënt met elkaar communiceren, de ontwerpmodules moesten op alle apparaten werken en een pagina mocht niet langer dan 2 seconden laden.

**Wat de klant vroeg**
- Een platform waarop klanten eenvoudig het ontwerp van bekers aanpassen
- De configurator opnieuw bouwen: van Flash naar HTML5 en CSS3
- 3D-modellering met een 360°-rotatieweergave
- Uitbreiding van het catalogus- en voorraadbeheer in de webshop
- Maatwerk-analytics voor e-commerce en paklijsten
- Laadtijd van maximaal 2 seconden per pagina

**Oplossing**
- Nieuwe productconfigurator in HTML5 en CSS3 met dynamische 3D-weergave en 360°-rotatie
- Front-end-architectuur die op desktop, tablet en mobiel werkt, ook op iOS en Android
- Backend in de cloud voor beter databeheer en betere prestaties
- Modulaire opbouw, zodat de subsystemen goed op elkaar aansluiten
- Uitgebreid catalogus- en voorraadbeheer met eigen analytics en paklijsten
- Koppeling met marketingautomatisering

**Resultaat**
- Een betere klantervaring dankzij de nieuwe configurator
- Meer klanten via de mobiele versie voor iOS en Android
- Een complexe architectuur die als één geheel werkt
- Een robuuste backend in de cloud, gekoppeld aan marketingautomatisering

**FAQ**
- **Waarom vervang je een Flash-productconfigurator door HTML5?**
  Flash wordt niet meer ondersteund door browsers en werkt niet op smartphones. Helios Benelux bouwde de productconfigurator van deze Amerikaanse drinkwarefabrikant daarom opnieuw in HTML5 en CSS3. Daardoor werkt het ontwerpen van een beker nu op desktop, tablet en mobiel, ook op iOS en Android. Volgens de klant leverde die mobiele versie een betere klantervaring en meer klanten op.
- **Wat kan een 3D-productconfigurator in een webshop?**
  Met de 3D-configurator die Helios Benelux voor deze drinkwarefabrikant bouwde, passen klanten zelf het ontwerp van een beker aan en bekijken ze het resultaat direct in 3D, met een 360°-rotatieweergave. Zo zie je vóór de bestelling precies hoe het gepersonaliseerde product eruitziet. De configurator is gekoppeld aan het catalogus- en voorraadbeheer van het e-commerceplatform.
- **Welke technologie gebruikte Helios Benelux voor dit e-commerceplatform?**
  Het platform van de drinkwarefabrikant draait op Demandware (nu Salesforce Commerce Cloud), aangevuld met .NET en JavaScript. Helios Benelux bouwde de configurator in HTML5 en CSS3, zette de backend in de cloud en ontwikkelde de onderdelen modulair, zodat ze goed op elkaar aansluiten. Daarnaast kwamen er eigen e-commerce-analytics, paklijsten en een koppeling met marketingautomatisering.

#### English

**In short** (63 words): Helios Benelux rebuilt the e-commerce platform of a US drinkware manufacturer with a 70-year history. The old Flash customiser was replaced by an HTML5/CSS3 version with 3D modelling and 360° rotation that works on any device. With a cloud back end, better catalogue and inventory features and marketing automation, the client gained a better customer experience and, through iOS and Android, more customers.

**Challenge**: The manufacturer sells its drinkware through online B2B distribution channels and physical retail stores. Its product customiser ran on Flash, and the platform had to be redesigned and redeveloped with richer options for personalising products. The subsystems had to communicate efficiently, the design modules had to work on every device and no page could take longer than 2 seconds to load.

**What the client asked for**
- A platform where customers can easily customise tumbler designs
- Rebuild the customiser: from Flash to HTML5 and CSS3
- 3D modelling with a 360° rotation view
- Enhanced catalogue and inventory management in the web shop
- Custom e-commerce analytics and packing lists
- A page load time of no more than 2 seconds

**Solution**
- A new HTML5 and CSS3 product customiser with dynamic 3D rendering and 360° rotation
- A front-end architecture that works on desktop, tablet and mobile, including iOS and Android
- A cloud back end for better data handling and performance
- A modular build so the subsystems fit together cleanly
- Extended catalogue and inventory management with custom analytics and packing lists
- Integration with marketing automation

**Results**
- A better customer experience thanks to the new customiser
- More customers through the mobile version for iOS and Android
- A complex architecture that works as one whole
- A robust cloud back end, connected to marketing automation

**FAQ**
- **Why replace a Flash product customiser with HTML5?**
  Flash is no longer supported by browsers and never worked on smartphones. Helios Benelux therefore rebuilt this US drinkware manufacturer’s product customiser in HTML5 and CSS3. Designing a tumbler now works on desktop, tablet and mobile, including iOS and Android. According to the client, the mobile-compatible version delivered a better customer experience and brought in more customers.
- **What can a 3D product customiser do in a web shop?**
  With the 3D customiser Helios Benelux built for this drinkware manufacturer, customers adjust the design of a tumbler themselves and see the result straight away in 3D, with a 360° rotation view. That way buyers know exactly what the personalised product will look like before they order. The customiser is connected to the platform’s catalogue and inventory management.
- **Which technology did Helios Benelux use for this e-commerce platform?**
  The drinkware manufacturer’s platform runs on Demandware (now Salesforce Commerce Cloud), together with .NET and JavaScript. Helios Benelux built the customiser in HTML5 and CSS3, moved the back end to the cloud and developed the components as modules so they fit together cleanly. It also added custom e-commerce analytics, packing lists and an integration with marketing automation.

### Blockchain-register en marktplaats op Ethereum voor een Europese luxehorlogemaker

*Ethereum blockchain registry and marketplace for a European luxury watchmaker*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/ethereum-based-solution-for-luxury-watches | https://www.heliosbenelux.nl/en/our-work/ethereum-based-solution-for-luxury-watches |
| Title tag | Ethereum-register voor luxehorloges | Helios Benelux | Ethereum registry for luxury watches | Helios Benelux |
| Meta description | Een Europese horlogemaker kreeg een Ethereum-register waarin luxe horloges worden geregistreerd, geverifieerd en veilig verhandeld. | A European watchmaker got an Ethereum registry in which luxury watches are registered, verified and traded securely. |
| Industry / service | Luxegoederen / Blockchain | Luxury goods / Blockchain |
| Client | Europese fabrikant van luxe horloges | European luxury watch manufacturer |
| Technology | Ethereum, Truffle Suite, jQuery | |

#### Nederlands

**In het kort** (56 words): Helios Benelux bouwde voor een Europese fabrikant van luxe horloges een gedecentraliseerde database op Ethereum, met een veilige marktplaats. Elk horloge krijgt een digitaal certificaat dat niet te vervalsen is. Eigenaren, fabrikanten en dealers registreren, verifiëren en volgen horloges gedurende hun hele levensduur. Zo zijn herkomst en echtheid aantoonbaar en gaan gegevens niet verloren of veranderd.

**Uitdaging**: In de markt voor luxe horloges zijn gegevens over een uurwerk kwetsbaar: ze raken kwijt of worden aangepast, en echtheid is lastig aan te tonen. De fabrikant wilde een wereldwijd opslagplatform met de profielen van exclusieve horloges en gegevens over de hele levenscyclus van elk exemplaar, plus een veilige marktplaats voor de handel. Technisch lagen de uitdagingen in de versleuteling, complexe algoritmen en het genereren van een betrouwbaar digitaal certificaat.

**Wat de klant vroeg**
- Een gedecentraliseerde database voor luxe horloges
- Een digitaal certificaat dat de echtheid van een horloge bewijst
- Een veilige marktplaats waar gebruikers aanbiedingen en te koop staande horloges zien
- Een model voor meerdere partijen

**Oplossing**
- Ethereum-oplossing met een gedecentraliseerde database en een veilige marktplaats
- Ontwikkeling met het Truffle Suite-framework voor Ethereum-smart contracts
- Een op Ethereum gebaseerd certificaat per horloge dat niet te vervalsen is
- Toegang voor drie soorten partijen: eigenaren, fabrikanten en dealers
- Kernfuncties voor het registreren, verifiëren en volgen van horloges

**Resultaat**
- Eén plek om de hele levenscyclus van een horloge te volgen
- Aantoonbare herkomst en echtheid van elk horloge
- Geen verlies of ongemerkte wijziging van gegevens meer
- Een marktplaats die eenvoudig te gebruiken is

**FAQ**
- **Hoe helpt blockchain om de echtheid van luxe horloges aan te tonen?**
  Een blockchain zoals Ethereum slaat gegevens gedecentraliseerd op, zodat ze achteraf niet ongemerkt te wijzigen zijn. Helios Benelux gebruikte dat voor een Europese luxehorlogemaker: elk horloge krijgt een digitaal certificaat op Ethereum dat niet te vervalsen is. Eigenaren, dealers en de fabrikant kunnen zo de herkomst en echtheid van een horloge controleren, gedurende de hele levenscyclus.
- **Welke technologie gebruikte Helios Benelux voor het horlogeregister?**
  Het register voor luxe horloges is gebouwd op Ethereum, een blockchain waarop smart contracts draaien: programma’s die automatisch en controleerbaar regels uitvoeren. Helios Benelux ontwikkelde die met Truffle Suite, een veelgebruikt framework voor het bouwen en testen van Ethereum-smart contracts. Voor de webinterface van de marktplaats is jQuery gebruikt.
- **Wie gebruiken het blockchainplatform voor luxe horloges?**
  Het platform dat Helios Benelux bouwde, werkt met een model voor meerdere partijen: eigenaren van luxe horloges, fabrikanten en dealers. Zij registreren horloges, verifiëren de echtheid via het digitale certificaat en volgen een horloge door zijn hele levenscyclus. Op de bijbehorende marktplaats zien gebruikers aanbiedingen en horloges die te koop staan.

#### English

**In short** (56 words): Helios Benelux built a decentralised database on Ethereum, with a secure marketplace, for a European luxury watch manufacturer. Every watch receives a digital certificate that cannot be falsified. Owners, manufacturers and dealers register, verify and monitor watches throughout their entire lifecycle. Provenance and authenticity can be proven, and data can no longer be lost or altered.

**Challenge**: In the luxury watch market, data about a timepiece is vulnerable: it gets lost or altered, and authenticity is hard to prove. The manufacturer wanted a global storage platform holding the profiles of elite watches and data on the entire lifecycle of each piece, plus a secure marketplace for trading them. The technical challenges lay in encryption, running complex algorithms and generating a trustworthy digital certificate.

**What the client asked for**
- A decentralised luxury watch database
- A digital certificate that proves a watch’s authenticity
- A secure marketplace where users can see offers and watches for sale
- A multi-stakeholder model

**Solution**
- An Ethereum solution with a decentralised database and a secure marketplace
- Development with the Truffle Suite framework for Ethereum smart contracts
- An Ethereum-based certificate for each watch that cannot be falsified
- Access for three types of stakeholder: owners, manufacturers and dealers
- Core functions for registering, verifying and monitoring watches

**Results**
- One place to monitor the complete lifecycle of a watch
- Provable provenance and authenticity for every watch
- No more data loss or undetected alteration
- A marketplace that is easy to use

**FAQ**
- **How does blockchain help prove the authenticity of luxury watches?**
  A blockchain such as Ethereum stores data in a decentralised way, so it cannot be changed afterwards without anyone noticing. Helios Benelux used this for a European luxury watchmaker: every watch receives a digital certificate on Ethereum that cannot be falsified. Owners, dealers and the manufacturer can check a watch’s provenance and authenticity throughout its entire lifecycle.
- **Which technology did Helios Benelux use for the watch registry?**
  The luxury watch registry is built on Ethereum, a blockchain that runs smart contracts: programs that carry out rules automatically and verifiably. Helios Benelux developed them with Truffle Suite, a widely used framework for building and testing Ethereum smart contracts. jQuery was used for the marketplace’s web interface.
- **Who uses the blockchain platform for luxury watches?**
  The platform Helios Benelux built follows a multi-stakeholder model: luxury watch owners, manufacturers and dealers. They register watches, verify authenticity through the digital certificate and monitor a watch throughout its lifecycle. On the accompanying marketplace, users can see offers and watches that are for sale.

### Smartphone als sleutel: IoT-toegangssysteem met Bluetooth Low Energy voor woning en werk

*Smartphone as key: IoT access control with Bluetooth Low Energy for homes and workplaces*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/iot-based-lock-access-system | https://www.heliosbenelux.nl/en/our-work/iot-based-lock-access-system |
| Title tag | Smartphone als sleutel: IoT-toegang via BLE | Helios Benelux | Smartphone as key: IoT access with BLE | Helios Benelux |
| Meta description | Een innovator in toegangscontrole liet een iOS-app bouwen die de fysieke sleutel vervangt en werkt met al geïnstalleerde sloten. | An access control innovator had an iOS app built that replaces the physical key and works with locks already installed. |
| Industry / service | Beveiliging & toegang / IoT & mobiel | Security & access / IoT & mobile |
| Client | Innovator in toegangscontrolesystemen voor woningen | Innovator in access control systems for homes |
| Technology | iOS, Objective-C, REST API, Bluetooth Low Energy (BLE) | |

#### Nederlands

**In het kort** (58 words): Helios Benelux bouwde voor een innovator in toegangscontrolesystemen voor woningen een IoT-oplossing waarmee je met je smartphone deuren van huis en werk opent. De iOS-app communiceert via een Bluetooth Low Energy-chip met het slot en werkt na een paar aanpassingen met het bestaande systeem. Het resultaat: geen fysieke sleutels meer, veilige toegang op afstand en een schaalbaar systeem.

**Uitdaging**: In 2014 kwam de klant met een concept: een betrouwbare manier om met een mobiele telefoon toegang te krijgen tot woning en werkplek, zonder fysieke sleutel. De oplossing moest werken met het systeem dat al bij gebruikers geïnstalleerd was, en tegelijk klaar zijn voor toekomstige innovaties en sloten van de volgende generatie. Daarnaast moest ze zuinig met energie omgaan, goed beveiligd zijn en eenvoudig te gebruiken.

**Wat de klant vroeg**
- Een IoT-gebaseerd slot- en toegangscontrolesysteem
- Compatibel met sloten van de volgende generatie
- Onderzoek en analyse van technologie en hardware
- Haalbaar met een laag energieverbruik
- Schaalbare software die zich aanpast aan verschillende systemen
- Goed beveiligd en eenvoudig te gebruiken

**Oplossing**
- Beveiligd toegangssysteem in een iOS-app, geïntegreerd met de hardware van het slot
- Integratie van een Bluetooth Low Energy-chip (BLE) voor zuinige communicatie
- Beheer van toegangsrechten: bepalen wie welke sleutel mag gebruiken
- Sleutels een naam geven, toegang aanpassen en actieve en passieve sleutels een kleur geven
- Gegevens exporteren naar PDF of CSV
- Vereenvoudigde bediening, zodat iedereen de app direct kan gebruiken

**Resultaat**
- Het traditionele sleutel-en-slotsysteem is overbodig
- Beter beveiligde woon- en werkomgevingen
- Toegang op afstand regelen
- Een schaalbaar systeem dat klaar is voor nieuwe sloten
- De klant groeide uit tot een belangrijke speler in domotica en beveiliging

**Onze rol**: Helios Benelux begon in 2014 met onderzoek naar het concept, de technologie en de hardware, en bouwde daarna een oplossing die met een paar aanpassingen op het geïnstalleerde systeem werkt.

**FAQ**
- **Hoe werkt een smartphone als digitale sleutel?**
  In het toegangssysteem dat Helios Benelux bouwde, communiceert een iOS-app via Bluetooth Low Energy (BLE) met een chip in het slot. BLE is een draadloze techniek met een laag stroomverbruik, geschikt voor apparaten die lang op een batterij moeten werken. De gebruiker opent zo met zijn telefoon de deur van woning of werkplek, zonder fysieke sleutel, en kan toegang ook op afstand regelen.
- **Werkt een IoT-toegangssysteem met sloten die al geïnstalleerd zijn?**
  Ja, in dit project wel. Helios Benelux deed eerst onderzoek naar de technologie en hardware van de klant, een innovator in toegangscontrole voor woningen. De oplossing werkt daardoor met het systeem dat al geïnstalleerd was, met slechts een paar aanpassingen. Tegelijk is de software schaalbaar opgezet, zodat ze ook geschikt is voor sloten van de volgende generatie.
- **Hoe regel je wie toegang heeft in een digitaal slotsysteem?**
  De app die Helios Benelux bouwde, heeft beheer van toegangsrechten: je bepaalt per persoon welke sleutels hij of zij mag gebruiken. Sleutels krijgen een naam, toegang is aan te passen en actieve en passieve sleutels zijn met kleuren te onderscheiden. Overzichten zijn te exporteren naar PDF of CSV. De bediening is bewust eenvoudig gehouden, zonder in te leveren op beveiliging.

#### English

**In short** (61 words): Helios Benelux built an IoT solution for an innovator in home access control systems that lets people open home and workplace doors with their smartphone. The iOS app talks to the lock through a Bluetooth Low Energy chip and works with the existing system after a few alterations. The result: no more physical keys, secure remote access and a scalable system.

**Challenge**: In 2014 the client came to Helios with a concept: a reliable way to access homes and workplaces with a mobile phone, without a physical key. The solution had to work with the system already installed at users’ premises, while being ready for future innovations and next-generation locking devices. It also had to use little energy, be well secured and be easy to use.

**What the client asked for**
- An IoT-based lock and access control system
- Compatibility with next-generation devices
- Research and analysis of technology and hardware
- Viable with low energy consumption
- Scalable software that adapts to different systems
- Highly secure and easy to use

**Solution**
- A secure access system in an iOS app, integrated with the lock hardware
- Integration of a Bluetooth Low Energy (BLE) chip for low-power communication
- Permission management: deciding who may use which key
- Naming keys, editing access and colour-coding active and passive keys
- Exporting data to PDF or CSV
- Simplified controls so anyone can use the app straight away

**Results**
- The traditional key-and-lock system is no longer needed
- Better secured home and work environments
- Access can be managed remotely
- A scalable system ready for new locking devices
- The client grew into a major player in home automation and security

**Our role**: Helios Benelux started in 2014 with research into the concept, technology and hardware, then built a solution that works with the installed system after a few alterations.

**FAQ**
- **How does a smartphone work as a digital key?**
  In the access system Helios Benelux built, an iOS app communicates with a chip in the lock over Bluetooth Low Energy (BLE). BLE is a wireless technology with low power consumption, suited to devices that must run on a battery for a long time. Users open the door of their home or workplace with their phone, without a physical key, and can also manage access remotely.
- **Does an IoT access system work with locks that are already installed?**
  In this project, yes. Helios Benelux first researched the technology and hardware of the client, an innovator in home access control. As a result, the solution works with the system that was already installed, with only a few alterations. At the same time the software was designed to scale, so it also suits next-generation locking devices.
- **How do you control who has access in a digital lock system?**
  The app Helios Benelux built includes permission management: you decide per person which keys they may use. Keys can be named, access can be edited and active and passive keys are distinguished by colour. Overviews can be exported to PDF or CSV. The controls were deliberately kept simple, without compromising on security.

### White-label taxi-app voor iOS en Android voor een internationale telematicaleverancier

*White-label taxi booking app for iOS and Android for a global telematics provider*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/mobile-application-for-taxi-booking | https://www.heliosbenelux.nl/en/our-work/mobile-application-for-taxi-booking |
| Title tag | White-label taxi-app voor iOS en Android | Helios Benelux | White-label taxi app for iOS and Android | Helios Benelux |
| Meta description | Een internationale telematicaleverancier kreeg een white-label taxi-app die passagiers en chauffeurs in realtime met elkaar verbindt. | A global telematics provider got a white-label taxi app that connects passengers and drivers in real time. |
| Industry / service | Mobiliteit & logistiek / Mobiele apps | Mobility & logistics / Mobile apps |
| Client | Internationale leverancier van hardware en software voor fleetmanagement en telematica, actief in 24 landen | Global hardware and software provider for fleet management and telematics, operating in 24 countries |
| Technology | iOS, Android, Swift, JSON, GPS | |

#### Nederlands

**In het kort** (52 words): Helios Benelux bouwde voor een internationale leverancier van fleetmanagement- en telematicadiensten, actief in 24 landen, een white-label taxi-app voor iOS en Android. Passagiers boeken via GPS de dichtstbijzijnde taxi, zien de beste route en de berekende ritprijs en betalen contant, met kaart of wallet. Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties.

**Uitdaging**: De klant levert al 14 jaar hardware en software voor ELD (elektronische rijtijdregistratie), fleetmanagement, het terugvinden van gestolen voertuigen en verzekeringstelematica. Het bedrijf is gevestigd in Afrika, Europa en Zuidoost-Azië. Het wilde een mobiele app die taxichauffeurs en passagiers met elkaar verbindt, als white-label product dat in realtime werkt.

**Wat de klant vroeg**
- Een white-label mobiele app om in realtime een taxi te boeken
- Een gebruiksvriendelijke interface die chauffeurs en passagiers verbindt
- Ondersteuning voor de beste route
- Automatische berekening van de ritprijs
- Boeken van de dichtstbijzijnde beschikbare taxi

**Oplossing**
- Gegevensuitwisseling in JSON, zodat de app op meerdere besturingssystemen werkt
- Ophaallocatie en bestemming invoeren, met GPS om de dichtstbijzijnde chauffeurs te vinden
- Taxikeuze op basis van wensen: grootte, type of voorzieningen
- Boeken met meerdere routes en een ritprijs die daarop wordt berekend
- Betalen contant, met kaart of via een wallet, plus beoordeling en feedback na de rit
- Chauffeursfuncties om klanten te vinden, facturen te maken en routesuggesties te krijgen

**Resultaat**
- Passagiers boeken altijd en overal een taxi
- Snel een chauffeur vinden en de route volgen, ook op onbekende bestemmingen
- Eenvoudig betalen met verschillende betaalmethoden
- Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties

**FAQ**
- **Wat is een white-label taxi-app?**
  Een white-label app is een kant-en-klaar product dat een bedrijf onder zijn eigen naam en huisstijl kan aanbieden. Helios Benelux bouwde zo’n taxi-app voor een internationale telematicaleverancier die actief is in 24 landen. De app verbindt passagiers en chauffeurs in realtime en draait op iOS en Android, zodat de leverancier hem in verschillende markten kan inzetten.
- **Welke functies heeft de taxi-app voor passagiers en chauffeurs?**
  In de taxi-app van Helios Benelux voeren passagiers hun ophaallocatie en bestemming in, kiezen ze een taxi op grootte, type of voorzieningen en zien ze de beste route en de automatisch berekende prijs. Ze betalen contant, met kaart of wallet en geven na de rit een beoordeling. Chauffeurs vinden klanten, maken facturen en krijgen routesuggesties.
- **Hoe vindt de taxi-app de dichtstbijzijnde chauffeur?**
  De app die Helios Benelux bouwde, gebruikt GPS om de positie van passagier en beschikbare chauffeurs te bepalen en boekt de dichtstbijzijnde beschikbare taxi. Gegevens worden uitgewisseld in JSON, een licht en breed ondersteund dataformaat, zodat de iOS-versie (gebouwd in Swift) en de Android-versie met dezelfde gegevens werken.

#### English

**In short** (56 words): Helios Benelux built a white-label taxi booking app for iOS and Android for a global fleet management and telematics provider operating in 24 countries. Passengers use GPS to book the nearest taxi, see the best route and the calculated fare, and pay by cash, card or wallet. Drivers find customers, generate bills and receive route suggestions.

**Challenge**: For 14 years the client has supplied hardware and software for ELD (electronic logging devices), fleet management, stolen vehicle recovery and insurance telematics. The company is established in Africa, Europe and South-East Asia. It wanted a mobile app that connects taxi drivers with passengers, as a white-label product that works in real time.

**What the client asked for**
- A white-label mobile app for booking taxis in real time
- A user-friendly interface that connects drivers and riders
- Support for the best route option
- Automatic fare calculation
- Booking of the nearest available taxi

**Solution**
- Data exchange in JSON so the app works across operating systems
- Entering pick-up location and destination, with GPS to find the nearest drivers
- Choosing a taxi by requirement: size, type or amenities
- Booking with multiple routes and a fare calculated accordingly
- Payment by cash, card or wallet, plus rating and feedback after the ride
- Driver features to find customers, generate bills and get route suggestions

**Results**
- Passengers can book a taxi anytime and anywhere
- Drivers are found quickly and routes can be tracked, even to unfamiliar destinations
- Easy payment with various payment options
- Drivers find customers, generate bills and get route suggestions

**FAQ**
- **What is a white-label taxi app?**
  A white-label app is a ready-made product that a company can offer under its own name and branding. Helios Benelux built such a taxi app for a global telematics provider operating in 24 countries. The app connects passengers and drivers in real time and runs on iOS and Android, so the provider can deploy it in different markets.
- **Which features does the taxi app offer passengers and drivers?**
  In the taxi app built by Helios Benelux, passengers enter their pick-up location and destination, choose a taxi by size, type or amenities and see the best route and the automatically calculated fare. They pay by cash, card or wallet and rate the ride afterwards. Drivers find customers, generate bills and receive route suggestions.
- **How does the taxi app find the nearest driver?**
  The app Helios Benelux built uses GPS to determine the position of the passenger and the available drivers, and books the nearest available taxi. Data is exchanged in JSON, a lightweight and widely supported data format, so the iOS version (built in Swift) and the Android version work with the same data.

### Mobiele prepaidkaart-app met verrijkte transactiegegevens voor een Europese fintech

*Mobile prepaid card app with enriched transaction data for a European fintech*

| | Nederlands | English |
|---|---|---|
| URL | https://www.heliosbenelux.nl/ons-werk/mobile-prepaid-card-processing-system | https://www.heliosbenelux.nl/en/our-work/mobile-prepaid-card-processing-system |
| Title tag | Prepaidkaart-app voor een Europese fintech | Helios Benelux | Prepaid card app for a European fintech | Helios Benelux |
| Meta description | Een Europese fintech liet een platform voor prepaidkaarten bouwen dat elke transactie verrijkt met gegevens over de winkelier. | A European fintech had a prepaid card platform built that enriches every transaction with information about the merchant. |
| Industry / service | Fintech / Mobiele apps | Fintech / Mobile apps |
| Client | Europese aanbieder van fintechoplossingen | European provider of fintech solutions |
| Technology | PHP, Symfony, MongoDB | |

#### Nederlands

**In het kort** (51 words): Helios Benelux bouwde vanaf 2012 voor een Europese fintechspecialist een platform voor mobiele prepaidkaarten. Kaart- en mobiele transacties worden verrijkt met gegevens zoals adres, openingstijden en contactgegevens van de winkelier, locatie en bonnetjes. Het platform omvat kernbankfuncties, ingebouwde KYC, callcenterbeheer en een loyaliteitsprogramma, en werkt in realtime via een onafhankelijke API.

**Uitdaging**: In 2012 zocht deze ervaren Europese fintechaanbieder een platform voor bankdiensten waarbij kaart- en mobiele transacties worden verrijkt met extra gegevens. De klant wilde transacties voor iedereen begrijpelijker maken via een mobiele app, ondersteund door een veilig systeem voor callcenter, interne communicatie, stamgegevens en klantidentificatie.

**Wat de klant vroeg**
- Een mobiele app voor het verwerken van prepaidkaarten
- Een geautomatiseerd systeem voor callcenterbeheer
- Een goed beveiligd systeem voor interne communicatie
- Masterdatamanagement en een informatieportaal voor eindgebruikers
- Kernbankfuncties
- Een ingebouwd KYC-mechanisme (klantidentificatie)

**Oplossing**
- Proof of concept voor het verrijken van transacties met extra gegevens
- Per transactie: winkelwagengegevens, volledig adres, openingstijden, contactgegevens en website van de winkelier en de locatie
- Persoonlijke transacties met eigen omschrijvingen en hashtags
- ERP-oplossing voor bankprocessen, met geavanceerde winkelierprofielen
- Koppeling met een loyaliteitsprogramma en een module voor advertenties en affiliates
- Ingebouwde klantbeoordelingen van winkeliers

**Resultaat**
- Gebruikers zien direct duidelijke informatie over de winkelier
- Verrijkte gegevens maken nieuwe verdienmodellen mogelijk
- Integratie en verwerking in realtime
- Een platform dat voor meerdere doelen inzetbaar is
- Een onafhankelijk, API-gedreven product als proof of concept

**Onze rol**: Helios Benelux werkte vanaf 2012 aan het platform en begon met een proof of concept voor het verrijken van transacties.

**FAQ**
- **Wat is transactieverrijking bij betaalkaarten?**
  Transactieverrijking betekent dat een kale betaalregel wordt aangevuld met extra informatie. In het prepaidkaartplatform dat Helios Benelux voor een Europese fintech bouwde, ziet de gebruiker bij een betaling onder meer het volledige adres, de openingstijden, contactgegevens en website van de winkelier, de locatie, winkelwagengegevens en bonnetjes. Gebruikers kunnen transacties ook zelf een omschrijving of hashtag geven.
- **Welke bankfuncties zitten er in het prepaidkaartplatform?**
  Het platform dat Helios Benelux bouwde, combineert een mobiele app voor prepaidkaarten met kernbankfuncties, een ingebouwd KYC-mechanisme (Know Your Customer, de wettelijke klantidentificatie), masterdatamanagement en een informatieportaal voor eindgebruikers. Daarnaast is er een geautomatiseerd systeem voor callcenterbeheer, een beveiligd systeem voor interne communicatie en een ERP-oplossing voor bankprocessen.
- **Met welke technologie is het fintechplatform gebouwd?**
  Helios Benelux bouwde het prepaidkaartplatform in PHP met het Symfony-framework en MongoDB als database. MongoDB is een documentdatabase die goed overweg kan met wisselende, rijke gegevens, zoals verrijkte transacties. Het product is API-gedreven opgezet, zodat het onafhankelijk werkt en in realtime gekoppeld kan worden aan andere systemen, zoals loyaliteits- en affiliateprogramma’s.

#### English

**In short** (60 words): From 2012, Helios Benelux built a mobile prepaid card platform for a European fintech specialist. Card and mobile transactions are enriched with data such as the merchant’s address, opening hours and contact details, location and receipts. The platform includes core banking functions, built-in KYC, call centre management and a loyalty programme, and works in real time through an independent API.

**Challenge**: In 2012 this experienced European fintech provider was looking for a banking platform in which card and mobile transactions are enriched with additional data. The client wanted to make transactions more intuitive for everyone through a mobile app, backed by a secure system for the call centre, internal communication, master data and customer identification.

**What the client asked for**
- A mobile app for prepaid card processing
- An automated system for call centre management
- A highly secure system for internal communication
- Master data management and an enquiry portal for end users
- Core banking functions
- A built-in KYC (know your customer) mechanism

**Solution**
- A proof of concept for enriching transactions with additional data
- Per transaction: shopping cart data, the merchant’s full address, opening hours, contact details and website, and the location
- Personalised transactions with individual descriptions and hashtags
- An ERP solution for banking processes, with advanced merchant profiling
- Integration with a loyalty programme and an advertising and affiliate module
- Built-in customer reviews of merchants

**Results**
- Users immediately see clear information about the merchant
- Enriched data enables new business models
- Real-time integration and processing
- A platform that serves multiple purposes
- An independent, API-driven product as a proof of concept

**Our role**: Helios Benelux worked on the platform from 2012, starting with a proof of concept for transaction enrichment.

**FAQ**
- **What is transaction enrichment for payment cards?**
  Transaction enrichment means adding extra information to a bare payment line. In the prepaid card platform Helios Benelux built for a European fintech, users see details such as the merchant’s full address, opening hours, contact details and website, the location, shopping cart data and receipts for each payment. Users can also add their own descriptions and hashtags to transactions.
- **Which banking functions does the prepaid card platform include?**
  The platform Helios Benelux built combines a mobile prepaid card app with core banking functions, a built-in KYC (know your customer) mechanism for customer identification, master data management and an enquiry portal for end users. It also includes an automated call centre management system, a secure system for internal communication and an ERP solution for banking processes.
- **Which technology was the fintech platform built with?**
  Helios Benelux built the prepaid card platform in PHP with the Symfony framework and MongoDB as its database. MongoDB is a document database that handles varied, rich data well, such as enriched transactions. The product is API-driven, so it works independently and can be connected in real time to other systems, such as loyalty and affiliate programmes.

## 5. Old URL to new URL

Every old URL gets exactly one 301 (no chains). `/contact-us-copy/` and the 77 empty `/casestudies/…` and `/cs-technologies/…` archives return 410 Gone.

| Old URL (heliosbenelux.nl) | New URL |
|---|---|
| /contact-us/ | /contact |
| /channel-partner/ | /partner/techbuddy |
| /channel-partner/hs-techbuddy/ | /partner/techbuddy |
| /casestudy/ | /ons-werk |
| /casestudy/data-visualisation-using-powerbi/ | /ons-werk/data-visualisation-using-powerbi |
| /casestudy/smart-bike-renting-system/ | /ons-werk/smart-bike-renting-system |
| /casestudy/optimization-of-vending-machine-management-software/ | /ons-werk/optimization-of-vending-machine-management-software |
| /casestudy/mobile-application-for-optimized-fleet-management/ | /ons-werk/telematics-fleet-management |
| /casestudy/iot-based-health-telemonitoring-application/ | /ons-werk/iot-based-health-telemonitoring-application |
| /casestudy/iot-enabled-concrete-temperature-strength-measurement-software/ | /ons-werk/iot-enabled-concrete-temperature-strength-measurement-software |
| /casestudy/iot-ai-based-software-for-cnc-machines/ | /ons-werk/iot-ai-based-software-for-cnc-machines |
| /casestudy/e-commerce-platform-for-local-artisans/ | /ons-werk/e-commerce-platform-for-local-artisans |
| /casestudy/cloud-based-erp-solution-for-child-care-centers/ | /ons-werk/cloud-based-erp-solution-for-child-care-centers |
| /casestudy/ethereum-based-solution-for-luxury-watches/ | /ons-werk/ethereum-based-solution-for-luxury-watches |
| /casestudy/e-commerce-platform-promotional-product/ | /ons-werk/e-commerce-magento |
| /casestudy/application-for-medical-emergency-help/ | /ons-werk/application-for-medical-emergency-help |
| /casestudy/web-based-email-service/ | /ons-werk/web-based-email-service |
| /casestudy/mobile-prepaid-card-processing-system/ | /ons-werk/mobile-prepaid-card-processing-system |
| /casestudy/cloud-based-solution-for-staff-augmentation-process/ | /ons-werk/cloud-based-solution-for-staff-augmentation-process |
| /casestudy/platform-for-gdpr-compliance-integration/ | /ons-werk/platform-for-gdpr-compliance-integration |
| /casestudy/platform-for-finding-doctors-appointment-scheduling/ | /ons-werk/platform-for-finding-doctors-appointment-scheduling |
| /casestudy/maximizing-ecommerce-revenue-through-webshop-optimization/ | /ons-werk/e-commerce-magento |
| /casestudy/mobile-application-for-taxi-booking/ | /ons-werk/mobile-application-for-taxi-booking |
| /casestudy/iot-based-lock-access-system/ | /ons-werk/iot-based-lock-access-system |
| /casestudy/e-learning-platform/ | /ons-werk/e-learning-platform |
| /casestudy/ai-led-driver-behavioral-scorecards-to-improve-safety/ | /ons-werk/telematics-fleet-management |
| /casestudy/e-commerce-platform-customization/ | /ons-werk/e-commerce-platform-customization |
| /casestudy/communicator-application-for-fleet-drivers-and-managers/ | /ons-werk/telematics-fleet-management |
| /casestudy/an-online-platform-for-car-insurance/ | /ons-werk/an-online-platform-for-car-insurance |
| /casestudy/webshop-upgrade-magento-1-to-magento-2/ | /ons-werk/e-commerce-magento |
| /casestudy/ai-driven-car-recognition-system/ | /ons-werk/ai-driven-car-recognition-system |
| /casestudy/ai-blockchain-based-platform-for-empowering-football-transfers/ | /ons-werk/ai-blockchain-based-platform-for-empowering-football-transfers |
| /casestudy/patient-identificatie-en-data-management-via-gebruik-van-blockchain/ | /ons-werk/patient-identificatie-en-data-management-via-gebruik-van-blockchain |

## 6. Machine-readable files

- **/llms.txt** (https://www.heliosbenelux.nl/llms.txt): plain-text map for AI assistants: who Helios Benelux is, key facts, services, key pages, all 25 cases with industry and technology, and the homepage FAQ, in Dutch and English. Generated from the same content as the pages.
- **/robots.txt**: all crawlers allowed on production, with GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Bingbot and CCBot named explicitly; staging is closed.
- **/sitemap.xml**: every page in both languages with hreflang alternates.

## 7. Additions beyond the old site, and open items

**Added**

- Answer-first "In short" paragraphs on all case studies, and FAQ blocks (with FAQPage markup) on the homepage, all four service pages, How we work, Contact and every case: 104 questions per language.
- Structured data: Organization + ProfessionalService (address, area served NL/BE/LU, contact point, knowsAbout, parent), WebSite, Service, Article, FAQPage, BreadcrumbList.
- Insights articles (the old site had none) for informational queries such as nearshore vs offshore, the first 90 days with a remote team, AI and data, legacy modernisation.
- Consistent entity names for industries, services and technologies across all cases.

**Open items (before launch)**

- Confirm the team size (old site: 150+ and 200+; new site: 210+), years in the Dutch market and the number of countries in the group facts sheet.
- Confirm client facts that differ between old stories (telematics client: 14 or 17 years, 24 or 26 countries) before adding them as key figures.
- Written client consent before naming any client; client-approved screenshots for case covers.
- KvK and VAT numbers; Google Business Profile for Nieuwegein with the same name, address and phone.
- Have a Dutch editor review the case texts once; then validate all schema with Google's Rich Results Test.
