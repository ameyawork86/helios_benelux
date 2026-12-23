import type { Locale } from "@/lib/i18n";

/**
 * AI services on the "AI and data" service page: AI audit, integration, AI in existing
 * software, custom AI and AI agents. Same claims in every language.
 */
export type AiServices = { title: string; lead: string; items: { title: string; body: string }[] };

export const aiServices: Record<Locale, AiServices> = {
  nl: {
    title: "AI-diensten",
    lead: "Onze AI-consultants zoeken eerst uit waar AI iets oplevert. Daarna koppelen we AI aan je bestaande systemen of bouwen we een oplossing op maat.",
    items: [
      { title: "AI-audit en AI-scan", body: "We bekijken je processen, data, beveiliging en de AI-tools die je al gebruikt. Je krijgt een lijst met kansen, risico's en kosten, en een plan." },
      { title: "AI-advies en roadmap", body: "Welke toepassing eerst, kopen of bouwen, welke data en kennis je nodig hebt, en hoe je het resultaat meet." },
      { title: "AI-integratie", body: "We koppelen taalmodellen en AI-diensten aan je CRM, ERP, helpdesk en documenten, met je bestaande toegangsrechten." },
      { title: "AI in je bestaande software", body: "Slim zoeken, samenvattingen, gegevens uit documenten halen en een assistent in je eigen applicatie. Zonder alles opnieuw te bouwen." },
      { title: "AI-oplossingen op maat", body: "Assistenten die antwoorden uit je eigen documenten (RAG), machine learning en computer vision, gebouwd voor één bedrijfsvraag." },
      { title: "AI-agents", body: "Agents die taken uitvoeren via tools die jij goedkeurt. Een mens keurt belangrijke acties goed en alles wordt gelogd." },
    ],
  },
  en: {
    title: "AI services",
    lead: "Our AI consultants first find where AI pays off. Then we connect AI to the systems you already run, or build a custom solution.",
    items: [
      { title: "AI audit and readiness scan", body: "We review your processes, data, security and the AI tools you already use. You get a list of opportunities, risks and costs, and a plan." },
      { title: "AI consulting and roadmap", body: "Which use case first, buy or build, which data and skills you need, and how to measure the result." },
      { title: "AI integration", body: "We connect language models and AI services to your CRM, ERP, help desk and documents, with your existing access rights." },
      { title: "AI in your existing software", body: "Smart search, summaries, data extraction from documents and an assistant inside your own application. No rebuild needed." },
      { title: "Custom AI solutions", body: "Assistants that answer from your own documents (RAG), machine learning and computer vision, built for one business question." },
      { title: "AI agents", body: "Agents that complete tasks through tools you approve. A person approves important actions and everything is logged." },
    ],
  },
  fr: {
    title: "Services d'IA",
    lead: "Nos consultants en IA identifient d'abord où l'IA est rentable. Ensuite, nous la connectons à vos systèmes existants ou nous créons une solution sur mesure.",
    items: [
      { title: "Audit IA et diagnostic", body: "Nous analysons vos processus, vos données, votre sécurité et les outils d'IA que vous utilisez déjà. Vous recevez une liste d'opportunités, de risques et de coûts, et un plan." },
      { title: "Conseil en IA et feuille de route", body: "Quel cas d'usage en premier, acheter ou développer, quelles données et compétences il faut, et comment mesurer le résultat." },
      { title: "Intégration de l'IA", body: "Nous connectons les modèles de langage et les services d'IA à votre CRM, votre ERP, votre service client et vos documents, avec vos droits d'accès existants." },
      { title: "L'IA dans vos logiciels existants", body: "Recherche intelligente, résumés, extraction de données de documents et assistant dans votre propre application. Sans tout reconstruire." },
      { title: "Solutions d'IA sur mesure", body: "Assistants qui répondent à partir de vos propres documents (RAG), apprentissage automatique et vision par ordinateur, conçus pour une question métier." },
      { title: "Agents IA", body: "Des agents qui accomplissent des tâches avec les outils que vous approuvez. Une personne valide les actions importantes et tout est journalisé." },
    ],
  },
  de: {
    title: "KI-Leistungen",
    lead: "Unsere KI-Berater klären zuerst, wo sich KI lohnt. Dann verbinden wir KI mit Ihren bestehenden Systemen oder entwickeln eine eigene Lösung.",
    items: [
      { title: "KI-Audit und Reifegrad-Check", body: "Wir prüfen Prozesse, Daten, Sicherheit und die KI-Werkzeuge, die Sie bereits nutzen. Sie erhalten eine Liste mit Chancen, Risiken und Kosten sowie einen Plan." },
      { title: "KI-Beratung und Roadmap", body: "Welcher Anwendungsfall zuerst, kaufen oder entwickeln, welche Daten und Kenntnisse Sie brauchen und wie Sie das Ergebnis messen." },
      { title: "KI-Integration", body: "Wir verbinden Sprachmodelle und KI-Dienste mit CRM, ERP, Helpdesk und Dokumenten, mit Ihren bestehenden Zugriffsrechten." },
      { title: "KI in Ihrer bestehenden Software", body: "Intelligente Suche, Zusammenfassungen, Datenauslese aus Dokumenten und ein Assistent in Ihrer eigenen Anwendung. Ohne Neuentwicklung." },
      { title: "Individuelle KI-Lösungen", body: "Assistenten, die aus Ihren eigenen Dokumenten antworten (RAG), maschinelles Lernen und Bilderkennung, gebaut für eine Geschäftsfrage." },
      { title: "KI-Agenten", body: "Agenten, die Aufgaben über freigegebene Werkzeuge erledigen. Wichtige Aktionen bestätigt ein Mensch, und alles wird protokolliert." },
    ],
  },
};
