import type { Block } from "./insights";

/** French and German versions of the sample articles in insights.ts (same order, same claims). */
export type InsightText = { title: string; excerpt: string; body: Block[] };

export const insightsI18n: Record<string, { fr: InsightText; de: InsightText }> = {
  "nearshore-or-offshore": {
    fr: {
      title: "Nearshore, offshore ou équipe hybride : que choisir pour votre organisation ?",
      excerpt: "Externaliser, ce n'est pas chercher le taux horaire le plus bas. C'est savoir à quelle vitesse une équipe comprend ce que vous voulez dire. Voici comment trancher.",
      body: [
        { type: "p", text: "Quand on fait développer un logiciel hors de son organisation, on se voit vite proposer trois modèles : nearshore, offshore ou un mélange. Sur le papier, ils diffèrent surtout par le tarif et le fuseau horaire. En pratique, ils diffèrent par autre chose : la quantité de traduction nécessaire entre votre question et le code qui revient." },
        { type: "h2", text: "Là où l'externalisation déraille le plus souvent" },
        { type: "p", text: "Les projets bloquent rarement sur les connaissances techniques. Ils bloquent sur des hypothèses que personne n'exprime : ce que signifie « terminé », qui décide quand le planning glisse, et jusqu'où un retour peut être direct. Plus l'écart de culture et de communication est grand, plus ces hypothèses se heurtent." },
        { type: "ul", items: ["Des critères d'acceptation flous, donc du travail fait deux fois", "Pas d'interlocuteur fixe qui comprend à la fois le métier et la technique", "Une qualité qui n'apparaît qu'à la livraison, pas pendant le sprint"] },
        { type: "h2", text: "Trois questions pour faire votre choix" },
        { type: "p", text: "Ne partez pas du modèle, partez de votre situation. Avez-vous en interne un product owner solide et une direction technique ? Une équipe à distance peut alors s'intégrer directement. Si ce rôle manque, il vous faut quelqu'un pour faire le lien." },
        { type: "ul", items: ["Qui veille à l'architecture et à la qualité, et cette personne parle-t-elle votre langue ?", "De combien d'heures de travail communes avez-vous besoin pour vous coordonner chaque jour ?", "Pouvez-vous choisir l'équipe vous-même, ou recevez-vous qui est disponible ?"] },
        { type: "quote", text: "L'équipe la moins chère est celle qui comprend du premier coup ce que vous voulez dire." },
        { type: "h2", text: "Le modèle hybride" },
        { type: "p", text: "Chez Helios Benelux, un architecte technique et chef de projet néerlandais se tient toujours entre vous et l'équipe d'ingénieurs. Vous gardez un interlocuteur qui connaît le contexte, l'équipe travaille dans vos outils et vos sprints, et vous choisissez vous-même sa composition. Vous combinez ainsi la capacité d'une équipe à distance et la maîtrise attendue d'un partenaire local." },
      ],
    },
    de: {
      title: "Nearshore, Offshore oder ein hybrides Team: Was passt zu Ihrem Unternehmen?",
      excerpt: "Beim Outsourcing geht es nicht um den niedrigsten Stundensatz, sondern darum, wie schnell ein Team versteht, was Sie meinen. So wägen Sie ab.",
      body: [
        { type: "p", text: "Wer Software außerhalb des eigenen Unternehmens entwickeln lässt, bekommt schnell drei Modelle angeboten: Nearshore, Offshore oder eine Mischform. Auf dem Papier unterscheiden sie sich vor allem in Preis und Zeitzone. In der Praxis unterscheiden sie sich in etwas anderem: wie viel Übersetzung zwischen Ihrer Frage und dem gelieferten Code nötig ist." },
        { type: "h2", text: "Wo Outsourcing meist schiefgeht" },
        { type: "p", text: "Projekte scheitern selten am technischen Wissen. Sie scheitern an Annahmen, die niemand ausspricht: was „fertig“ bedeutet, wer entscheidet, wenn der Plan rutscht, und wie direkt Feedback sein darf. Je größer der Abstand in Kultur und Kommunikation, desto öfter prallen diese Annahmen aufeinander." },
        { type: "ul", items: ["Unklare Abnahmekriterien, sodass Arbeit doppelt gemacht wird", "Kein fester Ansprechpartner, der Geschäft und Technik versteht", "Qualität, die erst bei der Lieferung sichtbar wird, nicht während des Sprints"] },
        { type: "h2", text: "Drei Fragen für Ihre Entscheidung" },
        { type: "p", text: "Beginnen Sie nicht beim Modell, sondern bei Ihrer eigenen Situation. Haben Sie intern einen starken Product Owner und technische Leitung? Dann kann ein Remote-Team direkt andocken. Fehlt diese Rolle, brauchen Sie jemanden, der die Lücke schließt." },
        { type: "ul", items: ["Wer sichert Architektur und Qualität, und spricht diese Person Ihre Sprache?", "Wie viel Überschneidung der Arbeitszeiten brauchen Sie für die tägliche Abstimmung?", "Können Sie das Team selbst auswählen, oder bekommen Sie, wer gerade frei ist?"] },
        { type: "quote", text: "Das günstigste Team ist das, das beim ersten Mal versteht, was Sie meinen." },
        { type: "h2", text: "Das hybride Modell" },
        { type: "p", text: "Bei Helios Benelux steht immer ein niederländischer technischer Architekt und Projektleiter zwischen Ihnen und dem Entwicklerteam. Sie behalten einen Ansprechpartner, der den Kontext kennt, das Team arbeitet in Ihren Tools und Sprints, und Sie wählen die Besetzung selbst. So verbinden Sie die Kapazität eines Remote-Teams mit der Kontrolle, die Sie von einem lokalen Partner erwarten." },
      ],
    },
  },
  "first-90-days-with-a-remote-team": {
    fr: {
      title: "Les 90 premiers jours avec une équipe d'ingénieurs à distance",
      excerpt: "Un bon départ donne le rythme de toute la collaboration. Un découpage pratique, de l'intégration à la première mise en production.",
      body: [
        { type: "p", text: "Intégrer une nouvelle équipe ressemble souvent à un investissement qui ne paie que plus tard. Avec un plan clair pour les trois premiers mois, ce moment arrive bien plus tôt." },
        { type: "h2", text: "Jours 1 à 30 : le contexte avant le code" },
        { type: "p", text: "Les premières semaines, laissez surtout l'équipe comprendre. L'accès aux dépôts et aux environnements est la première étape, mais le vrai accélérateur, c'est le contexte : pourquoi le produit existe, qui sont ses utilisateurs et quelles décisions ont déjà été prises." },
        { type: "ul", items: ["Une vue d'ensemble de l'architecture et les principales décisions de conception", "Une première mission petite et bien définie, livrée de bout en bout", "Des rendez-vous fixes pour le point quotidien, l'affinage et la démo"] },
        { type: "h2", text: "Jours 31 à 60 : construire la responsabilité" },
        { type: "p", text: "Confiez maintenant à l'équipe sa propre partie du produit. La responsabilité d'un module ou d'une fonction marche mieux que des tickets épars venus de toutes parts, et elle rend la qualité mesurable." },
        { type: "h2", text: "Jours 61 à 90 : plus vite ensemble" },
        { type: "p", text: "Après deux mois, l'équipe devrait contribuer à la feuille de route. Faites ensemble le point sur ce qui fonctionne : délai de réalisation, nombre de remarques après revue et fréquence des réalignements." },
        { type: "quote", text: "Ne mesurez pas à quel point l'équipe est occupée. Mesurez combien de fois le travail est juste du premier coup." },
        { type: "p", text: "Dans notre modèle hybride, le responsable technique néerlandais accompagne ces phases. Il veille à ce que le contexte ne se perde pas et à ce que vous sachiez toujours où en est l'équipe." },
      ],
    },
    de: {
      title: "Die ersten 90 Tage mit einem Remote-Entwicklerteam",
      excerpt: "Ein guter Start gibt den Rhythmus für die ganze Zusammenarbeit vor. Eine praktische Aufteilung vom Onboarding bis zum ersten Release.",
      body: [
        { type: "p", text: "Ein neues Team einzubinden, fühlt sich oft wie eine Investition an, die sich erst später auszahlt. Mit einem klaren Plan für die ersten drei Monate kommt dieser Punkt deutlich früher." },
        { type: "h2", text: "Tag 1 bis 30: Kontext vor Code" },
        { type: "p", text: "Lassen Sie das Team in den ersten Wochen vor allem verstehen. Zugang zu Repositories und Umgebungen ist der erste Schritt, aber der eigentliche Beschleuniger ist Kontext: warum es das Produkt gibt, wer es nutzt und welche Entscheidungen schon gefallen sind." },
        { type: "ul", items: ["Ein Architekturüberblick und die wichtigsten Designentscheidungen", "Eine kleine, klar abgegrenzte erste Aufgabe, die durchgängig geliefert wird", "Feste Termine für Stand-up, Refinement und Demo"] },
        { type: "h2", text: "Tag 31 bis 60: Verantwortung aufbauen" },
        { type: "p", text: "Geben Sie dem Team jetzt einen eigenen Teil des Produkts. Verantwortung für ein Modul oder eine Funktion funktioniert besser als lose Tickets aus allen Richtungen, und sie macht Qualität messbar." },
        { type: "h2", text: "Tag 61 bis 90: gemeinsam schneller" },
        { type: "p", text: "Nach zwei Monaten sollte das Team an der Roadmap mitdenken. Prüfen Sie gemeinsam, was funktioniert: Durchlaufzeit, Anzahl der Befunde nach dem Review und wie oft Arbeit neu abgestimmt werden muss." },
        { type: "quote", text: "Messen Sie nicht, wie beschäftigt das Team ist. Messen Sie, wie oft Arbeit beim ersten Mal stimmt." },
        { type: "p", text: "In unserem hybriden Modell begleitet der niederländische Tech Lead diese Phasen. Er sorgt dafür, dass kein Kontext verloren geht und dass Sie immer wissen, wo das Team steht." },
      ],
    },
  },
  "ai-in-your-business-start-with-the-data": {
    fr: {
      title: "L'IA dans votre entreprise ? Commencez par vos données, pas par le modèle",
      excerpt: "La plupart des projets d'IA ne butent pas sur le modèle, mais sur les données qui sont dessous. Voici comment poser une base qui fonctionne.",
      body: [
        { type: "p", text: "L'IA générative donne envie de commencer tout de suite par un chatbot ou un assistant. Mais un assistant ne vaut que ce que valent les informations auxquelles il accède. Remettre d'abord la base de données en ordre donne des résultats bien plus vite." },
        { type: "h2", text: "Trois signes que vos données ne sont pas encore prêtes" },
        { type: "ul", items: ["La même question donne des réponses différentes selon les systèmes", "Les rapports sont assemblés à la main dans des tableurs", "Personne ne sait exactement qui est responsable de quelles données"] },
        { type: "h2", text: "Une approche sobre en quatre étapes" },
        { type: "ul", items: ["Choisissez une question métier qui coûte beaucoup de temps aujourd'hui", "Cartographiez les sources et construisez un modèle de données fiable", "Rendez d'abord l'information visible dans un tableau de bord", "Ajoutez ensuite l'IA, avec un contrôle humain des résultats"] },
        { type: "quote", text: "L'IA accélère ce qui existe déjà. Des données en désordre deviennent juste plus vite en désordre." },
        { type: "h2", text: "Intégrer les règles dès la conception" },
        { type: "p", text: "La réglementation européenne, comme le RGPD et le règlement sur l'IA, demande de la transparence sur l'usage des données et des modèles. En tenir compte dès la première conception évite des modifications coûteuses plus tard." },
        { type: "p", text: "Vous voulez interroger vos propres données d'entreprise en langage courant ? SOL BI by Helios est un bon point de départ. Pour du sur-mesure, nos équipes construisent des modèles de données, des tableaux de bord et des applications d'IA adaptés à votre situation." },
      ],
    },
    de: {
      title: "KI im Unternehmen? Beginnen Sie mit Ihren Daten, nicht mit dem Modell",
      excerpt: "Die meisten KI-Projekte stolpern nicht über das Modell, sondern über die Daten darunter. So legen Sie eine Basis, die funktioniert.",
      body: [
        { type: "p", text: "Generative KI verleitet dazu, sofort mit einem Chatbot oder Assistenten zu beginnen. Doch ein Assistent ist nur so gut wie die Informationen, an die er herankommt. Wer zuerst die Datenbasis in Ordnung bringt, sieht viel schneller Ergebnisse." },
        { type: "h2", text: "Drei Zeichen, dass Ihre Daten noch nicht bereit sind" },
        { type: "ul", items: ["Dieselbe Frage liefert in verschiedenen Systemen verschiedene Antworten", "Berichte werden von Hand in Tabellen zusammengestellt", "Niemand weiß genau, wem welche Daten gehören"] },
        { type: "h2", text: "Ein nüchterner Ansatz in vier Schritten" },
        { type: "ul", items: ["Wählen Sie eine Geschäftsfrage, die heute viel Zeit kostet", "Erfassen Sie die Quellen und bauen Sie ein verlässliches Datenmodell", "Machen Sie die Erkenntnis zuerst in einem Dashboard sichtbar", "Ergänzen Sie dann KI, mit menschlicher Prüfung der Ergebnisse"] },
        { type: "quote", text: "KI beschleunigt, was schon da ist. Unordentliche Daten werden einfach schneller unordentlich." },
        { type: "h2", text: "Regeln von Anfang an einbauen" },
        { type: "p", text: "Europäische Regulierung wie die DSGVO und die KI-Verordnung verlangt Transparenz darüber, wie Daten und Modelle genutzt werden. Wer das schon im ersten Entwurf berücksichtigt, vermeidet teure Änderungen später." },
        { type: "p", text: "Sie möchten Ihren eigenen Unternehmensdaten Fragen in normaler Sprache stellen? SOL BI by Helios ist ein guter Startpunkt. Für individuelle Lösungen bauen unsere Teams Datenmodelle, Dashboards und KI-Anwendungen, die zu Ihrer Situation passen." },
      ],
    },
  },
  "legacy-modernisation-without-a-big-bang": {
    fr: {
      title: "Moderniser un système ancien sans big bang",
      excerpt: "Une refonte complète semble propre, mais c'est rarement la voie la plus rapide. Moderniser étape par étape garde votre activité en marche.",
      body: [
        { type: "p", text: "Beaucoup d'organisations tournent sur un logiciel qui a fait exactement ce qu'il fallait, mais qui freine aujourd'hui leur croissance. Le réflexe est souvent de tout reconstruire. Cela signifie des mois ou des années avec deux systèmes côte à côte et peu de nouveautés." },
        { type: "h2", text: "L'alternative : remplacer étape par étape" },
        { type: "p", text: "Avec une modernisation progressive, vous placez de nouveaux composants à côté du système existant et déplacez les fonctions morceau par morceau. Les utilisateurs remarquent surtout que les choses s'améliorent, pas qu'on bascule quelque chose." },
        { type: "ul", items: ["Commencez par la partie qui cause le plus de difficultés ou de coûts", "Définissez les intégrations sous forme d'API claires, pour que l'ancien et le nouveau fonctionnent ensemble", "Automatisez les tests et les déploiements avant de déplacer de gros morceaux"] },
        { type: "h2", text: "Le cloud là où il rapporte" },
        { type: "p", text: "Le serverless et les microservices peuvent réduire les coûts et faciliter la montée en charge, mais tous les composants n'en profitent pas. Choisissez le meilleur emplacement pour chaque partie, et mesurez l'effet." },
        { type: "quote", text: "La modernisation n'est pas un projet avec une date de fin. C'est une façon de travailler." },
        { type: "p", text: "Nos architectes établissent d'abord un plan fondé sur votre environnement existant. Une équipe à distance le réalise ensuite, avec un responsable technique néerlandais qui veille à ce que l'activité quotidienne continue." },
      ],
    },
    de: {
      title: "Altsysteme modernisieren ohne Big Bang",
      excerpt: "Ein kompletter Neubau klingt sauber, ist aber selten der schnellste Weg. Schrittweise Modernisierung hält Ihren Betrieb am Laufen.",
      body: [
        { type: "p", text: "Viele Unternehmen arbeiten mit Software, die einmal genau das tat, was nötig war, heute aber das Wachstum bremst. Der Reflex ist oft: alles neu bauen. Das bedeutet Monate oder Jahre mit zwei Systemen nebeneinander und wenig Neuem." },
        { type: "h2", text: "Die Alternative: Schritt für Schritt ersetzen" },
        { type: "p", text: "Bei der schrittweisen Modernisierung setzen Sie neue Komponenten neben das bestehende System und verlagern Funktionen Stück für Stück. Nutzer merken vor allem, dass es besser wird, nicht, dass etwas umgestellt wird." },
        { type: "ul", items: ["Beginnen Sie mit dem Teil, der die meisten Probleme oder Kosten verursacht", "Definieren Sie Schnittstellen als klare APIs, damit Alt und Neu zusammenarbeiten", "Automatisieren Sie Tests und Deployments, bevor Sie große Teile verlagern"] },
        { type: "h2", text: "Cloud dort, wo sie sich lohnt" },
        { type: "p", text: "Serverless und Microservices können Kosten senken und Skalierung erleichtern, aber nicht jede Komponente profitiert davon. Wählen Sie für jeden Teil den besten Ort, und messen Sie die Wirkung." },
        { type: "quote", text: "Modernisierung ist kein Projekt mit Enddatum. Sie ist eine Arbeitsweise." },
        { type: "p", text: "Unsere Architekten erstellen zuerst einen Plan auf Basis Ihrer bestehenden Landschaft. Ein Remote-Team setzt ihn dann um, mit einem niederländischen Tech Lead, der dafür sorgt, dass der Tagesbetrieb weiterläuft." },
      ],
    },
  },
};
