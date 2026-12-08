// Questions de la page /faq/, reprises dans llms-full.txt.
// Chaque réponse se lit seule : elle est reprise telle quelle dans les données structurées.
export const themes = [
  {
    titre: 'Capsule IA, l’organisme',
    questions: [
      {
        q: 'Qu’est-ce que Capsule IA ?',
        r: "Capsule IA est un organisme de formation à l'intelligence artificielle certifié Qualiopi, basé à Orléans (Loiret). Il forme les salariés, dirigeants et indépendants des entreprises françaises à utiliser l'IA générative dans leur travail, avec des programmes construits sur mesure à partir de leurs métiers.",
      },
      {
        q: 'Où se trouve Capsule IA ?',
        r: "Capsule IA est installé à Orléans, en Centre-Val de Loire. Les formations ont lieu à distance partout en France, ou en présentiel dans les locaux du client, à Orléans, dans le Loiret et au-delà selon les besoins.",
        lien: { href: '/formation-ia-orleans/', texte: 'Formation IA à Orléans' },
      },
      {
        q: 'Capsule IA est-il certifié Qualiopi ?',
        r: "Oui. Capsule IA est un organisme de formation certifié Qualiopi, la certification qualité nationale des organismes de formation. C'est la condition pour qu'une formation puisse être prise en charge par un OPCO ou un autre financeur public.",
      },
      {
        q: 'Qui sont les formateurs de Capsule IA ?',
        r: "Les formations sont animées par Wissam Bouakline, cheffe de projet et formatrice spécialisée dans les solutions IA métiers et l'automatisation no-code, et par Faouzi Fieve, entrepreneur et formateur en IA générative et en automatisation (Make, n8n).",
      },
    ],
  },
  {
    titre: 'Les formations IA',
    questions: [
      {
        q: 'Quelles formations à l’IA propose Capsule IA ?',
        r: "Capsule IA propose quatre formations construites sur mesure (Acculturation IA, IA & Métiers, IA, RGPD & réglementation, Vibe coding) et quatre parcours intensifs de 16 heures : Bootcamp Claude, Bootcamp ChatGPT, Bootcamp Copilot et Concevoir le cerveau IA de votre entreprise.",
        lien: { href: '/#modules', texte: 'Voir toutes les formations' },
      },
      {
        q: 'Par quelle formation IA commencer quand on débute ?',
        r: "La formation Acculturation IA est conçue pour les équipes qui débutent : comprendre ce qu'une IA générative sait faire, rédiger une consigne claire (contexte, objectif, informations, format) et vérifier une réponse avant de l'utiliser. Aucun prérequis technique n'est demandé.",
        lien: { href: '/acculturation/', texte: 'Formation Acculturation IA' },
      },
      {
        q: 'Formation ChatGPT, Claude ou Copilot : laquelle choisir ?',
        r: "Les trois bootcamps suivent la même progression en 16 heures ; seul l'outil change. Le Bootcamp Copilot convient aux entreprises équipées de Microsoft 365, le Bootcamp ChatGPT aux équipes qui utilisent déjà ChatGPT, le Bootcamp Claude à celles qui veulent aller jusqu'à Claude Code et aux agents. Capsule IA aide à choisir selon les outils en place.",
        lien: { href: '/bootcamp-chatgpt/', texte: 'Formation ChatGPT' },
      },
      {
        q: 'Combien de temps dure une formation IA ?',
        r: "Les bootcamps Claude, ChatGPT, Copilot et Cerveau IA durent 16 heures, découpées en séances qui se terminent chacune par un livrable concret. La durée des formations sur mesure (acculturation, IA par métier, RGPD, vibe coding) est fixée avec l'entreprise selon ses objectifs et le niveau des équipes.",
      },
      {
        q: 'Une formation IA peut-elle être adaptée à notre métier ?',
        r: "Oui. La formation IA & Métiers part des tâches réelles de chaque fonction : marketing et communication, commercial et relation client, administration et gestion, management. Tous les programmes de Capsule IA sont construits à partir des outils et des situations de travail de l'entreprise.",
        lien: { href: '/metiers/', texte: 'Formation IA par métier' },
      },
      {
        q: 'Faut-il savoir programmer pour suivre une formation IA ?',
        r: "Non. Aucune formation de Capsule IA ne demande de savoir programmer. Même le vibe coding, qui consiste à créer une application en décrivant son besoin à une IA, et Claude Code sont enseignés pas à pas à des professionnels qui ne sont pas développeurs.",
        lien: { href: '/vibe-coding/', texte: 'Formation vibe coding' },
      },
    ],
  },
  {
    titre: 'Déroulement',
    questions: [
      {
        q: 'Les formations se déroulent-elles à distance ou en présentiel ?',
        r: "Capsule IA privilégie le distanciel en visioconférence, ce qui permet de former des équipes partout en France. Une session dans les locaux de l'entreprise reste possible, et des modules e-learning peuvent être conçus pour l'organisation.",
        lien: { href: '/ressources/formation-ia-a-distance/', texte: 'Formation IA à distance : comment ça se passe ?' },
      },
      {
        q: 'Peut-on suivre une formation IA seul ou en groupe ?',
        r: "Les deux. Une formation peut être suivie en individuel, en un seul groupe ou en plusieurs groupes au sein de la même entreprise. L'organisation est définie au moment du devis.",
      },
      {
        q: 'Comment se déroule une formation chez Capsule IA ?',
        r: "Quatre étapes : l'analyse du besoin (devis sous 2 heures, rappel d'un formateur sous 48 heures), un programme adapté aux métiers et au niveau des participants, une formation pratique sur des cas tirés de leur quotidien, puis l'évaluation des acquis, un questionnaire de satisfaction et une attestation de fin de formation.",
      },
    ],
  },
  {
    titre: 'Financement et devis',
    questions: [
      {
        q: 'Une formation IA peut-elle être financée par un OPCO ?',
        r: "Oui, selon les critères de chaque OPCO. Capsule IA est certifié Qualiopi, condition nécessaire à la prise en charge, et indique à l'entreprise les démarches à suivre auprès de son OPCO avant le démarrage de la formation.",
        lien: { href: '/ressources/financer-formation-ia-opco/', texte: 'Financer une formation IA : OPCO et Qualiopi' },
      },
      {
        q: 'Combien coûte une formation IA ?',
        r: "Le prix dépend du programme, de la durée, du nombre de participants et du format. Capsule IA établit un devis personnalisé à partir d'un formulaire en ligne de deux minutes et l'envoie sous 2 heures.",
        lien: { href: '/devis/', texte: 'Demander un devis' },
      },
      {
        q: 'En combien de temps reçoit-on un devis ?',
        r: "Sous 2 heures après la demande en ligne. Un formateur rappelle ensuite sous 48 heures pour affiner le programme avec l'entreprise.",
      },
    ],
  },
  {
    titre: 'IA, RGPD et AI Act',
    questions: [
      {
        q: 'L’AI Act oblige-t-il les entreprises à former leurs salariés à l’IA ?',
        r: "L'article 4 de l'AI Act (règlement (UE) 2024/1689), applicable depuis le 2 février 2025, demande aux entreprises qui utilisent des systèmes d'IA d'assurer un niveau suffisant de « maîtrise de l'IA » à leur personnel. Le texte n'impose ni programme, ni durée, ni certificat : chaque entreprise choisit des moyens proportionnés à ses usages.",
        lien: { href: '/ressources/ai-act-obligation-formation-ia/', texte: "AI Act : l'obligation de former ses équipes" },
      },
      {
        q: 'Peut-on utiliser l’IA au travail en respectant le RGPD ?',
        r: "Oui, à condition de savoir ce que l'on transmet à l'outil : repérer les données personnelles et les informations confidentielles, anonymiser un document si besoin et vérifier les réglages de l'outil. La formation IA, RGPD & réglementation de Capsule IA apprend ces réflexes.",
        lien: { href: '/rgpd-reglementation/', texte: 'Formation IA, RGPD et AI Act' },
      },
    ],
  },
];

