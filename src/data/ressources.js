// Articles de la rubrique Ressources. Pour en ajouter un : copier un bloc,
// changer le slug (adresse de la page), les textes et la date.
export const ressources = [
  {
    slug: 'rediger-un-bon-prompt',
    titre: 'Comment rédiger un bon prompt : la méthode en 4 éléments',
    description:
      "Contexte, objectif, informations, format : la méthode simple pour obtenir d'une IA générative une réponse utilisable du premier coup.",
    theme: 'Acculturation IA',
    lecture: 4,
    date: '2026-11-14',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Une IA générative ne devine pas ce que vous avez en tête. Elle répond à ce qui est écrit. Si la consigne est vague, la réponse l'est aussi, et l'on perd du temps en allers-retours. La bonne nouvelle : quatre éléments suffisent à changer le résultat.</p>
<h2>1. Le contexte</h2>
<p>Dites à l'IA dans quelle situation vous êtes : votre métier, votre interlocuteur, l'enjeu. « Je suis responsable d'une équipe de six personnes et je prépare le compte rendu de notre réunion hebdomadaire » oriente déjà le ton et le niveau de détail.</p>
<h2>2. L'objectif</h2>
<p>Précisez ce que vous voulez obtenir et à quoi cela va servir. « Résume ce texte » ne dit pas si vous cherchez une synthèse pour décider, un message à envoyer ou une liste d'actions. Un objectif clair évite les réponses hors sujet.</p>
<h2>3. Les informations</h2>
<p>Donnez la matière : vos notes, les chiffres, les contraintes. L'IA travaille bien mieux sur des éléments fournis que sur ce qu'elle suppose. C'est aussi le moment de vérifier ce que vous transmettez : pas de données personnelles ni d'informations confidentielles sans y être autorisé.</p>
<h2>4. Le format</h2>
<p>Indiquez la forme attendue : longueur, structure, ton. « Trois décisions, puis les actions avec un responsable et une échéance » donne un document directement exploitable.</p>
<h2>Un exemple avant / après</h2>
<p><strong>Avant :</strong> « Fais-moi un compte rendu. »</p>
<p><strong>Après :</strong> « Voici mes notes de la réunion d'équipe de lundi (six participants). Rédige un compte rendu d'une demi-page : les trois décisions prises, puis la liste des actions avec le responsable et la date. Ton neutre, phrases courtes. »</p>
<h2>Trois réflexes à garder</h2>
<ul>
<li><strong>Relire et vérifier.</strong> Une réponse bien écrite peut contenir une erreur. Les faits, chiffres et citations se contrôlent.</li>
<li><strong>Affiner plutôt que recommencer.</strong> Demandez une version plus courte, un autre ton, un point à développer.</li>
<li><strong>Garder la main.</strong> L'IA propose, vous décidez de ce qui part sous votre nom.</li>
</ul>`,
  },
  {
    slug: 'ia-rgpd-reflexes-entreprise',
    titre: "IA et RGPD : 6 réflexes avant d'utiliser un assistant IA au travail",
    description:
      "Données personnelles, confidentialité, AI Act : les six réflexes à adopter en entreprise avant de transmettre un document à un assistant IA.",
    theme: 'RGPD & réglementation',
    lecture: 5,
    date: '2026-11-14',
    module: { href: '/rgpd-reglementation/', nom: 'la formation RGPD & réglementation' },
    corps: `
<p>Résumer un document client, reformuler un e-mail, analyser un tableau : ces usages paraissent anodins. Ils posent pourtant une question simple : qu'est-ce que je suis en train de transmettre, et à qui ? Voici six réflexes à installer dans une équipe.</p>
<h2>1. Repérer les données personnelles</h2>
<p>Au sens du RGPD, une donnée personnelle est toute information se rapportant à une personne identifiée ou identifiable : nom, adresse e-mail, numéro de téléphone, mais aussi un identifiant client ou une combinaison d'éléments qui permet de reconnaître quelqu'un.</p>
<h2>2. Repérer ce qui est confidentiel</h2>
<p>Le RGPD ne couvre pas tout. Un prix négocié, une stratégie commerciale ou un contrat ne sont pas des données personnelles, mais ils peuvent être couverts par le secret des affaires ou une clause de confidentialité.</p>
<h2>3. Savoir quel outil on utilise</h2>
<p>Un outil validé par l'entreprise, avec un contrat, n'offre pas les mêmes garanties qu'un compte gratuit ouvert à titre personnel. Avant de s'en servir, il faut savoir où vont les données et si elles peuvent être réutilisées par l'éditeur.</p>
<h2>4. Minimiser et anonymiser</h2>
<p>Ne transmettez que ce qui est nécessaire à la tâche. Remplacer les noms et coordonnées par des mentions neutres (« le client », « la société A ») suffit souvent pour obtenir le même résultat.</p>
<h2>5. Vérifier ce que l'IA produit</h2>
<p>Une réponse peut être inexacte ou incomplète. La personne qui l'utilise reste responsable de ce qu'elle envoie ou décide à partir de cette réponse.</p>
<h2>6. Demander quand on a un doute</h2>
<p>Le délégué à la protection des données (DPO), le service juridique ou le responsable informatique sont là pour ça. Une charte d'usage de l'IA aide chacun à savoir ce qui est permis.</p>
<h2>Et l'AI Act ?</h2>
<p>Le règlement européen sur l'intelligence artificielle (règlement (UE) 2024/1689) est entré en vigueur le 1<sup>er</sup> août 2024 et s'applique par étapes. Depuis le 2 février 2025, son article 4 demande aux organisations qui utilisent des systèmes d'IA de veiller à ce que leur personnel dispose d'un niveau suffisant de maîtrise de l'IA. Former ses équipes fait donc partie des attentes du texte.</p>
<p class="note">Cet article donne des repères généraux et ne remplace pas un avis juridique adapté à votre situation.</p>`,
  },
  {
    slug: 'vibe-coding-definition',
    titre: 'Vibe coding : définition, usages et limites',
    description:
      "Qu'est-ce que le vibe coding ? Définition, exemples d'outils que l'on peut créer avec l'IA sans être développeur, et limites à connaître.",
    theme: 'Vibe coding',
    lecture: 4,
    date: '2026-11-14',
    module: { href: '/vibe-coding/', nom: 'la formation Vibe coding' },
    corps: `
<p>Le terme « vibe coding » a été popularisé début 2025 par le chercheur Andrej Karpathy. Il désigne une façon de créer un logiciel en décrivant ce que l'on veut à une IA, en langage courant, puis en faisant évoluer le résultat par échanges successifs, plutôt qu'en écrivant soi-même le code.</p>
<h2>Comment ça se passe, concrètement</h2>
<ol>
<li><strong>Décrire.</strong> On formule le besoin : « un formulaire pour enregistrer les demandes de congés de l'équipe, avec un récapitulatif par mois ».</li>
<li><strong>Générer.</strong> L'IA produit une première version qui fonctionne.</li>
<li><strong>Tester.</strong> On l'essaie, on repère ce qui ne va pas.</li>
<li><strong>Améliorer.</strong> On demande les corrections, une par une, jusqu'à obtenir un prototype satisfaisant.</li>
</ol>
<h2>Ce que l'on peut créer</h2>
<ul>
<li>un formulaire interne ou un mini-outil de suivi ;</li>
<li>un tableau de bord à partir d'un fichier de données ;</li>
<li>une maquette cliquable pour présenter une idée à un prestataire ou à sa direction ;</li>
<li>un petit automatisme qui évite une tâche répétitive.</li>
</ul>
<h2>Pour qui ?</h2>
<p>Pour les personnes qui ont des idées d'outils sans être développeurs : chefs de projet, équipes métier, managers. L'objectif n'est pas de devenir développeur, mais de savoir transformer un besoin en prototype et de mieux dialoguer avec les équipes techniques.</p>
<h2>Les limites à connaître</h2>
<ul>
<li><strong>Un prototype n'est pas un produit.</strong> Sécurité, données personnelles, maintenance : ces sujets demandent une vérification par une personne compétente avant tout déploiement.</li>
<li><strong>Le code généré peut contenir des erreurs.</strong> Il faut tester, y compris les cas inhabituels.</li>
<li><strong>La clarté de la demande fait la qualité du résultat.</strong> Savoir décrire un besoin reste la compétence centrale.</li>
</ul>`,
  },
  {
    slug: 'financer-formation-ia-opco',
    titre: 'Financer une formation IA : OPCO et Qualiopi, mode d’emploi',
    description:
      "À quoi sert la certification Qualiopi, quel est le rôle de votre OPCO et quelles étapes suivre pour demander la prise en charge d'une formation à l'IA.",
    theme: 'Financement',
    lecture: 4,
    date: '2026-11-14',
    module: { href: '/devis/', nom: 'notre devis interactif' },
    corps: `
<p>Former une équipe à l'IA a un coût, et une partie peut souvent être prise en charge. Encore faut-il savoir à qui s'adresser et dans quel ordre. Voici les repères essentiels.</p>
<h2>À quoi sert la certification Qualiopi ?</h2>
<p>Qualiopi est la certification qualité des prestataires de formation. Depuis le 1<sup>er</sup> janvier 2022, elle est obligatoire pour qu'une action de formation puisse être financée par des fonds publics ou mutualisés, dont ceux des OPCO. Choisir un organisme certifié est donc la première condition d'une prise en charge.</p>
<h2>Qu'est-ce qu'un OPCO ?</h2>
<p>Les opérateurs de compétences (OPCO) sont onze organismes agréés par l'État, organisés par secteurs d'activité. Chaque entreprise relève d'un OPCO, déterminé par sa convention collective. Ils accompagnent en particulier les entreprises de moins de 50 salariés dans le financement de leur plan de développement des compétences.</p>
<h2>Les étapes d'une demande</h2>
<ol>
<li><strong>Identifier votre OPCO.</strong> Il dépend de votre convention collective ; votre service paie ou votre expert-comptable le connaît.</li>
<li><strong>Définir le besoin.</strong> Public concerné, objectifs, format, dates envisagées.</li>
<li><strong>Obtenir un devis et un programme</strong> auprès d'un organisme certifié Qualiopi.</li>
<li><strong>Déposer la demande</strong> sur l'espace en ligne de votre OPCO, avant le début de la formation.</li>
<li><strong>Attendre l'accord</strong> de prise en charge avant de démarrer.</li>
</ol>
<h2>Ce qui varie d'un OPCO à l'autre</h2>
<p>Les montants, les plafonds et les priorités de financement sont fixés par chaque OPCO et par chaque branche, et ils évoluent d'une année à l'autre. Seul votre OPCO peut confirmer ce qui sera pris en charge pour votre entreprise.</p>
<p>Capsule IA est certifié Qualiopi et vous fournit le devis et le programme nécessaires à votre dossier.</p>`,
  },
  {
    slug: 'ai-act-obligation-formation-ia',
    titre: "AI Act : l'obligation de former ses équipes à l'IA",
    description:
      "Depuis février 2025, l'article 4 de l'AI Act demande aux entreprises d'assurer la « maîtrise de l'IA » de leurs équipes. Ce que dit le texte et comment s'y préparer.",
    theme: 'RGPD & réglementation',
    lecture: 5,
    date: '2026-11-15',
    module: { href: '/rgpd-reglementation/', nom: 'la formation RGPD & réglementation' },
    corps: `
<p>L'AI Act, le règlement européen sur l'intelligence artificielle (règlement (UE) 2024/1689), ne concerne pas seulement les éditeurs de logiciels. Son article 4 s'adresse aussi aux entreprises qui se contentent d'utiliser des outils d'IA : elles doivent veiller à ce que les personnes qui s'en servent aient un niveau suffisant de « maîtrise de l'IA ». Cette disposition s'applique depuis le 2 février 2025.</p>
<h2>Que dit l'article 4 ?</h2>
<p>Le texte demande aux fournisseurs et aux « déployeurs » de systèmes d'IA de prendre des mesures pour garantir, dans toute la mesure du possible, un niveau suffisant de maîtrise de l'IA pour leur personnel et pour les autres personnes qui utilisent ces systèmes en leur nom. Ces mesures tiennent compte des connaissances techniques, de l'expérience et de la formation des personnes, ainsi que du contexte dans lequel l'IA est utilisée.</p>
<h2>Qui est concerné ?</h2>
<p>Un « déployeur » est une organisation qui utilise un système d'IA dans un cadre professionnel. Une entreprise dont les salariés se servent d'un assistant IA pour rédiger, résumer ou analyser des documents entre donc dans le champ du texte, quelle que soit sa taille.</p>
<h2>Que signifie « maîtrise de l'IA » ?</h2>
<p>Le règlement la définit comme les compétences, les connaissances et la compréhension qui permettent d'utiliser les systèmes d'IA en connaissance de cause, en ayant conscience de leurs possibilités, de leurs risques et des préjudices qu'ils peuvent causer. Concrètement, un collaborateur devrait savoir :</p>
<ul>
<li>ce qu'un outil d'IA générative peut et ne peut pas faire ;</li>
<li>qu'une réponse bien écrite peut être fausse, et comment la vérifier ;</li>
<li>quelles informations il ne doit pas transmettre à l'outil ;</li>
<li>à qui s'adresser en cas de doute.</li>
</ul>
<h2>Faut-il un certificat ou une formation précise ?</h2>
<p>Non. Le texte n'impose ni programme type, ni durée, ni certificat. Il fixe un objectif et laisse chaque organisation choisir les moyens, proportionnés à ses usages : une équipe qui utilise un assistant pour reformuler des courriels n'a pas les mêmes besoins qu'un service qui s'appuie sur l'IA pour trier des candidatures.</p>
<h2>Comment s'y préparer</h2>
<ol>
<li><strong>Recenser les usages.</strong> Quels outils d'IA sont utilisés, par qui et pour quelles tâches ?</li>
<li><strong>Adapter le niveau au public.</strong> Un socle commun pour tous, des approfondissements pour les fonctions les plus exposées.</li>
<li><strong>Former sur des cas réels.</strong> Les réflexes s'acquièrent sur les situations de travail des participants, pas sur des généralités.</li>
<li><strong>Garder une trace.</strong> Programme, date, participants : ces éléments montrent les mesures prises.</li>
<li><strong>Mettre à jour.</strong> Les outils et les usages évoluent, les repères aussi.</li>
</ol>
<p>Pour les réflexes du quotidien, voir aussi <a href="/ressources/ia-rgpd-reflexes-entreprise/">IA et RGPD : 6 réflexes avant d'utiliser un assistant IA au travail</a>.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique. Pour une situation particulière, rapprochez-vous de votre délégué à la protection des données ou de votre conseil.</p>`,
  },
  {
    slug: 'choisir-formation-ia-entreprise',
    titre: 'Comment choisir une formation IA pour son entreprise : 7 critères',
    description:
      "Objectifs, niveau des équipes, cas pratiques, formateur, format, financement : sept critères pour comparer les formations IA et éviter les programmes trop généraux.",
    theme: 'Choisir sa formation',
    lecture: 5,
    date: '2026-11-15',
    module: { href: '/devis/', nom: 'notre devis interactif' },
    corps: `
<p>Les offres de formation à l'intelligence artificielle se sont multipliées, et elles se ressemblent sur le papier. Pour les comparer, sept critères permettent de distinguer un programme utile d'une présentation générale que les équipes auront oubliée la semaine suivante.</p>
<h2>1. Un objectif formulé en situations de travail</h2>
<p>« Découvrir l'IA » n'est pas un objectif. « Savoir préparer un compte rendu, une relance client ou une synthèse avec un assistant IA, et vérifier le résultat » en est un. Demandez ce que les participants sauront faire en sortant.</p>
<h2>2. Un programme adapté au niveau réel des équipes</h2>
<p>Dans une même entreprise, certains utilisent déjà l'IA tous les jours et d'autres ne l'ont jamais ouverte. Un bon organisme pose la question avant de proposer un programme, et prévoit un socle commun plutôt qu'un contenu unique pour tous. C'est le rôle d'une formation d'<a href="/acculturation/">acculturation IA</a>.</p>
<h2>3. Des cas pratiques tirés de votre activité</h2>
<p>C'est le critère qui pèse le plus sur ce qui restera après la formation. Les exercices doivent porter sur vos documents types, vos outils et vos tâches, pas sur des exemples génériques. Les besoins d'un commercial ne sont pas ceux d'une équipe administrative : voir nos <a href="/ressources/usages-ia-par-metier/">usages concrets de l'IA par métier</a>.</p>
<h2>4. Un formateur qui pratique</h2>
<p>Renseignez-vous sur la personne qui animera la session : utilise-t-elle ces outils dans son propre travail ? A-t-elle déjà accompagné des équipes comparables aux vôtres ?</p>
<h2>5. Une place pour les règles et les limites</h2>
<p>Une formation sérieuse aborde ce qu'il ne faut pas transmettre à un outil, la vérification des réponses et le cadre réglementaire. Depuis février 2025, l'AI Act demande d'ailleurs aux entreprises d'assurer la <a href="/ressources/ai-act-obligation-formation-ia/">maîtrise de l'IA de leurs équipes</a>.</p>
<h2>6. Un format compatible avec votre organisation</h2>
<p>À distance, dans vos locaux, en e-learning : le bon format est celui que vos équipes pourront réellement suivre. Le distanciel permet de réunir des sites éloignés et de découper la formation en séances courtes. Voir <a href="/ressources/formation-ia-a-distance/">comment se déroule une formation IA à distance</a>.</p>
<h2>7. La certification Qualiopi et le financement</h2>
<p>La certification Qualiopi est la condition pour qu'une formation puisse être financée par un OPCO. Vérifiez-la avant de demander un devis, et consultez notre guide pour <a href="/ressources/financer-formation-ia-opco/">financer une formation IA</a>.</p>
<h2>Les questions à poser avant de signer</h2>
<ul>
<li>Le programme sera-t-il adapté après un échange sur nos besoins ?</li>
<li>Sur quels cas pratiques les participants travailleront-ils ?</li>
<li>Qui anime, et quelle est son expérience des outils ?</li>
<li>Que reçoivent les participants après la session pour continuer seuls ?</li>
</ul>`,
  },
  {
    slug: 'usages-ia-par-metier',
    titre: 'IA au travail : 12 usages concrets par métier',
    description:
      "Marketing, commercial, administration, management : douze usages concrets de l'IA générative au travail, avec le point à vérifier pour chacun.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-11-15',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Un assistant IA est utile quand il s'applique à une tâche précise. Voici douze usages que l'on retrouve le plus souvent dans les équipes, classés par métier. Pour chacun, l'IA prépare et l'utilisateur relit, corrige et décide.</p>
<h2>Marketing et communication</h2>
<ul>
<li><strong>Chercher des angles de campagne.</strong> Demander dix pistes à partir d'un brief, puis en retenir deux à travailler.</li>
<li><strong>Adapter un message à plusieurs canaux.</strong> Un même texte décliné pour un courriel, une publication LinkedIn et une page web.</li>
<li><strong>Préparer un calendrier éditorial.</strong> Une trame de sujets sur un trimestre, à ajuster selon vos priorités.</li>
</ul>
<p><strong>À vérifier :</strong> le ton de la marque, les chiffres et les promesses faites au client.</p>
<h2>Commercial et relation client</h2>
<ul>
<li><strong>Préparer un rendez-vous.</strong> Résumer les échanges précédents et lister les questions à poser.</li>
<li><strong>Travailler un argumentaire.</strong> Reformuler une offre selon l'interlocuteur et anticiper les objections.</li>
<li><strong>Personnaliser une relance.</strong> Partir de ses notes de rendez-vous pour écrire un message qui ne ressemble pas à un modèle.</li>
</ul>
<p><strong>À vérifier :</strong> les prix, les délais, les engagements, et ne pas transmettre de données clients à un outil non autorisé.</p>
<h2>Administration et gestion</h2>
<ul>
<li><strong>Rédiger un compte rendu.</strong> Transformer des notes en décisions et en actions avec responsable et échéance.</li>
<li><strong>Synthétiser un document long.</strong> Obtenir les points essentiels d'un rapport ou d'une procédure.</li>
<li><strong>Structurer des informations dispersées.</strong> Passer d'une liste en vrac à un tableau ou un plan d'action.</li>
</ul>
<p><strong>À vérifier :</strong> les dates, les montants et les noms, que l'IA peut modifier sans le signaler.</p>
<h2>Management et organisation</h2>
<ul>
<li><strong>Explorer des scénarios.</strong> Comparer plusieurs façons d'organiser un projet, avec leurs avantages et leurs risques.</li>
<li><strong>Préparer un entretien ou une réunion.</strong> Construire un ordre du jour et formuler des questions ouvertes.</li>
<li><strong>Clarifier une décision.</strong> Demander à l'IA de jouer l'avocat du diable sur un choix envisagé.</li>
</ul>
<p><strong>À vérifier :</strong> tout ce qui touche à une personne identifiable reste hors de l'outil, et la décision reste humaine.</p>
<h2>Ce qui fait la différence</h2>
<p>Dans tous ces cas, le résultat dépend de la consigne : contexte, objectif, informations, format. La méthode est détaillée dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>. Et lorsqu'une tâche revient chaque semaine à l'identique, elle peut souvent être automatisée : voir <a href="/ressources/automatiser-taches-ia/">Automatiser ses tâches avec l'IA</a>.</p>`,
  },
  {
    slug: 'formation-ia-a-distance',
    titre: 'Formation IA à distance : comment ça se passe ?',
    description:
      "Déroulement, avantages, limites et conditions de réussite d'une formation à l'intelligence artificielle en distanciel pour les équipes d'une entreprise.",
    theme: 'Formation à distance',
    lecture: 4,
    date: '2026-11-15',
    module: { href: '/devis/', nom: 'notre devis interactif' },
    corps: `
<p>Se former à l'intelligence artificielle à distance fonctionne bien, pour une raison simple : les outils d'IA s'utilisent sur un ordinateur. Chaque participant pratique sur son propre poste, dans les conditions réelles de son travail.</p>
<h2>Comment se déroule une session</h2>
<p>Une formation à distance se tient en classe virtuelle : le formateur et les participants sont connectés en visioconférence, en direct. Une séance alterne en général :</p>
<ul>
<li>un apport court du formateur, avec une démonstration à l'écran ;</li>
<li>un exercice que chacun réalise sur son poste ;</li>
<li>un retour en groupe sur les résultats obtenus, les erreurs et les bonnes formulations.</li>
</ul>
<h2>Les avantages du distanciel</h2>
<ul>
<li><strong>Réunir des équipes éloignées.</strong> Plusieurs sites ou des collaborateurs en télétravail suivent la même session, sans déplacement.</li>
<li><strong>Découper la formation.</strong> Des séances courtes, espacées, laissent le temps d'essayer entre deux rendez-vous.</li>
<li><strong>Pratiquer en conditions réelles.</strong> Les participants travaillent avec leurs outils et leurs documents.</li>
<li><strong>Former partout en France</strong> avec le même formateur et le même programme.</li>
</ul>
<h2>Les limites, et comment les compenser</h2>
<ul>
<li><strong>L'attention.</strong> Elle baisse plus vite derrière un écran : mieux vaut plusieurs séances courtes qu'une journée entière.</li>
<li><strong>La taille du groupe.</strong> Un petit groupe permet à chacun de montrer son écran et de poser ses questions.</li>
<li><strong>La technique.</strong> Une connexion stable, un casque et l'accès aux outils sont à vérifier avant le jour J.</li>
</ul>
<h2>Les conditions de réussite</h2>
<ol>
<li>Un échange préalable pour cadrer les besoins et le niveau des participants.</li>
<li>Des cas pratiques tirés de l'activité de l'entreprise.</li>
<li>Du temps bloqué dans les agendas, sans réunion en parallèle.</li>
<li>Un support remis après la session pour continuer seul.</li>
</ol>
<h2>Distanciel, présentiel ou e-learning ?</h2>
<p>Le distanciel en direct convient à la plupart des formations IA. Le présentiel garde son intérêt pour un séminaire ou une équipe peu à l'aise avec la visioconférence. Le e-learning, suivi à son rythme, complète bien une session en direct pour ancrer les acquis. Ces formats peuvent se combiner.</p>
<p>Pour comparer les offres, voir <a href="/ressources/choisir-formation-ia-entreprise/">Comment choisir une formation IA pour son entreprise</a>.</p>`,
  },
  {
    slug: 'automatiser-taches-ia',
    titre: "Automatiser ses tâches avec l'IA : par où commencer ?",
    description:
      "Quelles tâches automatiser, avec quels outils (Make, n8n, Zapier) et quelles précautions : le guide pour lancer une première automatisation en entreprise.",
    theme: 'Automatisation',
    lecture: 5,
    date: '2026-11-15',
    module: { href: '/devis/', nom: 'notre devis interactif, pour un programme sur mesure' },
    corps: `
<p>Automatiser, c'est confier à un outil une suite d'actions que l'on répète à l'identique : recevoir une demande, la classer, prévenir la bonne personne, mettre à jour un tableau. L'IA générative élargit ce qui est automatisable, parce qu'elle sait lire un texte libre, le résumer ou le classer.</p>
<h2>Automatisation et IA : quelle différence ?</h2>
<p>Une automatisation classique suit des règles fixes : « si un formulaire est envoyé, alors créer une ligne dans le tableau ». L'IA intervient comme une étape de cette chaîne, là où il faut comprendre du langage : extraire les informations d'un courriel, proposer une réponse, attribuer une catégorie. Les deux se complètent.</p>
<h2>Quelles tâches automatiser en premier ?</h2>
<p>Une bonne candidate est une tâche fréquente, répétitive, faite de plusieurs copier-coller entre outils, et dont le résultat se vérifie facilement. Par exemple :</p>
<ul>
<li>trier les demandes entrantes et les transmettre au bon service ;</li>
<li>préparer un brouillon de réponse aux questions récurrentes ;</li>
<li>reporter les informations d'un formulaire dans un tableau de suivi ;</li>
<li>produire le compte rendu d'une réunion à partir de notes ;</li>
<li>envoyer un rappel quand une échéance approche.</li>
</ul>
<h2>Les outils</h2>
<p>Des plateformes comme Make, n8n ou Zapier permettent de relier des applications entre elles sans programmer : on assemble des étapes dans une interface visuelle. La plupart proposent des modules pour appeler un modèle d'IA au milieu d'un scénario. Pour un besoin plus spécifique, le <a href="/ressources/vibe-coding-definition/">vibe coding</a> permet de créer un petit outil sur mesure.</p>
<h2>La méthode en 5 étapes</h2>
<ol>
<li><strong>Décrire la tâche telle qu'elle est faite aujourd'hui</strong>, étape par étape.</li>
<li><strong>Repérer ce qui est mécanique</strong> et ce qui demande un jugement humain.</li>
<li><strong>Commencer petit :</strong> une seule tâche, un seul service.</li>
<li><strong>Tester sur des cas réels</strong>, y compris les cas inhabituels.</li>
<li><strong>Garder un contrôle humain</strong> avant tout envoi vers l'extérieur.</li>
</ol>
<h2>Les précautions</h2>
<ul>
<li><strong>Données.</strong> Savoir quelles informations traversent l'automatisation et où elles sont envoyées. Les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes RGPD</a> s'appliquent ici aussi.</li>
<li><strong>Erreurs.</strong> Une IA peut mal classer ou mal résumer : prévoir une relecture sur ce qui engage l'entreprise.</li>
<li><strong>Maintenance.</strong> Désigner une personne responsable du scénario et documenter son fonctionnement.</li>
</ul>
<p>Capsule IA construit des programmes sur mesure sur l'automatisation, à partir des tâches de vos équipes.</p>`,
  },
  {
    slug: 'verifier-reponse-ia',
    titre: "Comment vérifier une réponse d'IA avant de l'utiliser ?",
    description:
      "Chiffres, noms, sources, raisonnement, oublis : cinq contrôles simples pour repérer les erreurs d'un assistant IA avant d'envoyer un document ou de décider.",
    theme: 'Acculturation IA',
    lecture: 4,
    date: '2026-11-15',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Pour vérifier une réponse d'IA, contrôlez d'abord ce qui peut se vérifier : les chiffres, les dates, les noms et les sources, en les comparant à un document de référence. Relisez ensuite le raisonnement, puis adaptez le niveau de contrôle à l'enjeu : un brouillon interne ne demande pas la même attention qu'un courrier client ou qu'une décision.</p>
<h2>Pourquoi une réponse bien écrite peut être fausse</h2>
<p>Un assistant IA génératif produit un texte plausible à partir de ce qu'il a appris et de ce que vous lui avez fourni. Il ne garantit pas l'exactitude de chaque affirmation. Une erreur est donc rédigée avec la même assurance qu'une information juste : la qualité du style ne dit rien de la fiabilité du contenu.</p>
<h2>Les cinq contrôles</h2>
<ol>
<li><strong>Les chiffres et les dates.</strong> Montants, pourcentages, échéances : comparez-les à la source d'origine. Dans un résumé ou un tableau, vérifiez qu'aucune valeur n'a été arrondie, inversée ou ajoutée.</li>
<li><strong>Les noms propres.</strong> Personnes, sociétés, produits, références de dossier : une lettre ou un chiffre modifié suffit à créer une confusion.</li>
<li><strong>Les sources et les citations.</strong> Si la réponse cite un texte, une étude ou un site, retrouvez-le vous-même. Une référence peut ne pas exister, ou ne pas dire ce que la réponse lui fait dire.</li>
<li><strong>Le raisonnement.</strong> La conclusion découle-t-elle des éléments fournis ? Un calcul se refait, une comparaison se relit ligne par ligne.</li>
<li><strong>Ce qui manque.</strong> Une synthèse peut omettre une réserve, une exception ou une condition. Relisez le document d'origine sur les points qui comptent pour vous.</li>
</ol>
<h2>Demander à l'IA de faciliter le contrôle</h2>
<p>La façon de formuler la demande rend la vérification plus rapide :</p>
<ul>
<li><strong>Fournir la matière.</strong> Une réponse appuyée sur un document que vous avez transmis se contrôle plus facilement qu'une réponse donnée de mémoire.</li>
<li><strong>Demander l'origine de chaque information.</strong> « Pour chaque point, indique le passage du document sur lequel tu t'appuies. »</li>
<li><strong>Demander ce qui est incertain.</strong> « Signale ce qui ne figure pas dans le texte fourni et ce dont tu n'es pas sûr. »</li>
</ul>
<p>Ces consignes aident, sans remplacer votre relecture : l'IA peut aussi se tromper lorsqu'elle se relit. La méthode pour construire une consigne est détaillée dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>.</p>
<h2>Adapter le contrôle à l'enjeu</h2>
<ul>
<li><strong>Usage interne, enjeu faible.</strong> Recherche d'idées, brouillon, reformulation : une relecture attentive suffit.</li>
<li><strong>Document qui sort de l'entreprise.</strong> Devis, courrier, publication : les chiffres, les noms et les engagements se vérifient un par un.</li>
<li><strong>Sujet juridique, financier, médical ou lié aux ressources humaines.</strong> La réponse est un point de départ, à faire valider par une personne compétente.</li>
</ul>
<h2>Les signaux qui doivent alerter</h2>
<ul>
<li>un chiffre très précis donné sans source ;</li>
<li>une citation ou une référence que vous ne retrouvez pas ;</li>
<li>une réponse qui change sur le fond quand vous reposez la même question ;</li>
<li>une affirmation sur votre entreprise ou sur un fait récent que l'outil n'a aucune raison de connaître.</li>
</ul>
<h2>En faire un réflexe d'équipe</h2>
<p>La vérification tient mieux quand elle est partagée : une règle simple (« ce qui sort de l'entreprise est relu par la personne qui signe »), une liste de contrôles connue de tous, et des exemples d'erreurs repérées discutés en équipe. La personne qui utilise une réponse en reste responsable. Ce réflexe se travaille dans la formation <a href="/acculturation/">Acculturation IA</a> et complète les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes RGPD</a> sur ce que l'on transmet à l'outil.</p>`,
  },
  {
    slug: 'faire-adopter-ia-equipe',
    titre: "Faire adopter l'IA par son équipe : 6 leviers concrets",
    description:
      "Usages choisis, règles claires, formation sur des cas réels, relais internes : six leviers pour que votre équipe utilise vraiment l'IA au travail.",
    theme: 'Conduite du changement',
    lecture: 5,
    date: '2026-11-16',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Pour faire adopter l'IA par une équipe, partez de ses tâches réelles plutôt que de l'outil : choisissez deux ou trois usages utiles, fixez des règles simples sur ce qui est permis, formez sur des cas concrets et laissez du temps pour pratiquer. L'adoption se joue moins sur la technologie que sur la confiance et sur l'habitude.</p>
<h2>Pourquoi ouvrir des accès ne suffit pas</h2>
<p>Donner un compte à chacun ne crée pas un usage. Sans repères, certains essaient une fois et abandonnent, d'autres s'en servent sans le dire, d'autres encore s'en tiennent à l'écart. Les freins sont le plus souvent les mêmes :</p>
<ul>
<li>ne pas savoir par où commencer ni pour quelle tâche ;</li>
<li>craindre de mal faire, ou de transmettre une information qu'il ne fallait pas ;</li>
<li>s'inquiéter de ce que l'outil change pour son poste ;</li>
<li>rester sur une première réponse décevante.</li>
</ul>
<h2>Les six leviers</h2>
<ol>
<li><strong>Partir des tâches.</strong> Demandez à l'équipe ce qui lui prend du temps chaque semaine : comptes rendus, relances, synthèses, mises en forme. Retenez deux ou trois usages précis pour commencer. Notre liste d'<a href="/ressources/usages-ia-par-metier/">usages concrets par métier</a> peut servir de point de départ.</li>
<li><strong>Dire ce qui est permis.</strong> Quel outil utiliser, quelles informations ne pas y mettre, qui relit ce qui sort de l'entreprise. Une page suffit. Des règles claires rassurent ceux qui hésitent et encadrent ceux qui pratiquent déjà.</li>
<li><strong>Former sur des cas réels.</strong> Une démonstration impressionne, un exercice sur ses propres documents installe un réflexe. Chacun doit repartir avec au moins une tâche qu'il sait refaire seul.</li>
<li><strong>S'appuyer sur des relais.</strong> Dans chaque équipe, une ou deux personnes sont plus à l'aise que les autres. Donnez-leur un rôle reconnu : répondre aux questions, partager une consigne qui fonctionne, faire remonter les difficultés.</li>
<li><strong>Laisser du temps.</strong> Un nouvel usage demande quelques essais avant de devenir plus rapide que l'ancienne façon de faire. Si l'agenda ne prévoit aucun moment pour essayer, l'habitude d'avant reprend le dessus.</li>
<li><strong>Montrer l'exemple.</strong> Quand le responsable explique comment il a préparé une réunion avec l'assistant, et ce qu'il a dû corriger, il rend l'usage légitime et rappelle que la relecture fait partie du travail.</li>
</ol>
<h2>Répondre aux inquiétudes</h2>
<p>Les réticences méritent une réponse, pas un argumentaire. Trois points reviennent souvent :</p>
<ul>
<li><strong>« Est-ce que l'outil va me remplacer ? »</strong> Dites ce que vous attendez concrètement : quelles tâches sont concernées, lesquelles ne le sont pas, et que la décision reste à la personne.</li>
<li><strong>« Et si je me trompe ? »</strong> Une réponse d'IA se contrôle. Donner une méthode pour <a href="/ressources/verifier-reponse-ia/">vérifier une réponse avant de l'utiliser</a> lève une bonne part de la crainte.</li>
<li><strong>« Je n'y arrive pas. »</strong> Le premier essai est rarement le bon. Regarder ensemble une consigne qui n'a pas marché apprend davantage qu'un exemple parfait.</li>
</ul>
<h2>Les erreurs à éviter</h2>
<ul>
<li><strong>Imposer l'outil sans expliquer pourquoi.</strong> L'équipe l'utilise pour la forme, puis l'oublie.</li>
<li><strong>Tout interdire par prudence.</strong> Les usages continuent, mais sans cadre et hors de votre vue.</li>
<li><strong>Vouloir tout couvrir d'un coup.</strong> Mieux vaut trois usages maîtrisés que vingt survolés.</li>
<li><strong>Former une fois, puis ne plus en parler.</strong> Sans suivi, les acquis s'estompent.</li>
</ul>
<h2>Comment savoir si l'adoption prend</h2>
<p>Inutile de mesurer des connexions. Posez plutôt trois questions à l'équipe, quelques semaines après le démarrage : pour quelles tâches utilisez-vous l'assistant ? Qu'est-ce qui ne fonctionne pas ? De quoi auriez-vous besoin pour aller plus loin ? Les réponses indiquent les usages à généraliser, ceux à abandonner et les règles à préciser.</p>
<p>Un socle commun aide à démarrer sur de bonnes bases : c'est l'objet de la formation <a href="/acculturation/">Acculturation IA</a>, construite à partir des situations de travail de vos équipes.</p>`,
  },
  {
    slug: 'ia-service-client-usages',
    titre: "IA et service client : comment s'en servir au quotidien ?",
    description:
      "Comprendre une demande, préparer une réponse, alimenter une base de réponses : les usages utiles de l'IA au service client et les règles à garder.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-11-17',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Au service client, l'IA sert surtout à préparer : comprendre une demande longue, proposer un brouillon de réponse, reformuler un message délicat ou tenir à jour les réponses aux questions fréquentes. La réponse qui part chez le client reste relue et validée par un conseiller, qui garde la relation et la décision.</p>
<h2>Ce que l'IA fait bien, ce qu'elle ne doit pas faire seule</h2>
<p>Un assistant IA est à l'aise avec le langage : résumer, classer, reformuler, adapter un ton. Il ne connaît pas en revanche le dossier du client, les conditions de son contrat ni les engagements que l'entreprise peut prendre, sauf si on les lui fournit. Tout ce qui engage l'entreprise (un remboursement, un délai, un geste commercial, une explication sur une facture) relève donc du conseiller.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Comprendre une demande confuse.</strong> Demander à l'assistant d'extraire d'un long message le problème principal, ce que le client attend et les informations qui manquent pour lui répondre.</li>
<li><strong>Préparer un brouillon de réponse.</strong> À partir de la demande et des éléments que vous fournissez, obtenir une première version à corriger plutôt qu'une page blanche.</li>
<li><strong>Ajuster le ton.</strong> Rendre une réponse plus claire, plus courte ou plus chaleureuse, notamment face à un client mécontent, sans changer le fond.</li>
<li><strong>Expliquer simplement une procédure.</strong> Transformer une note interne technique en étapes compréhensibles pour un client.</li>
<li><strong>Construire la base des réponses fréquentes.</strong> Repérer les questions qui reviennent dans un lot de demandes anonymisées et proposer une trame de réponse pour chacune, à valider par l'équipe.</li>
<li><strong>Synthétiser les retours.</strong> Faire ressortir les motifs de contact les plus récurrents pour signaler aux autres services ce qui pose problème.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je travaille au service client d'une entreprise de vente de matériel de bureau. Voici le message d'un client, dont j'ai retiré le nom et les coordonnées, et nos conditions de retour. Rédige une réponse de dix lignes au plus, polie et directe, qui explique la marche à suivre pour le retour. N'ajoute aucun engagement qui ne figure pas dans les conditions fournies. »</p>
<p>La consigne donne le contexte, l'objectif, la matière et le format, et fixe une limite claire : l'assistant ne doit rien promettre au-delà de ce qui lui a été transmis.</p>
<h2>Les règles à garder</h2>
<ul>
<li><strong>Protéger les données des clients.</strong> Nom, coordonnées, numéro de commande, historique : ces informations ne vont que dans un outil autorisé par l'entreprise, et seulement si la tâche l'exige. Les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes RGPD</a> s'appliquent pleinement ici.</li>
<li><strong>Relire avant d'envoyer.</strong> Vérifier les délais, les montants, les références et toute promesse. Une réponse bien tournée peut contenir une erreur : voir <a href="/ressources/verifier-reponse-ia/">comment vérifier une réponse d'IA</a>.</li>
<li><strong>Ne pas inventer de règle.</strong> Si l'information n'est pas dans les documents fournis, la réponse ne doit pas la supposer. Mieux vaut demander à un collègue.</li>
<li><strong>Garder sa propre voix.</strong> Un client remarque vite un message impersonnel. Le brouillon se retravaille pour ressembler à l'entreprise et à la personne qui signe.</li>
</ul>
<h2>Par où commencer dans une équipe</h2>
<ol>
<li><strong>Choisir un type de demande</strong> fréquent et sans enjeu sensible, par exemple les questions sur un suivi de livraison.</li>
<li><strong>Rassembler les documents de référence</strong> que l'assistant pourra utiliser : conditions générales, procédures, réponses déjà validées.</li>
<li><strong>Tester sur des cas réels anonymisés</strong> et comparer avec les réponses habituelles de l'équipe.</li>
<li><strong>Partager les consignes qui fonctionnent</strong> pour que chaque conseiller puisse les réutiliser.</li>
</ol>
<p>Ces usages se travaillent sur les situations propres à votre service dans la formation <a href="/metiers/">IA &amp; Métiers</a>, qui part des demandes et des outils de vos équipes.</p>`,
  },
  {
    slug: 'bibliotheque-prompts-equipe',
    titre: "Créer une bibliothèque de prompts d'équipe : mode d'emploi",
    description:
      "Quelles consignes garder, comment les rédiger, les ranger et les tenir à jour : la méthode pour partager des prompts qui fonctionnent dans une équipe.",
    theme: 'Acculturation IA',
    lecture: 5,
    date: '2026-11-18',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Une bibliothèque de prompts d'équipe rassemble les consignes qui ont déjà donné de bons résultats sur des tâches récurrentes, pour que chacun puisse les réutiliser au lieu de repartir de zéro. Pour qu'elle serve, elle doit rester courte, rédigée sous forme de modèles à compléter, rangée par tâche et relue régulièrement par une personne désignée.</p>
<h2>Pourquoi partager ses consignes</h2>
<p>Dans une équipe qui utilise un assistant IA, chacun finit par trouver des formulations qui marchent. Tant qu'elles restent dans l'historique de quelques personnes, les autres refont les mêmes essais. Une bibliothèque commune permet de :</p>
<ul>
<li><strong>gagner du temps</strong> sur les tâches qui reviennent chaque semaine ;</li>
<li><strong>harmoniser les résultats</strong>, par exemple le format d'un compte rendu ou le ton d'une relance ;</li>
<li><strong>aider ceux qui débutent</strong>, qui disposent d'un point de départ éprouvé ;</li>
<li><strong>rappeler les règles</strong> au bon endroit, comme les informations à ne pas transmettre.</li>
</ul>
<h2>Quelles consignes y mettre</h2>
<p>Toutes ne méritent pas d'y figurer. Retenez celles qui répondent à trois conditions : la tâche est fréquente, la consigne a été testée par au moins deux personnes, et le résultat obtenu a été jugé utilisable après relecture. Quelques exemples courants :</p>
<ul>
<li>transformer des notes de réunion en décisions et en actions ;</li>
<li>résumer un document long pour une personne qui doit décider ;</li>
<li>reformuler un message délicat sans changer le fond ;</li>
<li>préparer une trame de réponse à une question fréquente.</li>
</ul>
<h2>Rédiger un modèle réutilisable</h2>
<p>Une consigne copiée telle quelle d'une conversation contient souvent des détails propres à un cas. Pour la rendre réutilisable, gardez la structure et remplacez les éléments variables par des zones à compléter, signalées entre crochets. Reprenez les quatre éléments d'une bonne consigne, détaillés dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a> : contexte, objectif, informations, format.</p>
<p><strong>Exemple :</strong> « Je suis [fonction] et je prépare [type de document] pour [destinataire]. Voici mes notes : [coller les notes, sans données personnelles]. Rédige [longueur] avec [structure attendue]. Ton [neutre, cordial, direct]. Signale les points qui manquent dans mes notes. »</p>
<h2>Une fiche par consigne</h2>
<p>Chaque modèle gagne à être accompagné de quelques informations, pour que la personne qui le reprend sache quand et comment l'utiliser :</p>
<ol>
<li><strong>La tâche</strong> à laquelle il sert, en une phrase.</li>
<li><strong>Le modèle</strong> lui-même, avec ses zones à compléter.</li>
<li><strong>Ce qu'il ne faut pas y mettre</strong> : données personnelles, informations confidentielles.</li>
<li><strong>Le point à vérifier</strong> dans la réponse : chiffres, dates, engagements.</li>
<li><strong>La personne à contacter</strong> et la date de la dernière mise à jour.</li>
</ol>
<h2>Où la ranger et comment la faire vivre</h2>
<p>Un document partagé ou une page de l'intranet suffisent pour commencer. Classez les fiches par tâche plutôt que par outil : on cherche « préparer une relance », pas « consigne n° 12 ». Certains assistants permettent aussi d'enregistrer des instructions réutilisables, comme les GPT personnalisés présentés dans le <a href="/bootcamp-chatgpt/">Bootcamp ChatGPT</a> ; la fiche écrite reste utile pour expliquer l'usage et les règles.</p>
<p>Une bibliothèque se périme si personne ne s'en occupe. Quelques règles simples la gardent utile :</p>
<ul>
<li><strong>Un responsable</strong> qui valide les nouvelles fiches et retire celles qui ne servent plus.</li>
<li><strong>Un moment régulier</strong>, par exemple en réunion d'équipe, pour partager une consigne qui a bien fonctionné ou une qui a déçu.</li>
<li><strong>Peu de fiches</strong> : une dizaine de modèles utilisés vaut mieux qu'un catalogue que personne n'ouvre.</li>
</ul>
<h2>Les limites à garder en tête</h2>
<p>Un bon modèle ne dispense pas de relire la réponse : la même consigne peut produire un résultat différent d'une fois à l'autre, ou d'un outil à l'autre. La bibliothèque est un point de départ, pas une garantie. Elle fonctionne d'autant mieux qu'elle s'inscrit dans une démarche d'équipe, comme le montrent les <a href="/ressources/faire-adopter-ia-equipe/">leviers pour faire adopter l'IA</a>. La formation Acculturation IA permet de construire ces premières consignes sur les tâches réelles de vos équipes.</p>`,
  },
  {
    slug: 'charte-usage-ia-entreprise',
    titre: "Charte d'usage de l'IA : que doit-elle contenir ?",
    description:
      "Outils autorisés, données interdites, relecture, transparence, contact en cas de doute : les rubriques d'une charte d'usage de l'IA claire et appliquée.",
    theme: 'RGPD & réglementation',
    lecture: 5,
    date: '2026-11-19',
    module: { href: '/rgpd-reglementation/', nom: 'la formation RGPD & réglementation' },
    corps: `
<p>Une charte d'usage de l'IA dit aux salariés quels outils ils peuvent utiliser, quelles informations ils ne doivent jamais y transmettre, ce qui doit être relu avant de sortir de l'entreprise et à qui s'adresser en cas de doute. Pour être appliquée, elle doit tenir en peu de pages, partir des usages réels de l'équipe et être expliquée, pas seulement diffusée.</p>
<h2>Pourquoi en rédiger une</h2>
<p>Dans beaucoup d'entreprises, les assistants IA sont déjà utilisés, avec ou sans cadre. Sans règle écrite, chacun décide seul de ce qu'il peut faire : certains n'osent rien essayer, d'autres transmettent des documents qu'il aurait fallu garder. Une charte donne un repère commun. Elle aide aussi à montrer les mesures prises pour que les équipes utilisent l'IA en connaissance de cause, ce que l'AI Act demande aux entreprises qui s'en servent : voir <a href="/ressources/ai-act-obligation-formation-ia/">l'obligation de former ses équipes à l'IA</a>.</p>
<h2>Les rubriques essentielles</h2>
<ol>
<li><strong>Le champ d'application.</strong> À qui s'adresse la charte (salariés, stagiaires, prestataires qui travaillent pour vous) et quels outils elle couvre : assistants conversationnels, fonctions IA intégrées aux logiciels, extensions de navigateur.</li>
<li><strong>Les outils autorisés.</strong> La liste des outils validés par l'entreprise, avec le compte à utiliser. Précisez ce qu'il en est des comptes personnels ou gratuits, qui n'offrent pas les mêmes garanties.</li>
<li><strong>Les informations à ne pas transmettre.</strong> Données personnelles de clients, de candidats ou de collègues, informations confidentielles, documents couverts par une clause de confidentialité. Donnez des exemples tirés de votre activité plutôt que des catégories abstraites.</li>
<li><strong>La relecture.</strong> Qui vérifie une réponse avant qu'elle serve à décider ou qu'elle parte chez un client, un fournisseur ou un partenaire. La personne qui utilise le résultat en reste responsable.</li>
<li><strong>La transparence.</strong> Dans quels cas signaler qu'un contenu a été préparé avec l'aide de l'IA, en interne comme à l'extérieur.</li>
<li><strong>Les usages qui demandent un accord préalable.</strong> Par exemple tout ce qui touche à l'évaluation ou à la sélection de personnes, ou l'automatisation d'un échange avec des clients.</li>
<li><strong>Le contact en cas de doute.</strong> Le nom ou le service à solliciter : délégué à la protection des données, service juridique, responsable informatique.</li>
</ol>
<h2>Les erreurs qui la rendent inutile</h2>
<ul>
<li><strong>Un texte trop long ou trop juridique.</strong> S'il faut une demi-heure pour le lire, personne ne s'y référera au moment d'utiliser l'outil.</li>
<li><strong>Tout interdire.</strong> Les usages continuent, mais hors de tout cadre et sans que vous le sachiez.</li>
<li><strong>Rester dans les principes.</strong> « Faire preuve de prudence » n'aide personne. « Remplacer le nom du client par “le client” avant de coller un courriel » est une consigne applicable.</li>
<li><strong>La rédiger sans les équipes.</strong> Une charte écrite sans savoir comment l'IA est réellement utilisée passe à côté des vrais risques.</li>
</ul>
<h2>Comment la construire</h2>
<ol>
<li><strong>Recenser les usages actuels</strong> en demandant simplement aux équipes quels outils elles utilisent et pour quelles tâches.</li>
<li><strong>Associer les bonnes personnes</strong> : direction, responsable informatique, délégué à la protection des données s'il y en a un, et quelques utilisateurs réguliers.</li>
<li><strong>Rédiger une version courte</strong>, avec des exemples concrets pour chaque règle.</li>
<li><strong>Vérifier sa portée juridique.</strong> Selon la façon dont vous souhaitez la rendre applicable aux salariés, des formalités peuvent être nécessaires : faites relire le texte par votre service juridique ou votre conseil.</li>
<li><strong>La présenter</strong> lors d'un temps d'échange plutôt que par un simple envoi, et répondre aux questions.</li>
<li><strong>La mettre à jour</strong> quand un nouvel outil est adopté ou qu'un usage pose question.</li>
</ol>
<h2>Une charte ne remplace pas la formation</h2>
<p>Une règle n'est respectée que si elle est comprise. Savoir reconnaître une donnée personnelle dans un tableau ou une information confidentielle dans un compte rendu s'apprend sur des cas concrets. Les <a href="/ressources/ia-rgpd-reflexes-entreprise/">six réflexes avant d'utiliser un assistant IA</a> peuvent servir de base à cette présentation, et la formation <a href="/rgpd-reglementation/">RGPD &amp; réglementation</a> permet de travailler ces réflexes sur les situations de vos équipes.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'deleguer-tache-agent-ia',
    titre: 'Déléguer une tâche à un agent IA : comment la briefer ?',
    description:
      "Résultat attendu, matière, périmètre, critères de réussite, points de contrôle : la méthode pour confier une tâche longue à un agent IA et garder la main.",
    theme: 'Assistants IA',
    lecture: 5,
    date: '2026-11-20',
    module: { href: '/bootcamp-claude/', nom: 'le Bootcamp Claude' },
    corps: `
<p>Pour déléguer une tâche à un agent IA, rédigez un brief comme vous le feriez pour un nouveau collègue : le résultat attendu, la matière à utiliser, ce qu'il a le droit de faire, les critères qui diront si le travail est réussi et les moments où il doit s'arrêter pour vous demander. Plus la tâche est longue, plus ce cadrage compte, car l'agent enchaîne les étapes sans que vous relisiez chacune d'elles.</p>
<h2>Ce qui change par rapport à une simple question</h2>
<p>Dans une conversation classique, vous posez une question, vous lisez la réponse, vous corrigez. En mode agent, l'assistant mène plusieurs étapes à la suite : il lit des fichiers, cherche des informations, produit un document, parfois agit dans un autre outil. Vous ne voyez le résultat qu'à la fin, ou à quelques étapes. Une consigne floue ne donne donc pas seulement une réponse moyenne : elle peut faire partir tout le travail dans une mauvaise direction.</p>
<h2>Les cinq éléments d'un brief de tâche</h2>
<ol>
<li><strong>Le résultat attendu.</strong> Décrivez le livrable, pas l'activité. « Un tableau comparatif de trois prestataires, une ligne par critère, avec une recommandation en cinq lignes » est plus utile que « regarde ces devis ».</li>
<li><strong>La matière.</strong> Indiquez les documents à utiliser et ceux qui font référence en cas de contradiction. Précisez si l'agent doit s'en tenir à ce que vous fournissez ou s'il peut chercher ailleurs.</li>
<li><strong>Le périmètre.</strong> Dites ce qu'il peut faire et ce qu'il ne doit pas faire : créer un nouveau fichier plutôt que modifier l'original, préparer un message sans l'envoyer, ne rien supprimer.</li>
<li><strong>Les critères de réussite.</strong> Donnez deux ou trois conditions vérifiables : tous les montants sont repris des devis, chaque affirmation renvoie à un passage du document, le texte tient sur une page.</li>
<li><strong>Les points de contrôle.</strong> Demandez un plan avant le démarrage, et un arrêt dès qu'une information manque ou qu'un choix engage l'entreprise.</li>
</ol>
<p>Ces éléments prolongent la méthode décrite dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a> : le contexte, l'objectif, les informations et le format restent la base, auxquels s'ajoutent les limites et les contrôles.</p>
<h2>Un exemple de brief</h2>
<p>« Voici trois devis de prestataires de nettoyage et notre cahier des charges. Prépare un tableau comparatif : prix, fréquence des passages, prestations incluses, durée d'engagement, conditions de résiliation. Utilise uniquement les informations des devis ; si une donnée manque, écris “non précisé” au lieu de la supposer. Ajoute ensuite une recommandation de cinq lignes au plus. Avant de commencer, présente-moi ton plan. Ne contacte personne et ne modifie aucun des fichiers fournis. »</p>
<h2>Quelles tâches déléguer, lesquelles garder</h2>
<ul>
<li><strong>Bonnes candidates.</strong> Les tâches longues mais bien définies, dont le résultat se contrôle : comparer des documents, mettre en forme un dossier, préparer une synthèse, construire une première version d'un tableau ou d'une présentation.</li>
<li><strong>À encadrer de près.</strong> Tout ce qui sort de l'entreprise ou modifie des données existantes : l'agent prépare, une personne valide avant l'envoi ou l'enregistrement.</li>
<li><strong>À garder.</strong> Les décisions, les arbitrages et ce qui concerne une personne identifiable : l'agent peut éclairer un choix, il ne le fait pas à votre place.</li>
</ul>
<h2>Contrôler le résultat</h2>
<p>Déléguer ne dispense pas de relire. Reprenez vos critères de réussite un par un, puis contrôlez ce qui se vérifie : chiffres, dates, noms, sources. Les contrôles détaillés dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a> s'appliquent pleinement. Demandez aussi à l'agent un court compte rendu : ce qu'il a fait, ce qu'il n'a pas pu faire, ce dont il n'est pas sûr. Ce compte rendu oriente la relecture, sans la remplacer.</p>
<h2>Les précautions quand l'agent peut agir</h2>
<ul>
<li><strong>Des droits limités.</strong> N'ouvrez à l'agent que les dossiers et les outils nécessaires à la tâche.</li>
<li><strong>Une validation humaine</strong> avant toute action difficile à annuler : envoi d'un message, suppression, publication, paiement.</li>
<li><strong>Des données protégées.</strong> Les informations personnelles ou confidentielles ne vont que dans un outil autorisé par l'entreprise, et seulement si la tâche l'exige.</li>
<li><strong>Un premier essai sans enjeu.</strong> Testez sur une copie ou sur un cas simple avant de confier un vrai dossier.</li>
</ul>
<p>Savoir rédiger un brief de tâche, fixer des critères de réussite et décider quand déléguer ou non fait partie de ce que l'on pratique dans le <a href="/bootcamp-claude/">Bootcamp Claude</a>, sur des tâches tirées de votre activité.</p>`,
  },
  {
    slug: 'ia-comptabilite-pme-usages',
    titre: 'IA en comptabilité : quels usages pour une PME ?',
    description:
      "Relances de factures, commentaires de chiffres, résumés de contrats, procédures : les usages utiles de l'IA en comptabilité de PME et les règles à garder.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-11-21',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Dans une PME, l'IA générative aide la comptabilité sur tout ce qui entoure les chiffres : rédiger une relance de facture, commenter un écart, résumer un contrat, mettre une procédure par écrit. Elle ne remplace ni le logiciel comptable ni l'expert-comptable : les écritures, les calculs et les choix de traitement restent vérifiés et validés par une personne compétente.</p>
<h2>Ce que l'IA fait bien, ce qu'il ne faut pas lui confier seule</h2>
<p>Un assistant IA est à l'aise avec le texte : reformuler, résumer, classer, expliquer. Il ne connaît en revanche ni vos comptes, ni vos contrats, ni les règles propres à votre situation, sauf si vous les lui fournissez. Il peut se tromper dans un calcul, et présenter une règle comptable ou fiscale de façon inexacte ou dépassée avec la même assurance qu'une information juste. Une réponse sur un traitement comptable, sur la TVA ou sur une échéance déclarative est donc un point de départ à faire confirmer, jamais une décision.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Rédiger les relances de factures.</strong> Préparer plusieurs modèles, du simple rappel à la relance ferme, à partir de vos conditions de règlement, puis les adapter à chaque situation.</li>
<li><strong>Commenter un chiffre.</strong> Transformer vos notes en quelques lignes claires pour le dirigeant : ce qui a évolué par rapport à la période précédente, pourquoi, et ce qu'il faut surveiller.</li>
<li><strong>Résumer un document long.</strong> Faire ressortir d'un contrat ou des conditions d'un fournisseur ce qui intéresse la comptabilité : échéances, conditions de paiement, pénalités, durée d'engagement.</li>
<li><strong>Mettre une procédure par écrit.</strong> Décrire en vrac la façon dont se traitent les notes de frais ou la clôture du mois, et obtenir un mode opératoire structuré, à corriger avec l'équipe.</li>
<li><strong>Demander des pièces manquantes.</strong> Rédiger un message précis et courtois aux collègues, avec la liste des justificatifs attendus et la date limite.</li>
<li><strong>Se faire aider sur un tableur.</strong> Demander une formule, l'explication d'une formule existante ou la structure d'un tableau de suivi, puis tester le résultat sur quelques lignes dont vous connaissez la réponse.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je suis responsable comptable dans une PME de négoce. Un client professionnel n'a pas réglé une facture arrivée à échéance, malgré un premier rappel. Rédige une deuxième relance de huit lignes au plus, ferme et courtoise, qui rappelle l'échéance et demande une date de règlement. Laisse entre crochets le nom du client, le numéro de facture et le montant : je les compléterai moi-même. N'évoque ni pénalité ni procédure. »</p>
<p>La consigne donne le contexte, l'objectif et le format. Elle fixe aussi deux limites : aucune donnée du client n'est transmise à l'outil, et l'assistant ne doit rien ajouter qui engage l'entreprise.</p>
<h2>Les règles à garder</h2>
<ul>
<li><strong>Refaire les calculs.</strong> Un total, un pourcentage ou une conversion se recalcule dans le tableur ou le logiciel comptable, pas de tête ni sur la foi de la réponse.</li>
<li><strong>Protéger les données.</strong> Relevés bancaires, bulletins de paie, coordonnées de clients et de fournisseurs ne vont que dans un outil autorisé par l'entreprise, et seulement si la tâche l'exige. Voir les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes avant d'utiliser un assistant IA au travail</a>.</li>
<li><strong>Faire valider ce qui engage.</strong> Une question de traitement comptable, de fiscalité ou de paie se pose à l'expert-comptable ou à la personne compétente dans l'entreprise. La réponse de l'IA sert tout au plus à préparer la question.</li>
<li><strong>Relire avant d'envoyer.</strong> Montants, dates, références et noms se contrôlent un par un : la méthode est détaillée dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</li>
</ul>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir une tâche de rédaction récurrente</strong> et sans donnée sensible, par exemple les relances ou les demandes de justificatifs.</li>
<li><strong>Rassembler la matière</strong> : conditions de règlement, messages déjà envoyés dont le ton convient, procédures existantes.</li>
<li><strong>Tester sur des cas anonymisés</strong> et comparer avec ce que l'équipe écrit d'habitude.</li>
<li><strong>Partager les consignes qui fonctionnent</strong> pour que chacun puisse les réutiliser.</li>
</ol>
<p>Ces usages se travaillent sur les documents et les tâches de votre service dans la formation <a href="/metiers/">IA &amp; Métiers</a>, construite à partir de l'activité de vos équipes.</p>
<p class="note">Cet article donne une information générale et ne remplace pas l'avis de votre expert-comptable.</p>`,
  },
  {
    slug: 'base-connaissances-ia-documents',
    titre: 'Base de connaissances IA : quels documents préparer ?',
    description:
      "Procédures, modèles, règles, réponses types : quels documents fournir à un assistant IA, lesquels écarter, et comment les préparer et les tenir à jour.",
    theme: 'Assistants IA',
    lecture: 5,
    date: '2026-11-23',
    module: { href: '/cerveau-ia/', nom: 'la formation Cerveau IA' },
    corps: `
<p>Pour qu'un assistant IA réponde avec les informations de votre entreprise, il faut lui fournir des documents de référence : ce que vous faites, vos procédures, vos modèles et vos règles. Une base de connaissances utile est courte, à jour, rangée par sujet et débarrassée des données qui n'ont pas à y figurer. Quelques documents fiables servent mieux qu'un grand nombre de fichiers qui se contredisent.</p>
<h2>Pourquoi l'assistant a besoin de vos documents</h2>
<p>Un assistant IA ne connaît ni vos offres, ni vos procédures, ni votre façon d'écrire, sauf si vous les lui transmettez. Sans cette matière, il répond par des généralités ou suppose ce qu'il ignore. La plupart des assistants permettent de joindre des documents à un espace de travail ou à un assistant dédié à une tâche : il peut alors s'y référer sans que vous ayez à tout recopier dans chaque consigne.</p>
<h2>Les documents à préparer en premier</h2>
<ul>
<li><strong>La présentation de l'activité.</strong> Qui vous êtes, ce que vous proposez et à qui, en une page.</li>
<li><strong>Les procédures.</strong> La façon dont se traitent les demandes récurrentes : une demande de devis, un retour, une réclamation.</li>
<li><strong>Les modèles.</strong> Courriels types, trames de compte rendu ou de proposition déjà validés.</li>
<li><strong>Les règles de la maison.</strong> Le ton, le vocabulaire à employer ou à éviter, ce que l'on ne promet jamais à un client.</li>
<li><strong>Les réponses aux questions fréquentes</strong>, relues par l'équipe.</li>
<li><strong>Le lexique.</strong> Termes du métier, sigles internes, noms de produits et de services.</li>
</ul>
<h2>Ce qu'il ne faut pas y mettre</h2>
<ul>
<li><strong>Les données personnelles.</strong> Fichiers clients, candidatures, dossiers de salariés : la base sert à décrire vos façons de faire, pas à stocker des informations sur des personnes. Voir les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes avant d'utiliser un assistant IA au travail</a>.</li>
<li><strong>Les informations confidentielles sans nécessité.</strong> Contrats, conditions négociées, données financières détaillées n'y entrent que si la tâche l'exige et si l'outil est autorisé par l'entreprise.</li>
<li><strong>Les versions périmées et les brouillons.</strong> L'assistant ne sait pas, de lui-même, lequel de deux documents fait foi.</li>
<li><strong>Les doublons.</strong> Deux fichiers qui décrivent la même règle de deux façons produisent des réponses hésitantes.</li>
</ul>
<h2>Rendre les documents exploitables</h2>
<ol>
<li><strong>Un sujet par document</strong>, avec un titre qui dit ce qu'il contient.</li>
<li><strong>Des titres et des sous-titres clairs</strong>, et du texte plutôt qu'une photo ou un scan de page.</li>
<li><strong>Un nom et une date lisibles.</strong> « Procédure retours, mise à jour de mars » renseigne mieux que « doc_final_v3 ».</li>
<li><strong>Les règles implicites mises par écrit.</strong> Ce que toute l'équipe sait sans que ce soit noté nulle part est précisément ce qui manque à l'assistant.</li>
<li><strong>Rien de superflu.</strong> Retirez les passages qui ne servent pas à la tâche.</li>
</ol>
<h2>Tester avant de s'y fier</h2>
<p>Avant d'ouvrir la base à l'équipe, posez à l'assistant quelques questions dont vous connaissez la réponse. Vérifiez qu'il reprend bien vos documents, et demandez-lui d'indiquer le passage sur lequel il s'appuie. Ajoutez une consigne simple : « Si l'information ne figure pas dans les documents fournis, dis-le au lieu de la supposer. »</p>
<p>Des documents fiables aident l'assistant sans dispenser de relire : les contrôles décrits dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a> restent nécessaires, surtout pour ce qui sort de l'entreprise.</p>
<h2>La tenir à jour</h2>
<ul>
<li><strong>Un responsable</strong> qui ajoute, corrige et retire les documents.</li>
<li><strong>Une mise à jour à chaque changement</strong> de procédure ou d'offre : l'ancienne version est supprimée, pas simplement complétée.</li>
<li><strong>Une revue régulière</strong>, pour écarter ce qui ne sert plus.</li>
<li><strong>Des droits de modification limités</strong> à quelques personnes, pour que la base reste cohérente.</li>
</ul>
<p>Rassembler et organiser ce que l'IA doit savoir est l'une des étapes de la formation <a href="/cerveau-ia/">Cerveau IA</a>, qui part de vos procédures et de vos documents existants.</p>`,
  },
  {
    slug: 'vibe-coding-decrire-son-outil',
    titre: "Vibe coding : comment décrire son outil à l'IA ?",
    description:
      "Problème, utilisateurs, informations, parcours, règles, périmètre : la méthode pour décrire un outil à une IA et obtenir un prototype fidèle au besoin.",
    theme: 'Vibe coding',
    lecture: 5,
    date: '2026-11-24',
    module: { href: '/vibe-coding/', nom: 'la formation Vibe coding' },
    corps: `
<p>Pour obtenir un prototype utile en vibe coding, décrivez votre outil comme vous l'expliqueriez à un prestataire : qui va s'en servir, pour faire quoi, avec quelles informations et selon quelles règles. Commencez par une version réduite à l'essentiel, puis ajoutez les fonctions une par une. Une description précise évite une bonne part des allers-retours.</p>
<h2>Pourquoi la description compte autant</h2>
<p>L'IA construit ce qui est écrit et comble le reste par des suppositions. « Fais-moi un outil de suivi des demandes » donne un résultat qui fonctionne, mais rarement celui que vous aviez en tête : les champs, les statuts et les écrans ont été choisis à votre place. Dans le <a href="/ressources/vibe-coding-definition/">vibe coding</a>, savoir décrire un besoin est la compétence centrale, bien avant la technique.</p>
<h2>Les six éléments à décrire</h2>
<ol>
<li><strong>Le problème à résoudre.</strong> La façon dont la tâche est faite aujourd'hui et ce qui gêne : un tableau que chacun modifie, des demandes perdues dans les courriels, une double saisie.</li>
<li><strong>Les utilisateurs.</strong> Qui se servira de l'outil, sur un ordinateur ou un téléphone, et si tous ont le même rôle ou non.</li>
<li><strong>Les informations.</strong> Chaque donnée que l'outil enregistre, avec sa nature : texte libre, date, nombre, liste de choix, champ obligatoire ou non.</li>
<li><strong>Le parcours.</strong> Ce que l'utilisateur fait, étape par étape : ce qu'il voit en arrivant, ce qu'il saisit, ce qui s'affiche ensuite.</li>
<li><strong>Les règles.</strong> Ce qui est calculé, ce qui est refusé, ce qui change de statut et à quelle condition.</li>
<li><strong>Ce que l'outil ne fait pas.</strong> Fixer le périmètre évite que l'IA ajoute des fonctions que personne n'a demandées.</li>
</ol>
<p>On retrouve la logique d'une bonne consigne, détaillée dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a> : du contexte, un objectif, de la matière et un résultat attendu.</p>
<h2>Un exemple avant / après</h2>
<p><strong>Avant :</strong> « Crée une application pour gérer les prêts de matériel. »</p>
<p><strong>Après :</strong> « Je veux un outil interne pour suivre le prêt du matériel partagé de notre agence : vidéoprojecteur, ordinateurs portables de secours, appareil photo. Une douzaine de collègues l'utiliseront depuis leur ordinateur. Chaque prêt comporte le matériel, choisi dans une liste, le nom de l'emprunteur, la date de sortie et la date de retour prévue. L'écran d'accueil affiche le matériel disponible et les prêts en cours, avec les retards signalés en rouge. Un matériel déjà sorti ne peut pas être emprunté. Pas de comptes utilisateurs ni d'envoi de courriels dans cette première version. Avant de commencer, pose-moi les questions qui te manquent. »</p>
<p>La seconde version tient en quelques lignes, mais elle répond d'avance aux choix que l'IA aurait faits seule.</p>
<h2>Avancer par petites étapes</h2>
<ul>
<li><strong>Une première version réduite.</strong> Une seule fonction qui marche vaut mieux que dix à moitié terminées.</li>
<li><strong>Une demande à la fois.</strong> Plusieurs changements demandés ensemble rendent les erreurs difficiles à localiser.</li>
<li><strong>Décrire ce que vous observez.</strong> « Quand j'enregistre un prêt sans date de retour, la ligne est créée ; elle devrait être refusée » aide davantage que « ça ne marche pas ».</li>
<li><strong>Faire reformuler.</strong> Demandez à l'IA de résumer ce qu'elle a compris avant de générer : les malentendus apparaissent tout de suite.</li>
<li><strong>Tenir la description à jour.</strong> Gardez-la dans un document et complétez-la à chaque décision : elle sert de référence si vous devez repartir d'une nouvelle conversation.</li>
</ul>
<h2>Tester sur des cas précis</h2>
<p>Préparez quelques situations avant de juger le résultat : le cas normal, un champ laissé vide, une date de retour antérieure à la date de sortie, deux personnes qui veulent le même matériel. Pendant ces essais, utilisez des données fictives : un prototype n'est pas l'endroit où saisir des informations réelles sur des clients ou des collègues.</p>
<h2>Les limites à garder en tête</h2>
<p>Une bonne description donne un bon prototype, pas un outil prêt à être déployé. La sécurité, la protection des données et la maintenance demandent une vérification par une personne compétente avant toute mise en service. Votre description écrite reste alors utile : elle sert de base à l'échange avec un développeur ou un prestataire.</p>
<p>Passer d'une idée à une description claire, puis à un premier prototype testé, est ce que l'on pratique dans la formation <a href="/vibe-coding/">Vibe coding</a>, à partir d'un besoin tiré de votre activité.</p>`,
  },
  {
    slug: 'automatisation-ia-validation-humaine',
    titre: 'Automatisation et IA : où garder une validation humaine ?',
    description:
      "Envoi vers l'extérieur, action irréversible, argent, personnes : comment repérer les étapes d'une automatisation IA qui demandent une validation humaine.",
    theme: 'Automatisation',
    lecture: 5,
    date: '2026-11-25',
    module: { href: '/cerveau-ia/', nom: 'la formation Cerveau IA' },
    corps: `
<p>Dans une automatisation qui fait appel à l'IA, gardez une validation humaine à chaque étape dont l'effet sort de l'entreprise, ne peut pas être annulé, engage de l'argent ou une décision, ou concerne une personne. Le reste, comme le tri, la mise en forme ou la préparation de brouillons, peut tourner seul, à condition d'être relu par sondage. La question utile n'est donc pas « faut-il un contrôle ? », mais « à quel endroit, et par qui ? ».</p>
<h2>Ni tout valider, ni tout laisser passer</h2>
<p>Si chaque étape attend un accord, l'automatisation ne fait plus gagner de temps et les validations finissent par être données sans lire. À l'inverse, sans aucun contrôle, une erreur se propage : une IA peut mal classer une demande ou mal résumer un message, et le scénario répète cette erreur à chaque exécution sans que personne ne la remarque. Le bon réglage consiste à placer peu de contrôles, aux endroits où une erreur coûterait cher.</p>
<h2>Quatre questions pour repérer les étapes sensibles</h2>
<p>Reprenez votre scénario étape par étape, comme dans la méthode décrite dans <a href="/ressources/automatiser-taches-ia/">Automatiser ses tâches avec l'IA</a>, et posez pour chacune quatre questions :</p>
<ol>
<li><strong>Le résultat sort-il de l'entreprise ?</strong> Un courriel à un client, une publication, un document transmis à un fournisseur.</li>
<li><strong>L'action est-elle difficile à annuler ?</strong> Une suppression, un envoi, la modification d'une fiche qui sert à d'autres.</li>
<li><strong>Engage-t-elle de l'argent, un délai ou une décision ?</strong> Un devis, une commande, une promesse de date.</li>
<li><strong>Concerne-t-elle une personne ?</strong> Un candidat, un salarié, un client identifié.</li>
</ol>
<p>Un seul « oui » suffit : l'étape attend l'accord d'une personne avant de s'exécuter.</p>
<h2>Trois niveaux de contrôle</h2>
<ul>
<li><strong>La validation avant action.</strong> L'automatisation prépare, puis s'arrête. Une personne relit, corrige si besoin et déclenche la suite. C'est le niveau à retenir pour les étapes sensibles.</li>
<li><strong>Le contrôle par sondage.</strong> L'étape s'exécute seule, et une personne relit régulièrement un échantillon de résultats. Ce niveau convient aux tâches internes dont l'erreur se rattrape : classer, étiqueter, reporter une information dans un tableau.</li>
<li><strong>L'alerte sur exception.</strong> L'automatisation traite les cas courants et prévient quelqu'un dès qu'elle sort du cadre prévu : une information manquante, un montant inhabituel, une demande qu'elle ne sait pas classer.</li>
</ul>
<h2>Un exemple : les demandes de devis</h2>
<p>Une PME reçoit ses demandes de devis par un formulaire. Le scénario peut se découper ainsi :</p>
<ul>
<li><strong>Extraire et classer la demande.</strong> L'IA repère le besoin et la catégorie. L'étape tourne seule, avec un contrôle par sondage.</li>
<li><strong>Enregistrer la demande dans le tableau de suivi.</strong> Aucune validation : l'erreur éventuelle se corrige en une ligne.</li>
<li><strong>Préparer la réponse au client.</strong> L'IA rédige un brouillon. Le commercial le relit, vérifie les prix et les délais, puis l'envoie lui-même.</li>
<li><strong>Traiter une demande incomplète ou inhabituelle.</strong> L'automatisation ne suppose rien : elle signale la demande à la personne responsable.</li>
</ul>
<h2>Faire en sorte que la validation soit réelle</h2>
<ul>
<li><strong>Une personne nommée.</strong> Chaque validation a un responsable, et un remplaçant en cas d'absence.</li>
<li><strong>La source sous les yeux.</strong> Le brouillon est présenté avec la demande d'origine, pour que la personne puisse comparer. Les contrôles utiles sont détaillés dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</li>
<li><strong>Un volume tenable.</strong> Si les accords s'enchaînent sans lecture, il y a trop de validations : mieux vaut en garder moins et les faire vraiment.</li>
<li><strong>Une trace.</strong> Noter qui a validé et quand aide à comprendre une erreur et à corriger le scénario.</li>
<li><strong>Un blocage par défaut.</strong> Si personne ne valide, l'action attend. Elle ne part pas d'elle-même au bout d'un délai.</li>
</ul>
<h2>Ajuster le réglage avec le temps</h2>
<p>Après quelques semaines, regardez ce que les personnes ont corrigé. Une étape que personne ne corrige plus peut passer d'une validation systématique à un contrôle par sondage, sauf si elle répond « oui » à l'une des quatre questions. Une étape souvent corrigée demande de revoir la consigne donnée à l'IA ou les documents qu'elle utilise. Et toute modification du scénario, d'un outil ou d'une procédure justifie une nouvelle période de relecture attentive.</p>
<p>Automatiser un processus complet en y plaçant un contrôle humain, puis encadrer l'ensemble par des règles claires, fait partie de ce que l'on travaille dans la formation <a href="/cerveau-ia/">Cerveau IA</a>, à partir des processus de votre entreprise.</p>`,
  },
  {
    slug: 'ia-artisans-usages-quotidien',
    titre: 'IA pour les artisans : quels usages au quotidien ?',
    description:
      "Descriptifs de devis, réponses aux clients, comptes rendus de chantier, avis en ligne : les usages utiles de l'IA pour un artisan et les précautions à garder.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-11-26',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Pour un artisan, l'IA générative sert surtout à alléger le travail de bureau : mettre au propre le descriptif d'un devis, répondre à une demande de client, rédiger un compte rendu de chantier ou une réponse à un avis en ligne. Elle ne connaît ni vos prix, ni vos chantiers, ni les règles de votre métier : les montants, les quantités et les choix techniques restent les vôtres.</p>
<h2>Ce que l'IA fait bien, ce qui reste votre métier</h2>
<p>Un assistant IA est à l'aise avec le texte : reformuler, résumer, structurer, corriger les fautes. Certains acceptent aussi la dictée, ce qui permet de leur confier ses notes à l'oral plutôt que de tout taper le soir. En revanche, un assistant peut se tromper avec assurance sur une norme, une règle technique ou un calcul de quantités. Il prépare un texte ; il ne remplace ni votre savoir-faire ni votre visite sur place.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Mettre au propre le descriptif d'un devis.</strong> Vous dictez ou tapez vos notes de visite, l'assistant en tire un descriptif clair, poste par poste. Les prix et les quantités, vous les saisissez vous-même.</li>
<li><strong>Répondre aux demandes de clients.</strong> Obtenir un brouillon de réponse à une demande reçue par courriel : accusé de réception, questions à poser avant la visite, proposition de rendez-vous.</li>
<li><strong>Expliquer des travaux simplement.</strong> Transformer une explication technique en quelques phrases compréhensibles par un particulier : les étapes, leur ordre, ce qu'il doit préparer avant votre venue.</li>
<li><strong>Rédiger un compte rendu de chantier.</strong> Passer de notes en vrac à un message structuré : ce qui a été fait, ce qui reste à faire, les points à décider avec le client.</li>
<li><strong>Répondre aux avis en ligne.</strong> Préparer une réponse courtoise à un avis, y compris négatif, que vous ajustez ensuite avec vos mots.</li>
<li><strong>Présenter son activité.</strong> Rédiger le texte d'un site, d'une fiche en ligne ou d'une publication qui montre une réalisation, à partir de ce que vous décrivez.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je suis plombier-chauffagiste et je travaille seul. Voici mes notes après la visite d'une salle de bains à rénover : [notes, sans le nom ni l'adresse du client]. Rédige le descriptif des travaux pour mon devis, poste par poste, en phrases courtes et compréhensibles par un particulier. N'indique aucun prix, aucune quantité ni aucune référence de norme : je les ajouterai moi-même. Signale ce qui te semble manquer dans mes notes. »</p>
<p>La consigne donne le contexte, l'objectif, la matière et le format, comme dans la méthode décrite dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>. Elle fixe aussi une limite : l'assistant met en forme, il n'invente ni chiffre ni règle.</p>
<h2>Les précautions à garder</h2>
<ul>
<li><strong>Vérifier tout ce qui engage.</strong> Prix, quantités, délais, références de matériel : relisez-les un par un avant d'envoyer. Les contrôles utiles sont détaillés dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</li>
<li><strong>Ne pas s'en remettre à l'IA pour les règles du métier.</strong> Normes, règles de l'art, mentions à faire figurer sur un devis ou une facture, questions d'assurance : ces points se vérifient auprès de votre organisation professionnelle, de votre chambre de métiers, de votre expert-comptable ou de votre assureur.</li>
<li><strong>Protéger les informations des clients.</strong> Nom, adresse, téléphone, photos d'un logement : retirez-les avant de transmettre vos notes, sauf si l'outil et la tâche le justifient. Voir les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes avant d'utiliser un assistant IA au travail</a>.</li>
<li><strong>Garder votre façon de parler.</strong> Un client reconnaît un message impersonnel. Le brouillon se retouche pour ressembler à la personne qui signe.</li>
</ul>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir une tâche d'écriture qui revient chaque semaine</strong>, par exemple les descriptifs de devis ou les réponses aux demandes.</li>
<li><strong>Rassembler deux ou trois textes déjà envoyés</strong> dont le ton vous convient, pour les donner en exemple à l'assistant.</li>
<li><strong>Tester sur un chantier terminé</strong> et comparer le résultat avec ce que vous aviez écrit vous-même.</li>
<li><strong>Garder la consigne qui fonctionne</strong> dans un fichier, pour la réutiliser en changeant seulement les notes.</li>
</ol>
<p>Ces usages se travaillent à partir des documents et des situations de votre entreprise dans la formation <a href="/metiers/">IA &amp; Métiers</a>, dont le programme est construit sur mesure.</p>`,
  },
  {
    slug: 'referent-ia-entreprise-role',
    titre: 'Référent IA en entreprise : quel rôle lui confier ?',
    description:
      "Missions, profil, temps prévu, limites du rôle : comment désigner un référent IA dans une PME et en faire un relais utile pour toute l'équipe.",
    theme: 'Conduite du changement',
    lecture: 5,
    date: '2026-11-27',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Un référent IA est la personne vers qui l'équipe se tourne pour ses questions sur les assistants IA : quel outil utiliser, comment formuler une consigne, ce qu'il est permis d'y mettre. Confiez-lui un rôle de relais et d'animation, avec du temps prévu pour cela et un périmètre écrit. Il ne remplace ni le responsable informatique, ni le juriste, et il n'est pas le seul responsable des usages.</p>
<h2>À quoi sert un référent IA</h2>
<p>Quand une entreprise commence à utiliser des assistants IA, les mêmes questions reviennent dans chaque service, et les bonnes pratiques restent chez ceux qui les ont trouvées. Sans personne identifiée, chacun se débrouille seul et les difficultés ne remontent pas. Le référent donne un point de contact : il fait circuler ce qui fonctionne, répond aux questions courantes et signale à la direction ce qui bloque.</p>
<h2>Les missions à lui confier</h2>
<ul>
<li><strong>Répondre aux questions du quotidien.</strong> Par quelle tâche commencer, pourquoi une consigne donne un résultat décevant, comment relire une réponse.</li>
<li><strong>Faire circuler ce qui fonctionne.</strong> Repérer les consignes utiles trouvées par les uns et les autres, et les rassembler dans un document partagé que chacun peut réutiliser.</li>
<li><strong>Rappeler le cadre.</strong> Savoir ce que prévoit la <a href="/ressources/charte-usage-ia-entreprise/">charte d'usage de l'IA</a> quand il y en a une, et orienter vers la bonne personne en cas de doute.</li>
<li><strong>Faire remonter les besoins.</strong> Signaler à la direction les usages qui posent question, les demandes d'outils et les besoins de formation.</li>
<li><strong>Animer un temps d'échange régulier.</strong> Quelques minutes en réunion d'équipe pour partager un essai réussi ou une difficulté.</li>
</ul>
<h2>Ce qui ne relève pas de lui</h2>
<ul>
<li><strong>Trancher une question juridique.</strong> Tout ce qui touche à la protection des données ou à la confidentialité se pose au délégué à la protection des données, au service juridique ou à votre conseil. Le référent transmet la question, il n'y répond pas seul.</li>
<li><strong>Choisir et sécuriser les outils.</strong> Ces décisions reviennent à la direction et au responsable informatique.</li>
<li><strong>Valider le travail des autres.</strong> La personne qui utilise une réponse d'IA en reste responsable. Le référent aide à apprendre à vérifier, il ne relit pas tout.</li>
<li><strong>Faire à la place des collègues.</strong> S'il devient celui à qui l'on confie toutes les demandes, l'équipe n'apprend rien et sa propre charge déborde.</li>
</ul>
<h2>Quel profil choisir</h2>
<p>Le bon référent n'est pas forcément la personne la plus technique. Trois critères comptent davantage :</p>
<ul>
<li><strong>Une pratique régulière.</strong> Il utilise déjà un assistant IA dans son travail et connaît ses limites.</li>
<li><strong>Le goût d'expliquer.</strong> Il sait montrer sans juger et accepte que l'on pose deux fois la même question.</li>
<li><strong>La connaissance du métier.</strong> Il comprend les tâches de ses collègues, ce qui rend ses conseils applicables.</li>
</ul>
<p>Le rôle se propose, il ne s'impose pas : une personne volontaire le tiendra mieux qu'une personne désignée d'office. Quand les métiers sont très différents d'un service à l'autre, mieux vaut un référent par service qu'un seul pour toute l'entreprise.</p>
<h2>Les conditions pour que le rôle tienne</h2>
<ol>
<li><strong>Du temps prévu.</strong> Une mission ajoutée sans alléger le reste finit par passer après tout le reste.</li>
<li><strong>Un périmètre écrit.</strong> Quelques lignes qui disent ce que le référent fait, ce qu'il ne fait pas et vers qui il renvoie.</li>
<li><strong>Une formation plus poussée.</strong> Le référent a besoin d'un peu d'avance sur ses collègues, sur la pratique comme sur les règles.</li>
<li><strong>Un point régulier avec la direction.</strong> Pour transmettre ce qui remonte du terrain et ajuster les règles ou les outils.</li>
<li><strong>Un remplaçant.</strong> Un binôme évite que tout repose sur une seule personne en cas d'absence ou de départ.</li>
</ol>
<h2>Les erreurs à éviter</h2>
<ul>
<li><strong>Nommer un référent pour la forme.</strong> Si le rôle n'est ni annoncé à l'équipe ni soutenu par la direction, personne ne le sollicite.</li>
<li><strong>En faire un contrôleur.</strong> Si l'équipe craint d'être surveillée, elle cesse de poser ses questions et les usages se cachent.</li>
<li><strong>Lui déléguer toute la responsabilité.</strong> Les règles d'usage restent une décision de la direction.</li>
</ul>
<p>Le référent est l'un des relais décrits dans nos <a href="/ressources/faire-adopter-ia-equipe/">six leviers pour faire adopter l'IA par son équipe</a>. Il joue d'autant mieux son rôle que ses collègues partagent un socle commun : c'est l'objet de la formation <a href="/acculturation/">Acculturation IA</a>, construite à partir des situations de travail de vos équipes.</p>`,
  },
  {
    slug: 'ia-ressources-humaines-pme-usages',
    titre: 'IA et ressources humaines : quels usages pour une PME ?',
    description:
      "Offres d'emploi, intégration, trames d'entretien, procédures : les usages utiles de l'IA aux ressources humaines d'une PME et les limites à respecter.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-11-28',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Aux ressources humaines d'une PME, l'IA générative aide surtout à rédiger et à structurer : une offre d'emploi, un parcours d'intégration, une trame d'entretien, une procédure interne. Elle ne doit ni trier les candidatures, ni évaluer les salariés, ni recevoir leurs données sans cadre : tout ce qui concerne une personne et toute décision restent du ressort des RH et des managers.</p>
<h2>Ce que l'IA fait bien, ce qui reste aux RH</h2>
<p>Un assistant IA est à l'aise avec le texte : reformuler, clarifier, mettre en forme, proposer une structure. Il ne connaît en revanche ni votre convention collective, ni vos accords d'entreprise, ni l'histoire de vos équipes. Il peut aussi présenter une règle de droit du travail de façon inexacte ou dépassée, avec la même assurance qu'une information juste. Sa réponse sur un point juridique sert au mieux à préparer la question à poser à votre conseil.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Rédiger une offre d'emploi.</strong> Partir de la fiche de poste et de vos notes pour obtenir une annonce claire : missions, profil recherché, conditions de travail. Relisez ensuite chaque formulation pour qu'elle porte sur les compétences et non sur la personne.</li>
<li><strong>Préparer l'intégration.</strong> Construire la liste des étapes de l'arrivée d'un nouveau collaborateur, de la veille de son premier jour à la fin de sa période d'essai, puis l'ajuster à votre organisation.</li>
<li><strong>Construire une trame d'entretien.</strong> Proposer des questions ouvertes pour un entretien annuel ou un entretien professionnel, sans y mettre d'informations sur le salarié concerné.</li>
<li><strong>Mettre une procédure par écrit.</strong> Transformer des explications en vrac sur la pose des congés ou les notes de frais en un mode opératoire simple, à valider avec la direction.</li>
<li><strong>Préparer une communication interne.</strong> Annoncer un changement d'organisation ou un nouvel outil dans un message clair, que vous complétez et relisez avant diffusion.</li>
<li><strong>Synthétiser des besoins de formation.</strong> Regrouper par thème des retours anonymisés pour préparer le plan de développement des compétences.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je suis responsable des ressources humaines dans une PME de logistique d'une quarantaine de salariés. Voici la fiche de poste d'un préparateur de commandes : [coller la fiche]. Rédige une offre d'emploi d'une vingtaine de lignes : présentation de l'entreprise en deux phrases, missions, compétences attendues, conditions de travail. Ton direct, phrases courtes. Laisse entre crochets le salaire et la date de prise de poste : je les compléterai. N'ajoute aucun critère qui ne figure pas dans la fiche. »</p>
<p>La consigne reprend le contexte, l'objectif, la matière et le format décrits dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>, et fixe une limite : l'assistant ne doit rien inventer sur le poste.</p>
<h2>Les limites à respecter</h2>
<ul>
<li><strong>Pas de données de salariés ou de candidats dans un outil non autorisé.</strong> CV, évaluations, arrêts de travail, salaires : ces informations ne vont que dans un outil validé par l'entreprise, et seulement si la tâche l'exige. Les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes RGPD avant d'utiliser un assistant IA</a> s'appliquent pleinement.</li>
<li><strong>Pas de tri ni d'évaluation de personnes par l'IA seule.</strong> Les systèmes d'IA utilisés pour recruter, sélectionner ou évaluer des salariés figurent parmi les usages que le règlement européen sur l'IA (AI Act) classe à haut risque, avec des exigences renforcées. Tout projet de ce type se prépare avec votre conseil et votre délégué à la protection des données.</li>
<li><strong>Une vérification juridique pour ce qui engage.</strong> Contrat, période d'essai, rupture, sanction : la réponse de l'IA ne remplace ni votre convention collective, ni l'avis d'un juriste.</li>
<li><strong>Une relecture humaine avant toute diffusion.</strong> Un texte qui s'adresse aux salariés ou aux candidats parle au nom de l'entreprise.</li>
</ul>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir une tâche de rédaction récurrente</strong> sans donnée personnelle, par exemple les offres d'emploi ou les procédures.</li>
<li><strong>Rassembler vos documents de référence</strong> : fiches de poste, livret d'accueil, messages déjà diffusés dont le ton convient.</li>
<li><strong>Tester sur un cas passé</strong> et comparer le résultat avec ce que vous aviez écrit.</li>
<li><strong>Garder les consignes qui fonctionnent</strong> pour les réutiliser et les partager avec les managers.</li>
</ol>
<p>Ces usages se travaillent à partir des documents et des situations de votre service dans la formation <a href="/metiers/">IA &amp; Métiers</a>, construite sur mesure.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'donner-exemples-ia-prompt',
    titre: "Donner des exemples à l'IA : pourquoi et comment ?",
    description:
      "Ton, structure, longueur : comment choisir et présenter des exemples dans une consigne pour obtenir d'un assistant IA le résultat que vous attendez.",
    theme: 'Acculturation IA',
    lecture: 5,
    date: '2026-11-30',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Joindre à sa consigne un ou plusieurs exemples du résultat attendu est souvent le moyen le plus rapide d'obtenir d'un assistant IA le bon ton, la bonne longueur et la bonne structure. Choisissez deux ou trois exemples déjà validés, dites ce qu'il faut en reprendre et ce qu'il ne faut pas copier, et retirez-en toute donnée personnelle avant de les transmettre.</p>
<h2>Pourquoi un exemple aide</h2>
<p>Décrire un résultat laisse une part d'interprétation. « Un ton cordial mais direct » ou « un compte rendu court » ne veulent pas dire la même chose pour tout le monde, ni pour l'assistant. Un exemple montre ce que les mots décrivent mal : la longueur réelle, l'ordre des parties, le niveau de détail, la façon de s'adresser au lecteur. Il complète les quatre éléments d'une bonne consigne détaillés dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>, en particulier le format.</p>
<h2>Quand en donner, quand s'en passer</h2>
<p>Un exemple est utile dès que le résultat doit ressembler à quelque chose qui existe déjà :</p>
<ul>
<li><strong>Un document à la forme fixe.</strong> Le compte rendu de réunion de votre service, une note de synthèse pour la direction, une fiche produit.</li>
<li><strong>Un ton propre à l'entreprise.</strong> La façon dont vous répondez aux clients ou présentez une offre.</li>
<li><strong>Un classement.</strong> Quelques demandes déjà rangées dans la bonne catégorie aident l'assistant à classer les suivantes de la même façon.</li>
<li><strong>Une tâche récurrente.</strong> Ce que vous produisez chaque semaine selon le même modèle.</li>
</ul>
<p>Il est en revanche inutile pour une question simple, et peut même gêner quand vous cherchez des idées : l'assistant a tendance à proposer des variantes de l'exemple plutôt que des pistes nouvelles.</p>
<h2>Bien choisir ses exemples</h2>
<ul>
<li><strong>Des exemples validés.</strong> Prenez des textes déjà relus et dont vous êtes satisfait : l'assistant reproduira aussi leurs défauts.</li>
<li><strong>Des exemples représentatifs.</strong> Évitez le cas exceptionnel, que l'assistant prendrait pour la règle.</li>
<li><strong>Deux ou trois exemples différents.</strong> Avec un seul, l'assistant risque de le recopier de près. Plusieurs exemples l'aident à distinguer ce qui est commun, et donc attendu, de ce qui est propre à chaque cas.</li>
<li><strong>Des exemples anonymisés.</strong> Remplacez les noms, coordonnées et références par des mentions neutres comme « le client » ou « la société A ».</li>
</ul>
<h2>Les présenter dans la consigne</h2>
<ol>
<li><strong>Séparer clairement les exemples de la demande</strong>, par exemple sous les intitulés « Exemple 1 », « Exemple 2 », puis « Ma demande ».</li>
<li><strong>Dire ce qu'il faut reprendre</strong> : la structure, la longueur, le ton.</li>
<li><strong>Dire ce qu'il ne faut pas reprendre</strong> : le contenu, les chiffres, les noms.</li>
<li><strong>Fournir ensuite la matière du nouveau cas</strong> : vos notes, le document à traiter, les informations utiles.</li>
</ol>
<h2>Un exemple de consigne</h2>
<p>« Je prépare chaque vendredi une note de suivi de l'activité pour la direction. Voici deux notes des semaines précédentes, dont j'ai retiré les noms des clients : [coller les deux notes]. Elles montrent ce que j'attends : trois parties courtes (ce qui a avancé, ce qui bloque, ce qui est à décider), une demi-page au plus, des phrases simples. Rédige la note de cette semaine à partir de mes notes ci-dessous, avec la même structure et le même ton. Ne reprends aucune information des notes précédentes. »</p>
<h2>Les pièges à éviter</h2>
<ul>
<li><strong>La copie trop fidèle.</strong> L'assistant peut reprendre une phrase, une date ou un chiffre de l'exemple. Relisez le résultat en le comparant à vos notes, pas seulement à l'exemple.</li>
<li><strong>Des exemples qui se contredisent.</strong> Si l'un est très formel et l'autre familier, le résultat hésitera entre les deux.</li>
<li><strong>Des exemples périmés.</strong> Un ancien modèle de document ou une offre qui a changé se retrouve dans la réponse.</li>
</ul>
<p>Une fois trouvés, de bons exemples méritent d'être partagés : ils ont leur place dans une <a href="/ressources/bibliotheque-prompts-equipe/">bibliothèque de prompts d'équipe</a>, à côté de la consigne qui les accompagne. Construire ses consignes et vérifier ce qu'elles produisent se pratique dans la formation <a href="/acculturation/">Acculturation IA</a>, à partir des documents et des tâches de vos équipes.</p>`,
  },
  {
    slug: 'anonymiser-document-avant-ia',
    titre: "Comment anonymiser un document avant de le confier à l'IA ?",
    description:
      "Noms, identifiants, détails indirects, métadonnées : la méthode pour retirer les données personnelles d'un document avant de le transmettre à un assistant IA.",
    theme: 'RGPD & réglementation',
    lecture: 5,
    date: '2026-12-01',
    module: { href: '/rgpd-reglementation/', nom: 'la formation RGPD & réglementation' },
    corps: `
<p>Pour anonymiser un document avant de le confier à un assistant IA, retirez ou remplacez tout ce qui permet de reconnaître une personne : les noms et coordonnées, mais aussi les numéros et les détails qui, mis ensemble, la désignent. Travaillez sur une copie, remplacez chaque personne par une mention neutre et toujours la même, puis relisez le document en entier avant de l'envoyer. Si la tâche ne peut pas se faire sans ces informations, elle ne se fait que dans un outil autorisé par l'entreprise.</p>
<h2>Anonymiser ou pseudonymiser : la différence</h2>
<p>Remplacer « Mme Martin » par « Cliente A » en gardant de côté une liste qui permet de retrouver qui est qui, c'est pseudonymiser. Au sens du RGPD, des données pseudonymisées restent des données personnelles. L'anonymisation, elle, rend la réidentification impossible, ce qui est plus difficile à obtenir qu'il n'y paraît. Au quotidien, l'objectif est plus simple : ne transmettre à l'outil que ce dont la tâche a réellement besoin.</p>
<h2>Ce qu'il faut repérer</h2>
<ul>
<li><strong>Les identifiants directs.</strong> Noms, prénoms, signatures, photos.</li>
<li><strong>Les coordonnées.</strong> Adresses postales et électroniques, numéros de téléphone.</li>
<li><strong>Les numéros.</strong> Numéro de client, de dossier, de contrat, de sécurité sociale, coordonnées bancaires, immatriculation.</li>
<li><strong>Les détails indirects.</strong> Une fonction unique dans l'entreprise, une date précise associée à un événement, un lieu : pris séparément ils semblent anodins, ensemble ils désignent quelqu'un.</li>
<li><strong>Les éléments cachés.</strong> Commentaires, historique des modifications, onglets masqués d'un tableur, propriétés du fichier qui indiquent son auteur.</li>
</ul>
<p>Pensez aussi aux informations qui ne sont pas personnelles mais confidentielles : le nom d'une société cliente, un prix négocié, une clause de contrat.</p>
<h2>La méthode en cinq étapes</h2>
<ol>
<li><strong>Partir de la tâche.</strong> Demandez-vous ce dont l'assistant a besoin. Résumer une réclamation ne demande pas le nom du client, seulement le contenu de sa demande.</li>
<li><strong>Travailler sur une copie.</strong> Le document d'origine reste intact, et vous gardez la référence pour remettre les vraies informations ensuite.</li>
<li><strong>Remplacer de façon cohérente.</strong> « Client A », « Salarié 1 », « Société B » : la même personne garde la même mention partout, sinon la réponse devient confuse. La fonction rechercher et remplacer de votre traitement de texte fait gagner du temps.</li>
<li><strong>Généraliser quand c'est utile.</strong> Une tranche d'âge plutôt qu'une date de naissance, un mois plutôt qu'un jour précis, une région plutôt qu'une adresse, si ce détail sert à la tâche.</li>
<li><strong>Relire en entier.</strong> En-têtes, pieds de page, signatures, tableaux et notes. Copier le texte utile dans un document neuf évite d'emporter les commentaires et l'historique.</li>
</ol>
<p>Une fois la réponse obtenue, c'est vous qui remettez les vrais noms, hors de l'outil.</p>
<h2>Un exemple avant / après</h2>
<p><strong>Avant :</strong> « Mme Martin, cliente n° 20417, nous a appelés le 12 mars depuis Annecy pour contester sa facture de 1 240 euros. »</p>
<p><strong>Après :</strong> « La cliente A nous a appelés en mars pour contester une facture. »</p>
<p>Pour rédiger une réponse polie et claire, la seconde version suffit. Le montant, la date et la référence seront ajoutés au moment de relire la réponse.</p>
<h2>Les limites à connaître</h2>
<ul>
<li><strong>Demander à l'IA d'anonymiser le document, c'est déjà le lui transmettre.</strong> Le nettoyage se fait avant l'envoi, pas par l'outil lui-même, sauf s'il est autorisé par l'entreprise pour ces données.</li>
<li><strong>Certains documents ne s'anonymisent pas vraiment.</strong> Un CV, un dossier médical ou la situation d'une personne dans une petite équipe restent reconnaissables même sans le nom. Dans ce cas, renoncez à l'outil ou demandez conseil à votre délégué à la protection des données.</li>
<li><strong>Anonymiser ne remplace pas les autres règles.</strong> L'outil à utiliser et les informations interdites restent fixés par votre <a href="/ressources/charte-usage-ia-entreprise/">charte d'usage de l'IA</a>.</li>
</ul>
<p>Ce geste complète les <a href="/ressources/ia-rgpd-reflexes-entreprise/">six réflexes avant d'utiliser un assistant IA au travail</a>. Savoir repérer une donnée personnelle dans un document réel se travaille sur les cas de vos équipes dans la formation <a href="/rgpd-reglementation/">RGPD &amp; réglementation</a>.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'organiser-projets-assistant-ia',
    titre: 'Projets dans un assistant IA : comment les organiser ?',
    description:
      "Un projet par activité, des instructions courtes, quelques documents fiables : la méthode pour organiser son travail dans les projets d'un assistant IA.",
    theme: 'Assistants IA',
    lecture: 5,
    date: '2026-12-03',
    module: { href: '/bootcamp-claude/', nom: 'le Bootcamp Claude' },
    corps: `
<p>Pour bien organiser les projets d'un assistant IA, créez un projet par activité récurrente, donnez-lui des instructions courtes qui fixent le contexte et le format attendu, et joignez seulement les documents utiles à cette activité. Un projet bien tenu évite de réexpliquer sa situation à chaque conversation et rend les réponses plus régulières d'une fois à l'autre.</p>
<h2>À quoi sert un projet</h2>
<p>Des assistants comme Claude ou ChatGPT proposent des projets : un espace qui regroupe des conversations, des instructions communes et des documents de référence. Tout ce qui est placé dans le projet sert de point de départ aux nouvelles conversations qui y sont ouvertes. Sans projet, chaque échange commence de zéro : il faut redire qui l'on est, ce que l'on attend et coller à nouveau les mêmes documents.</p>
<h2>Un projet par activité, pas par outil</h2>
<p>Le découpage le plus utile suit vos tâches récurrentes. Par exemple :</p>
<ul>
<li><strong>Relation client</strong> : réponses aux demandes, relances, réclamations.</li>
<li><strong>Comptes rendus</strong> : réunions d'équipe, points avec la direction.</li>
<li><strong>Communication</strong> : publications, présentations d'offres, textes du site.</li>
<li><strong>Un dossier ponctuel</strong> : un appel d'offres, un déménagement, le lancement d'un service.</li>
</ul>
<p>Évitez à l'inverse le projet fourre-tout. Des instructions pensées pour les relances clients n'ont rien à faire dans un compte rendu de réunion, et des documents sans rapport avec la tâche brouillent les réponses.</p>
<h2>Rédiger les instructions du projet</h2>
<p>Les instructions s'appliquent à toutes les conversations du projet. Elles reprennent les éléments stables d'une bonne consigne, décrits dans le guide « Comment rédiger un bon prompt » :</p>
<ol>
<li><strong>Le contexte.</strong> Votre fonction, votre entreprise, vos interlocuteurs habituels.</li>
<li><strong>Le rôle attendu.</strong> Préparer des brouillons, résumer, proposer une structure.</li>
<li><strong>Le format.</strong> Longueur, ton, structure type des documents produits.</li>
<li><strong>Les limites.</strong> « N'invente aucun chiffre ni engagement », « Si une information manque, demande-la ».</li>
</ol>
<p>Quelques lignes suffisent. Ce qui change d'une demande à l'autre, comme les notes du jour ou le message à traiter, se donne dans la conversation, pas dans les instructions.</p>
<h2>Choisir les documents à joindre</h2>
<p>Joignez les documents qui font référence pour l'activité : une présentation de l'offre, une procédure, deux ou trois exemples déjà validés du résultat attendu. Des exemples bien choisis aident l'assistant à reprendre votre ton et votre structure : voir <a href="/ressources/donner-exemples-ia-prompt/">Donner des exemples à l'IA</a>. Pour savoir quels documents préparer et comment les tenir à jour, le guide sur la <a href="/ressources/base-connaissances-ia-documents/">base de connaissances IA</a> détaille la méthode.</p>
<h2>Les précautions à garder</h2>
<ul>
<li><strong>Un outil autorisé.</strong> Un projet rassemble souvent plus d'informations qu'une conversation isolée : il ne se crée que dans l'outil et le compte validés par l'entreprise.</li>
<li><strong>Pas de données personnelles sans nécessité.</strong> Les documents du projet décrivent vos façons de faire, pas vos clients ou vos salariés. Retirez noms, coordonnées et références avant de les joindre.</li>
<li><strong>Attention au partage.</strong> Si l'outil permet de partager un projet avec des collègues, vérifiez ce que chacun pourra voir avant de l'ouvrir.</li>
<li><strong>Une relecture qui reste nécessaire.</strong> Un projet bien réglé produit des réponses plus régulières, pas des réponses garanties. Les chiffres, noms et engagements se contrôlent toujours.</li>
</ul>
<h2>Faire vivre ses projets</h2>
<ul>
<li><strong>Corriger les instructions</strong> dès que vous reprenez souvent la même chose dans les réponses.</li>
<li><strong>Remplacer les documents périmés</strong> plutôt que d'ajouter une nouvelle version à côté de l'ancienne.</li>
<li><strong>Fermer les projets terminés</strong>, en les archivant ou en les supprimant selon ce que permet l'outil, pour garder une liste courte et lisible.</li>
</ul>
<p>Configurer un projet, rédiger ses instructions et organiser son travail au quotidien fait partie de la prise en main pratiquée dans le <a href="/bootcamp-claude/">Bootcamp Claude</a>, comme dans le Bootcamp ChatGPT.</p>`,
  },
  {
    slug: 'ia-achats-pme-usages',
    titre: 'IA et achats : quels usages pour une PME ?',
    description:
      "Expression du besoin, demandes de devis, lecture des conditions, négociation : les usages utiles de l'IA aux achats d'une PME et les règles à garder.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-12-04',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Aux achats d'une PME, l'IA générative aide surtout à préparer : formuler un besoin, rédiger une demande de devis, faire ressortir les points clés des conditions d'un fournisseur, organiser une négociation. Elle ne connaît ni vos fournisseurs, ni vos prix, ni vos contraintes, sauf si vous les lui donnez : le choix du fournisseur, les montants et les engagements restent décidés et vérifiés par l'acheteur.</p>
<h2>Ce que l'IA fait bien, ce qui reste à l'acheteur</h2>
<p>Un assistant IA est à l'aise avec le texte : structurer, résumer, comparer des documents, reformuler un message. Il ne sait pas en revanche si un fournisseur est fiable, si un prix est correct pour votre marché ou si une clause vous est favorable. Il peut aussi se tromper en recopiant un montant ou en résumant une condition. Sa réponse est un point de départ, jamais une décision d'achat.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Formuler le besoin.</strong> Partir des demandes, souvent floues, d'un service interne et obtenir une expression du besoin structurée : quantités, usage prévu, contraintes, délais, critères de choix. Les questions restées sans réponse apparaissent vite.</li>
<li><strong>Rédiger une demande de devis.</strong> Préparer un même message pour plusieurs fournisseurs, avec les informations attendues dans chaque réponse. Des réponses construites sur la même trame se comparent plus facilement.</li>
<li><strong>Faire ressortir les points clés des conditions d'un fournisseur.</strong> Délais de livraison, conditions de paiement, garanties, pénalités, durée d'engagement, conditions de résiliation : l'assistant les rassemble, vous les vérifiez dans le texte.</li>
<li><strong>Comparer des offres.</strong> Mettre plusieurs devis dans un tableau, une ligne par critère, en indiquant « non précisé » quand une information manque. La méthode pour confier ce type de tâche est détaillée dans <a href="/ressources/deleguer-tache-agent-ia/">Déléguer une tâche à un agent IA</a>.</li>
<li><strong>Préparer une négociation.</strong> Lister vos objectifs, les points sur lesquels vous pouvez céder, les questions à poser et les objections probables du fournisseur. Vous pouvez aussi demander à l'assistant de jouer le rôle du commercial pour vous entraîner.</li>
<li><strong>Écrire aux fournisseurs.</strong> Relance pour un retard de livraison, signalement d'un défaut, demande de précision : un brouillon clair et courtois, que vous complétez et relisez.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je suis acheteur dans une PME industrielle. Voici trois devis de fournisseurs d'emballages, dont j'ai retiré le nom des entreprises : [coller les devis]. Prépare un tableau comparatif : prix unitaire, quantité minimale de commande, délai de livraison, frais de port, conditions de paiement. Reprends uniquement ce qui figure dans les devis ; si une information manque, écris “non précisé”. Ne fais aucune recommandation. »</p>
<p>La consigne donne le contexte, la matière et le format attendu, et fixe deux limites : rien n'est supposé, et le choix reste à l'acheteur.</p>
<h2>Les règles à garder</h2>
<ul>
<li><strong>Protéger les informations confidentielles.</strong> Prix négociés, conditions particulières, contrats en cours, données sur vos fournisseurs : ces informations ne vont que dans un outil autorisé par l'entreprise, et seulement si la tâche l'exige. Sinon, remplacez les noms et les montants par des mentions neutres.</li>
<li><strong>Refaire les calculs.</strong> Un total, une remise ou un coût rapporté à l'unité se recalcule dans le tableur, pas sur la foi de la réponse.</li>
<li><strong>Vérifier dans le document d'origine.</strong> Chaque montant, délai ou condition repris par l'assistant se contrôle dans le devis ou le contrat. Les contrôles utiles sont détaillés dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</li>
<li><strong>Faire valider ce qui engage.</strong> Une clause de contrat qui pose question se soumet au service juridique ou à votre conseil, et une commande suit vos règles habituelles de validation.</li>
</ul>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir une tâche de rédaction récurrente</strong>, par exemple les demandes de devis ou les relances de livraison.</li>
<li><strong>Rassembler vos modèles</strong> : demandes déjà envoyées, grille de critères de choix, conditions générales d'achat si vous en avez.</li>
<li><strong>Tester sur un achat terminé</strong>, anonymisé, et comparer le résultat avec ce que vous aviez fait.</li>
<li><strong>Garder les consignes qui fonctionnent</strong> pour les réutiliser et les partager avec les collègues qui achètent aussi.</li>
</ol>
<p>Ces usages se travaillent à partir des documents et des achats de votre entreprise dans la formation <a href="/metiers/">IA &amp; Métiers</a>, construite sur mesure.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'recenser-usages-ia-entreprise',
    titre: "Usages de l'IA en entreprise : comment les recenser ?",
    description:
      "Outils, tâches, informations transmises, fréquence : la méthode pour recenser les usages réels de l'IA dans une PME et décider quoi encadrer.",
    theme: 'Conduite du changement',
    lecture: 5,
    date: '2026-12-05',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Pour recenser les usages de l'IA dans son entreprise, demandez à chaque équipe quels outils elle utilise, pour quelles tâches et avec quelles informations, en garantissant qu'aucune réponse ne sera reprochée. Rassemblez les réponses dans un tableau simple, classez les usages selon leur utilité et leur niveau de risque, puis décidez ce que vous généralisez, ce que vous encadrez et ce que vous arrêtez. Ce recensement sert ensuite de base à la charte, au plan de formation et au choix des outils.</p>
<h2>Pourquoi commencer par un recensement</h2>
<p>Dans la plupart des entreprises, l'IA est utilisée avant toute décision de la direction : un commercial reformule ses courriels avec un assistant gratuit, un collègue résume des documents, un responsable prépare ses présentations. Sans connaître ces usages, on rédige une charte à côté des vrais risques et on forme sur des cas qui ne correspondent pas au quotidien. Le règlement européen sur l'IA demande par ailleurs aux entreprises qui utilisent ces systèmes de veiller à la maîtrise de l'IA de leur personnel : savoir qui utilise quoi est la première étape, comme le rappelle notre guide sur <a href="/ressources/ai-act-obligation-formation-ia/">l'obligation de former ses équipes à l'IA</a>.</p>
<h2>Les cinq questions à poser</h2>
<ol>
<li><strong>Quels outils ?</strong> Assistants conversationnels, fonctions IA intégrées aux logiciels en place, extensions de navigateur, applications sur téléphone, avec un compte professionnel ou personnel.</li>
<li><strong>Pour quelles tâches ?</strong> Rédiger, résumer, traduire, classer, chercher une information, préparer une présentation. Demandez des exemples récents plutôt que des catégories.</li>
<li><strong>Avec quelles informations ?</strong> Des notes personnelles, des documents internes, des données de clients ou de salariés. C'est la question qui pèse le plus sur le niveau de risque.</li>
<li><strong>À quelle fréquence ?</strong> Un usage quotidien mérite un cadre et un outil adaptés ; un essai isolé, moins.</li>
<li><strong>Qu'est-ce qui manque ?</strong> Les tâches que les équipes aimeraient confier à l'IA, et ce qui les freine.</li>
</ol>
<h2>Comment collecter les réponses</h2>
<ul>
<li><strong>Annoncer l'objectif.</strong> Dites qu'il s'agit de comprendre et d'accompagner, pas de sanctionner. Sinon, les usages disparaissent du recensement et continuent en silence.</li>
<li><strong>Combiner questionnaire et entretiens.</strong> Un questionnaire court donne une vue d'ensemble ; un échange par équipe fait remonter ce qu'un formulaire ne dit pas.</li>
<li><strong>Interroger aussi le service informatique.</strong> Il sait quelles fonctions IA sont déjà activées dans les logiciels de l'entreprise, parfois sans que personne ne l'ait demandé.</li>
</ul>
<h2>Classer ce que l'on a trouvé</h2>
<p>Un tableau suffit : une ligne par usage, avec le service, l'outil, la tâche, les informations transmises et la fréquence. Ajoutez l'utilité, telle que l'équipe la décrit, et le niveau de risque, qui dépend surtout des informations en jeu et de ce que l'usage engage, comme un envoi à un client ou une décision concernant une personne. Trois cas apparaissent :</p>
<ul>
<li><strong>Les usages à généraliser.</strong> Utiles, sans donnée sensible, faciles à partager : ils alimentent la formation et la bibliothèque de consignes de l'équipe.</li>
<li><strong>Les usages à encadrer.</strong> Utiles, mais pratiqués avec des informations qui ne devraient pas sortir de l'entreprise ou dans un outil non validé : fournissez un outil autorisé et une règle claire, sans interdire la tâche.</li>
<li><strong>Les usages à arrêter.</strong> Décisions sur des personnes, données qui ne doivent pas circuler : ils attendent qu'un cadre soit défini avec les personnes compétentes.</li>
</ul>
<h2>Ce que l'on en fait ensuite</h2>
<p>Le recensement n'a d'intérêt que s'il sert à décider. Il nourrit la <a href="/ressources/charte-usage-ia-entreprise/">charte d'usage de l'IA</a>, qui peut alors citer des exemples tirés de l'entreprise plutôt que des principes généraux. Il indique quelles équipes former en priorité et sur quels cas. Il éclaire le choix des outils : si plusieurs services utilisent déjà un assistant pour les mêmes tâches, un compte professionnel commun mérite d'être étudié. Communiquez les résultats aux équipes : elles ont répondu, elles doivent voir ce qui en découle.</p>
<h2>Le refaire régulièrement</h2>
<p>Les outils changent, les usages aussi. Un recensement complet à intervalle régulier, complété par un point court en réunion d'équipe, garde une image fidèle. Chaque nouvel outil adopté est l'occasion de mettre le tableau à jour.</p>
<p>Un socle commun aide ensuite chacun à utiliser l'IA en connaissance de cause : c'est l'objet de la formation <a href="/acculturation/">Acculturation IA</a>, construite à partir des usages réels de vos équipes.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'vibe-coding-tester-prototype',
    titre: 'Vibe coding : comment tester son prototype ?',
    description:
      "Cas courant, cas limites, données fictives, une correction à la fois : la méthode pour tester un prototype créé en vibe coding avant de le partager.",
    theme: 'Vibe coding',
    lecture: 5,
    date: '2026-12-06',
    module: { href: '/vibe-coding/', nom: 'la formation Vibe coding' },
    corps: `
<p>Pour tester un prototype créé en vibe coding, préparez vos cas d'essai avant de regarder le résultat : le cas courant, les cas limites et les erreurs de saisie. Jouez-les avec des données fictives, notez ce que vous observez et demandez les corrections une à la fois, en rejouant l'ensemble après chaque changement. Un prototype qui passe ces essais peut être montré ; il n'est pas prêt à être déployé.</p>
<h2>Pourquoi tester soi-même</h2>
<p>L'IA qui a produit l'outil annonce volontiers qu'il fonctionne. Elle a souvent raison pour le parcours principal, celui que vous avez décrit, et beaucoup moins pour ce que vous n'avez pas dit : un champ laissé vide, une date incohérente. Le code généré peut contenir des erreurs que seul l'usage révèle. Et personne ne connaît mieux que vous ce que l'outil doit faire, puisque c'est vous qui avez décrit le besoin, comme expliqué dans <a href="/ressources/vibe-coding-decrire-son-outil/">Vibe coding : comment décrire son outil à l'IA ?</a>.</p>
<h2>Préparer ses cas d'essai</h2>
<p>Écrivez la liste avant d'ouvrir le prototype : on juge mieux ce que l'on a décidé d'avance. Pour chaque fonction, prévoyez :</p>
<ul>
<li><strong>Le cas courant.</strong> L'utilisation normale, du début à la fin du parcours.</li>
<li><strong>Les champs vides.</strong> Que se passe-t-il si une information obligatoire manque ?</li>
<li><strong>Les valeurs incohérentes.</strong> Une date de retour antérieure à la date de sortie, un nombre négatif, un texte dans un champ qui attend un nombre.</li>
<li><strong>Les doublons.</strong> La même demande saisie deux fois, un matériel déjà sorti que l'on tente d'emprunter.</li>
<li><strong>Les volumes.</strong> Cent lignes au lieu de trois, un texte très long.</li>
<li><strong>Les règles annoncées.</strong> Chaque règle de votre description correspond à au moins un essai.</li>
</ul>
<p>Notez pour chaque cas le résultat attendu, sinon on finit par trouver normal ce que l'outil fait.</p>
<h2>Utiliser des données fictives</h2>
<p>Un prototype n'est pas un outil validé par l'entreprise : on ne sait pas toujours où il enregistre ce que l'on y saisit ni qui pourra y accéder. N'y entrez aucune information réelle sur des clients, des salariés ou des fournisseurs. Inventez un petit jeu de données plausible et gardez-le dans un fichier : vous le réutiliserez à chaque série d'essais.</p>
<h2>Décrire ce qui ne va pas</h2>
<p>Quand un essai échoue, la qualité de votre description fait la rapidité de la correction. Donnez trois éléments : ce que vous avez fait, ce que vous avez observé, ce que vous attendiez. « J'ai enregistré un prêt sans date de retour, la ligne a été créée, elle aurait dû être refusée avec un message » se corrige vite. « Ça ne marche pas » conduit à des allers-retours.</p>
<p>Demandez une correction à la fois et, avant la correction, demandez à l'IA d'expliquer d'où vient le problème : si l'explication ne correspond pas à ce que vous observez, le changement risque de passer à côté.</p>
<h2>Rejouer tous les essais après chaque changement</h2>
<p>Une correction peut casser ce qui fonctionnait : on corrige le dernier défaut repéré, et on découvre plus tard qu'une fonction validée la veille ne répond plus. D'où l'intérêt d'une liste écrite et d'un jeu de données fixe : rejouer l'ensemble prend quelques minutes. Certains outils permettent de demander à l'IA d'écrire des vérifications automatiques qui rejouent vos cas ; c'est utile, à condition de relire ce qu'elles vérifient réellement.</p>
<p>Faites aussi essayer l'outil par un collègue qui ne l'a jamais vu, avec une tâche à accomplir plutôt qu'un mode d'emploi. Ce qu'il ne comprend pas seul est un défaut à corriger.</p>
<h2>Ce que ces essais ne couvrent pas</h2>
<p>Vos essais vérifient que l'outil fait ce que vous avez demandé. Ils ne disent rien de sa sécurité, de la protection des données, de sa tenue avec de nombreux utilisateurs ni de sa maintenance. Ces points demandent l'avis d'une personne compétente avant toute mise en service, comme le rappelle <a href="/ressources/vibe-coding-definition/">Vibe coding : définition, usages et limites</a>. Votre liste de cas d'essai lui sera utile : elle décrit ce que l'outil est censé faire.</p>
<p>Décrire un besoin, obtenir un prototype, puis le mettre à l'épreuve avec des cas d'essai préparés fait partie de ce que l'on pratique dans la formation <a href="/vibe-coding/">Vibe coding</a>, à partir d'un besoin tiré de votre activité.</p>`,
  },
  {
    slug: 'automatisation-ia-surveiller-scenarios',
    titre: 'Automatisation IA : comment surveiller ses scénarios ?',
    description:
      "Alertes sur erreur, journal des exécutions, test régulier, responsable nommé : comment savoir qu'une automatisation IA fonctionne encore.",
    theme: 'Automatisation',
    lecture: 5,
    date: '2026-12-07',
    module: { href: '/cerveau-ia/', nom: 'la formation Cerveau IA' },
    corps: `
<p>Pour surveiller une automatisation qui fait appel à l'IA, ne comptez pas sur le silence : un scénario qui ne signale rien n'est pas forcément un scénario qui fonctionne. Prévoyez une alerte à chaque erreur, un test régulier sur un cas connu, une relecture d'échantillon pour l'étape d'IA, et une personne nommée qui reçoit les alertes et sait quoi faire. Sinon, c'est souvent un client qui découvre la panne, plusieurs jours après.</p>
<h2>Pourquoi une automatisation s'arrête sans prévenir</h2>
<p>Un scénario assemble plusieurs outils qui ne vous appartiennent pas. Il suffit qu'un seul change pour que la chaîne casse : une connexion à renouveler, une colonne renommée dans un tableau, un formulaire modifié, un service indisponible quelques heures. Les plateformes comme Make, n8n ou Zapier gardent une trace de ces erreurs dans leur interface, mais encore faut-il que quelqu'un la regarde.</p>
<p>L'étape d'IA ajoute une difficulté : elle peut continuer à répondre tout en répondant mal. Un modèle qui classe les demandes peut se mettre à tout ranger dans la même catégorie après une modification de la consigne. Rien ne tombe en panne au sens technique, et pourtant le résultat n'est plus bon.</p>
<h2>Les trois signaux à mettre en place</h2>
<ul>
<li><strong>L'alerte sur erreur.</strong> Dès qu'une étape échoue, une personne reçoit un message dans l'outil qu'elle consulte déjà : sa messagerie ou le canal de l'équipe.</li>
<li><strong>Le signal d'absence.</strong> Une automatisation déclenchée par un formulaire ou un courriel peut cesser de se déclencher sans produire la moindre erreur. Comparez donc ce qui a été traité à ce qui aurait dû l'être : si le formulaire reçoit des demandes mais que le tableau de suivi ne bouge plus, quelque chose ne va pas.</li>
<li><strong>Le contrôle de qualité.</strong> Pour l'étape d'IA, relisez régulièrement un échantillon de résultats, comme décrit dans <a href="/ressources/automatisation-ia-validation-humaine/">Automatisation et IA : où garder une validation humaine ?</a>. Si les erreurs deviennent plus fréquentes, c'est le signe d'une dérive.</li>
</ul>
<h2>Le test régulier sur un cas connu</h2>
<p>Gardez un cas de test, avec des données fictives, dont vous connaissez le résultat attendu : une fausse demande de devis, un faux courriel de réclamation. Faites-le passer dans le scénario à intervalle fixe, et après toute modification d'un outil, puis comparez le résultat à ce qu'il devrait être. C'est la façon la plus simple de savoir que la chaîne fonctionne encore de bout en bout. Marquez ce cas clairement pour qu'il ne soit pas traité comme une vraie demande.</p>
<h2>Que faire quand une panne survient</h2>
<ol>
<li><strong>Arrêter le scénario</strong> s'il risque de produire des erreurs en série, surtout s'il envoie des messages vers l'extérieur.</li>
<li><strong>Repérer ce qui n'a pas été traité</strong> depuis la panne, à partir de l'historique des exécutions et de la source : formulaire, boîte de réception.</li>
<li><strong>Traiter ces cas à la main</strong> ou les rejouer une fois le scénario réparé, sans en oublier ni en traiter deux fois.</li>
<li><strong>Corriger la cause</strong>, pas seulement le symptôme : si une colonne a été renommée, prévenir ceux qui modifient le tableau.</li>
<li><strong>Noter l'incident</strong> : ce qui s'est passé, comment on l'a vu, ce qui a été fait. Ces notes rendent la panne suivante plus courte.</li>
</ol>
<h2>Une personne responsable, et une fiche par scénario</h2>
<p>Chaque scénario a un responsable nommé, qui reçoit les alertes, fait le test régulier et décide d'arrêter ou de réparer, avec un remplaçant pour les absences. Il tient à jour une fiche par scénario : ce qu'il fait, les outils qu'il relie, les connexions à renouveler et leur échéance, le cas de test, et la procédure à suivre à la main pendant une panne. Cette fiche permet à quelqu'un d'autre de reprendre le scénario quand son créateur change de poste.</p>
<p>Il est plus simple de poser les alertes et le cas de test au moment où l'on construit le scénario, en suivant la méthode de <a href="/ressources/automatiser-taches-ia/">Automatiser ses tâches avec l'IA</a>, que de les ajouter après une première panne.</p>
<p>Connecter ses outils, automatiser un processus complet et encadrer l'ensemble par une supervision et des règles claires fait partie de ce que l'on travaille dans la formation <a href="/cerveau-ia/">Cerveau IA</a>, à partir des processus de votre entreprise.</p>`,
  },
  {
    slug: 'connecter-assistant-ia-outils-precautions',
    titre: 'Connecter une IA à ses outils : quelles précautions ?',
    description:
      "Messagerie, agenda, documents, tableurs : avant de brancher un assistant IA sur ses outils, cinq précautions pour garder la main sur les accès et les actions.",
    theme: 'Assistants IA',
    lecture: 5,
    date: '2026-12-08',
    module: { href: '/bootcamp-claude/', nom: 'le Bootcamp Claude' },
    corps: `
<p>Avant de connecter un assistant IA à votre messagerie, votre agenda, vos documents ou votre tableur, posez-vous trois questions : à quoi lui donnez-vous accès exactement, que peut-il faire sans vous demander, et qui dans l'entreprise a autorisé ce branchement. Donnez le périmètre le plus étroit qui suffit à la tâche, gardez une validation humaine sur toute action irréversible, et notez ce qui est connecté pour pouvoir le retirer.</p>
<h2>Ce que change un connecteur</h2>
<p>Sans connexion, un assistant IA ne voit que ce que vous collez dans la conversation. Une fois relié à un outil, il peut aller chercher lui-même un courriel, un dossier partagé, une feuille de calcul, et parfois agir : envoyer un message, créer un rendez-vous, modifier une cellule. C'est ce qui permet de lui confier une tâche de bout en bout plutôt qu'un simple brouillon.</p>
<p>La contrepartie est double. L'assistant accède à tout ce que la connexion autorise, pas seulement à ce dont la tâche a besoin : un accès à la boîte de réception, c'est aussi les échanges avec les clients, les salariés, le comptable. Et une action faite par l'assistant est faite en votre nom : le destinataire d'un courriel ne voit pas qu'une IA l'a rédigé.</p>
<h2>Cinq précautions avant de brancher</h2>
<ol>
<li><strong>Lire ce que l'autorisation accorde.</strong> L'écran d'autorisation indique si l'accès est en lecture seule ou s'il permet d'écrire, d'envoyer ou de supprimer. La différence entre « consulter l'agenda » et « gérer l'agenda » est exactement celle qui compte.</li>
<li><strong>Donner le périmètre le plus étroit.</strong> Un dossier dédié plutôt que tout l'espace de stockage, un agenda de travail plutôt que l'ensemble des calendriers, une étiquette de messagerie plutôt que toute la boîte.</li>
<li><strong>Utiliser un compte professionnel.</strong> La connexion se fait depuis le compte de l'entreprise, avec l'outil d'IA qu'elle a retenu, jamais depuis un compte personnel. Les règles décrites dans <a href="/ressources/charte-usage-ia-entreprise/">Charte d'usage de l'IA : que doit-elle contenir ?</a> s'appliquent aussi aux connecteurs.</li>
<li><strong>Garder la main sur les actions irréversibles.</strong> Envoyer, supprimer, publier, payer : demandez à l'assistant de préparer et de vous montrer, pas d'exécuter. La façon de fixer ces limites dans le brief est détaillée dans <a href="/ressources/deleguer-tache-agent-ia/">Déléguer une tâche à un agent IA : comment la briefer ?</a>.</li>
<li><strong>Penser aux données des autres.</strong> Une boîte de réception ou un dossier partagé contient des informations sur des clients, des salariés, des fournisseurs, qui n'ont pas choisi qu'un outil d'IA les lise. Avant de connecter une telle source, vérifiez avec la personne qui suit le RGPD dans votre entreprise ce que l'outil retenu fait de ces données.</li>
</ol>
<h2>Un exemple de périmètre bien posé</h2>
<p>Une assistante de direction veut un point hebdomadaire sur les demandes reçues. Plutôt que d'ouvrir toute la messagerie, elle applique une étiquette « demandes » aux courriels concernés, connecte l'assistant à cette étiquette seulement, en lecture, et lui demande un tableau récapitulatif qu'elle relit. Les réponses, elle les envoie elle-même à partir des brouillons proposés.</p>
<h2>Tenir à jour ce qui est connecté</h2>
<ul>
<li><strong>Noter chaque connexion</strong> : quel outil, quel compte, quel périmètre, quel droit, pour quelle tâche. Une simple liste suffit, tenue par le <a href="/ressources/referent-ia-entreprise-role/">référent IA</a> s'il en existe un.</li>
<li><strong>Revoir les autorisations régulièrement</strong> : les outils comme les assistants permettent de consulter les applications connectées et de retirer celles qui ne servent plus.</li>
<li><strong>Retirer les accès au départ d'un collaborateur</strong>, comme pour tout autre outil, et quand une tâche n'est plus confiée à l'assistant.</li>
<li><strong>Prévoir le cas d'une erreur</strong> : savoir où retrouver l'historique des actions et comment revenir en arrière si un message est parti ou un fichier a été modifié.</li>
</ul>
<h2>Commencer petit</h2>
<p>Connectez d'abord une seule source, en lecture, pour une tâche précise dont vous pouvez vérifier le résultat. Quand le fonctionnement vous convient, élargissez à une seconde source ou à des actions encadrées.</p>
<p>Connecter un assistant à ses outils, lui confier une tâche longue et sécuriser ses accès font partie de ce que l'on pratique dans le <a href="/bootcamp-claude/">Bootcamp Claude</a>, comme dans le <a href="/bootcamp-chatgpt/">Bootcamp ChatGPT</a>, à partir de vos outils et de vos tâches réelles.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'ia-immobilier-agence-usages',
    titre: 'IA et immobilier : quels usages pour une agence ?',
    description:
      "Annonces, réponses aux demandes, comptes rendus de visite, suivi des vendeurs : les usages utiles de l'IA dans une agence immobilière et les limites à garder.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-12-10',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Dans une agence immobilière, l'IA générative aide surtout à écrire : une annonce à partir de notes de visite, une réponse à une demande d'acquéreur, un compte rendu pour le vendeur, une explication d'étape pour un client qui découvre la démarche. Elle ne connaît ni le bien, ni le marché local, ni les règles de la profession : les caractéristiques, les prix et les mentions obligatoires restent vérifiés par le négociateur.</p>
<h2>Ce que l'IA fait bien, ce qui reste le métier de l'agent</h2>
<p>Un assistant IA est à l'aise avec le texte : structurer des notes, adapter un ton, résumer un échange, reformuler une explication technique. Il ne visite pas le bien et ne sait que ce que vous lui transmettez. Laissé sans cadre, il a tendance à embellir : une vue « dégagée », un quartier « recherché », un état « impeccable ». Dans une annonce, une formulation flatteuse mais inexacte crée une déception à la visite.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Rédiger une annonce.</strong> À partir de vos notes de visite, obtenir un texte clair et structuré, pièce par pièce, que vous relisez ensuite point par point.</li>
<li><strong>Décliner une annonce.</strong> Une version longue pour le site de l'agence, une version courte pour une publication, un texte de vitrine.</li>
<li><strong>Répondre aux demandes entrantes.</strong> Préparer un brouillon de réponse à un acquéreur ou à un locataire potentiel : accusé de réception, informations disponibles, proposition de créneaux de visite.</li>
<li><strong>Rendre compte au vendeur.</strong> Transformer vos notes après une série de visites en un compte rendu régulier : nombre de visites, retours des visiteurs, points à discuter.</li>
<li><strong>Expliquer les étapes d'une vente ou d'une location.</strong> Préparer un document simple pour un client qui achète pour la première fois, à faire relire par la personne compétente de l'agence.</li>
<li><strong>Préparer un rendez-vous d'estimation.</strong> Lister les questions à poser au propriétaire et les documents à lui demander, selon le type de bien.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je suis négociateur dans une agence immobilière. Voici mes notes de visite pour un appartement : [surface, pièces, étage, état, équipements, sans adresse ni nom du propriétaire]. Rédige une annonce de douze lignes au plus, au ton sobre et précis. Utilise uniquement les informations de mes notes : n'ajoute aucun qualificatif sur la vue, le quartier ou l'état que je n'ai pas indiqué. N'écris ni prix ni mention réglementaire, je les ajouterai moi-même. Signale ce qui manque dans mes notes pour une annonce complète. »</p>
<p>La consigne fixe deux limites : l'assistant met en forme sans rien inventer, et les obligations de l'agence restent l'affaire du négociateur.</p>
<h2>Les règles à garder</h2>
<ul>
<li><strong>Vérifier chaque caractéristique.</strong> Surface, nombre de pièces, étage, charges, équipements : relisez l'annonce en la comparant à votre dossier. Les contrôles utiles sont détaillés dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</li>
<li><strong>Ne pas confier à l'IA les mentions obligatoires.</strong> Ce qu'une annonce, un mandat ou un bail doit comporter se vérifie auprès de votre fédération professionnelle, de votre service juridique ou de votre conseil, pas dans la réponse d'un assistant.</li>
<li><strong>Protéger les informations des clients.</strong> Noms, coordonnées, situation familiale ou financière des vendeurs, acquéreurs et locataires ne vont pas dans un outil non autorisé par l'agence. La méthode pour <a href="/ressources/anonymiser-document-avant-ia/">anonymiser un document avant de le confier à l'IA</a> s'applique bien aux notes de visite et aux dossiers.</li>
<li><strong>Garder les décisions sur les personnes.</strong> Le choix d'un locataire ou d'un acquéreur, ou l'appréciation d'un dossier, ne se délègue pas à un assistant IA.</li>
<li><strong>Ne pas présenter un visuel retouché comme réel.</strong> Si une image a été modifiée ou générée, l'acquéreur doit pouvoir le savoir.</li>
</ul>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir une tâche d'écriture fréquente</strong>, par exemple les annonces ou les comptes rendus aux vendeurs.</li>
<li><strong>Rassembler deux ou trois textes de l'agence</strong> dont le ton convient, pour les donner en exemple.</li>
<li><strong>Tester sur un bien déjà vendu</strong> et comparer le résultat avec l'annonce publiée à l'époque.</li>
<li><strong>Partager la consigne qui fonctionne</strong> avec l'équipe, accompagnée des points à vérifier.</li>
</ol>
<p>Ces usages se travaillent à partir des documents et des situations de votre agence dans la formation <a href="/metiers/">IA &amp; Métiers</a>, dont le programme est construit sur mesure.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'ameliorer-reponse-ia-decevante',
    titre: "Réponse d'IA décevante : comment l'améliorer ?",
    description:
      "Trouver ce qui manquait, demander une correction précise, changer un point à la fois, repartir de zéro : la méthode pour améliorer une réponse d'IA.",
    theme: 'Acculturation IA',
    lecture: 5,
    date: '2026-12-11',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Quand une réponse d'IA déçoit, ne reposez pas la même question avec d'autres mots : cherchez d'abord ce qui manquait à la consigne (le contexte, l'objectif, la matière ou le format), puis demandez une correction précise, un point à la fois. Si l'échange tourne en rond, repartez d'une nouvelle conversation avec une consigne complète.</p>
<h2>Commencer par un diagnostic</h2>
<p>Une réponse décevante a souvent une cause que l'on retrouve dans la demande. Avant de relancer, regardez ce qui ne va pas :</p>
<ul>
<li><strong>Elle est hors sujet.</strong> L'objectif n'était pas assez clair : l'assistant a répondu à une autre question que la vôtre.</li>
<li><strong>Elle est générique.</strong> Il manquait le contexte ou la matière : sans vos notes, vos chiffres ou votre situation, l'assistant comble avec des généralités.</li>
<li><strong>Elle n'a pas la bonne forme.</strong> Trop longue, trop formelle, mal structurée : le format attendu n'était pas indiqué.</li>
<li><strong>Elle contient des erreurs.</strong> Le problème est alors différent : il faut vérifier et corriger, pas seulement reformuler.</li>
</ul>
<p>Ces cas correspondent aux quatre éléments décrits dans <a href="/ressources/rediger-un-bon-prompt/">Comment rédiger un bon prompt</a>. Le diagnostic indique donc ce qu'il faut ajouter.</p>
<h2>Demander une correction précise</h2>
<p>« Ce n'est pas ça » ou « Refais » laissent l'assistant deviner ce qui ne convient pas. Une relance utile dit ce qu'il faut changer et ce qu'il faut garder :</p>
<ul>
<li><strong>Nommer le problème.</strong> « Le deuxième paragraphe répète le premier, supprime-le. »</li>
<li><strong>Apporter ce qui manquait.</strong> « Le destinataire est un client mécontent qui attend une réponse depuis trois semaines, pas un prospect. »</li>
<li><strong>Fixer une contrainte vérifiable.</strong> « Huit lignes au plus », « trois points, pas davantage ».</li>
<li><strong>Dire ce qui convient.</strong> « Garde le ton et la conclusion, change seulement l'ordre des arguments. » Sinon, l'assistant risque de tout réécrire et de perdre ce qui était bon.</li>
</ul>
<h2>Un changement à la fois</h2>
<p>Demander en une seule relance de raccourcir, de changer le ton, d'ajouter un exemple et de reformuler la fin rend le résultat difficile à juger : si la nouvelle version ne convient pas, on ne sait pas quelle demande a posé problème. Avancez par étapes, en réglant le fond (le contenu, les arguments) avant la forme (la longueur, le ton, la mise en page).</p>
<h2>Faire travailler l'assistant sur la demande</h2>
<p>Deux relances aident quand on ne sait pas soi-même ce qui manque :</p>
<ul>
<li><strong>Lui demander ses questions.</strong> « Avant de réécrire, pose-moi les questions dont tu as besoin pour faire mieux. » Les questions font souvent apparaître l'information oubliée.</li>
<li><strong>Lui demander plusieurs pistes.</strong> « Propose trois versions courtes, avec des angles différents. » Choisir entre des propositions est plus facile que décrire un résultat que l'on n'a pas encore vu.</li>
</ul>
<p>Quand c'est la forme qui résiste, un exemple du résultat attendu vaut souvent mieux qu'une longue explication : voir <a href="/ressources/donner-exemples-ia-prompt/">Donner des exemples à l'IA</a>.</p>
<h2>Savoir repartir de zéro</h2>
<p>Après de nombreuses relances, une conversation accumule des consignes qui se contredisent parfois, et des éléments de versions abandonnées peuvent réapparaître. Si les réponses tournent en rond, ouvrez une nouvelle conversation avec une consigne complète, qui reprend ce que l'échange vous a appris : le contexte, l'objectif, la matière, le format et les erreurs à éviter. Gardez cette consigne : la prochaine fois, elle vous fera gagner les premiers allers-retours.</p>
<h2>Garder la relecture</h2>
<p>Une version améliorée n'est pas une version vérifiée. En la retravaillant, l'assistant peut avoir supprimé une information juste ou introduit une erreur. Relisez la version finale en la comparant à vos notes, en particulier les chiffres, les noms et les engagements. Diagnostiquer une réponse, relancer l'échange et contrôler le résultat se pratiquent sur des cas réels dans la formation <a href="/acculturation/">Acculturation IA</a>.</p>`,
  },
  {
    slug: 'apres-formation-ia-ancrer-acquis',
    titre: 'Après une formation IA : comment faire durer les acquis ?',
    description:
      "Tâches choisies, temps de pratique, consignes partagées, point d'étape : comment faire en sorte qu'une formation IA change vraiment le travail de l'équipe.",
    theme: 'Conduite du changement',
    lecture: 5,
    date: '2026-12-12',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Pour qu'une formation IA laisse des traces, organisez la suite avant même la dernière séance : chaque participant repart avec une ou deux tâches précises sur lesquelles utiliser l'IA dès la semaine suivante, du temps est prévu pour pratiquer, les consignes qui fonctionnent sont partagées et un point d'étape est fixé quelques semaines plus tard. Sans cette suite, les habitudes d'avant reprennent vite le dessus.</p>
<h2>Pourquoi les acquis s'effacent</h2>
<p>Une formation donne une méthode et de premiers essais réussis. De retour au poste, l'agenda reprend sa place : la tâche urgente se fait à l'ancienne, parce que c'est plus rapide la première fois. Plus le premier usage au poste tarde, plus il est facile de ne jamais s'y mettre. Les obstacles sont souvent très concrets : un accès à l'outil qui manque, une règle d'usage floue, une première réponse décevante et personne à qui poser la question.</p>
<h2>Avant la fin de la formation : un engagement concret</h2>
<p>Demandez à chaque participant de noter, pendant la dernière séance :</p>
<ul>
<li><strong>Une ou deux tâches de sa semaine</strong> sur lesquelles il utilisera l'assistant : un compte rendu, une relance, une synthèse.</li>
<li><strong>La consigne qu'il compte utiliser</strong>, déjà testée pendant la formation.</li>
<li><strong>Ce qui pourrait l'en empêcher</strong> : un accès, une autorisation, un doute sur les informations qu'il peut transmettre.</li>
</ul>
<p>Les obstacles repérés à ce moment se lèvent avant le retour au poste, pas plusieurs semaines plus tard.</p>
<h2>Les premières semaines : pratiquer sur le vrai travail</h2>
<ol>
<li><strong>Vérifier les accès.</strong> Chacun dispose de l'outil autorisé par l'entreprise et sait ce qu'il peut y mettre.</li>
<li><strong>Réserver du temps.</strong> Un nouvel usage est plus lent au début. Un créneau court et régulier pour essayer sur une tâche réelle évite de toujours remettre à plus tard.</li>
<li><strong>S'en tenir aux tâches choisies.</strong> Mieux vaut deux usages installés que dix essayés une seule fois.</li>
<li><strong>Garder la relecture.</strong> Les réflexes de vérification appris en formation s'appliquent dès le premier document qui sort de l'entreprise.</li>
</ol>
<h2>Partager ce qui fonctionne</h2>
<p>Les consignes efficaces trouvées par les uns servent aux autres. Rassemblez-les dans un document commun, rangé par tâche, avec le point à vérifier dans la réponse : la méthode est détaillée dans <a href="/ressources/bibliotheque-prompts-equipe/">Créer une bibliothèque de prompts d'équipe</a>. Quelques minutes en réunion d'équipe pour montrer un essai réussi, ou un échec et la façon dont il a été corrigé, entretiennent l'usage sans demander de longues séances.</p>
<p>Une personne identifiée pour répondre aux questions du quotidien aide aussi à ne pas abandonner au premier blocage, qu'il s'agisse d'une consigne qui ne donne rien ou d'un doute sur ce qu'il est permis de transmettre à l'outil.</p>
<h2>Faire un point quelques semaines après</h2>
<p>Réunissez les participants et posez trois questions simples :</p>
<ul>
<li><strong>Pour quelles tâches utilisez-vous l'IA aujourd'hui ?</strong> Ces usages méritent d'être partagés plus largement.</li>
<li><strong>Qu'avez-vous abandonné, et pourquoi ?</strong> Un usage peu utile se laisse de côté ; un usage bloqué par un accès ou une règle demande une décision.</li>
<li><strong>De quoi auriez-vous besoin pour aller plus loin ?</strong> Un approfondissement, une règle plus claire, un autre outil.</li>
</ul>
<p>Les réponses indiquent ce qu'il faut ajuster, et parfois qu'un complément est utile, par exemple sur les usages propres à un métier ou sur les règles de protection des données.</p>
<h2>Le rôle du manager</h2>
<p>La suite d'une formation dépend beaucoup de l'encadrement. Un manager qui demande comment l'outil a été utilisé, qui accepte qu'un premier essai prenne plus de temps et qui montre ses propres usages, y compris ce qu'il a dû corriger, rend la pratique légitime. Les autres leviers sont décrits dans <a href="/ressources/faire-adopter-ia-equipe/">Faire adopter l'IA par son équipe</a>.</p>
<p>Les exercices les plus faciles à reprendre au poste sont ceux qui portent déjà sur les tâches des participants : c'est le parti pris de la formation <a href="/acculturation/">Acculturation IA</a>, construite à partir des situations de travail de vos équipes.</p>`,
  },
  {
    slug: 'ia-dirigeant-pme-usages',
    titre: 'IA pour un dirigeant de PME : quels usages au quotidien ?',
    description:
      "Préparer une décision, comparer des options, rédiger un message important, se préparer à un échange difficile : les usages de l'IA utiles à un dirigeant.",
    theme: 'IA & Métiers',
    lecture: 5,
    date: '2026-12-18',
    module: { href: '/metiers/', nom: 'la formation IA & Métiers' },
    corps: `
<p>Un dirigeant de PME utilise un assistant IA pour préparer ses décisions, pas pour les prendre à sa place : mettre de l'ordre dans un dossier, comparer des options, rédiger les messages importants et se préparer aux échanges difficiles. L'outil ne connaît ni son marché, ni ses équipes, ni ses comptes, sauf si on les lui fournit. La décision, comme le message qui part sous son nom, reste de la responsabilité du dirigeant.</p>
<h2>Six usages concrets</h2>
<ul>
<li><strong>Préparer une réunion de direction.</strong> À partir de vos notes, obtenir un ordre du jour, la liste des sujets à trancher et les questions à poser à chaque responsable.</li>
<li><strong>Comparer des options.</strong> Demander un tableau pour deux ou trois scénarios (recruter, sous-traiter, reporter un investissement) avec, pour chacun, l'objectif visé, les hypothèses à valider et les risques. Les hypothèses et les chiffres doivent venir de vous.</li>
<li><strong>Tester un raisonnement.</strong> Faire présenter les objections les plus solides à un projet avant de le lancer. Cet exercice révèle souvent un point non vérifié.</li>
<li><strong>Rédiger une communication importante.</strong> Une annonce de changement d'organisation ou un courrier à un partenaire se prépare en quelques versions, que vous corrigez ensuite mot à mot.</li>
<li><strong>Se préparer à un échange difficile.</strong> Décrire la situation sans nom ni détail identifiant, puis demander les formulations possibles et les questions que l'interlocuteur pourrait poser.</li>
<li><strong>Résumer un document long.</strong> Un rapport d'activité ou un contrat fournisseur donne ses points essentiels ; demandez le passage du texte sur lequel chaque point s'appuie pour le vérifier.</li>
</ul>
<h2>Un exemple de consigne</h2>
<p>« Je dirige une PME de services. Je dois décider s'il faut recruter un commercial ou renforcer l'équipe existante. Voici mes notes, sans nom de salarié ni donnée personnelle : [coller les notes]. Présente les deux options dans un tableau : objectif poursuivi, hypothèses à valider, risques, questions restées ouvertes. Ne recommande rien : je veux voir clair avant de décider. »</p>
<p>La consigne donne le contexte, l'objectif et le format, et fixe une limite claire : l'assistant met en forme la réflexion sans trancher.</p>
<h2>Les limites à garder en tête</h2>
<ul>
<li><strong>Des hypothèses qui ne sont pas les vôtres.</strong> Sans vos chiffres, l'assistant travaille sur des suppositions. Demandez-lui de signaler chaque hypothèse qu'il a dû faire.</li>
<li><strong>Des informations sensibles.</strong> Données de salariés ou de clients, conditions de négociation : elles ne vont que dans un outil autorisé par l'entreprise, et seulement si la tâche l'exige. Les <a href="/ressources/ia-rgpd-reflexes-entreprise/">réflexes RGPD avant d'utiliser un assistant IA</a> valent aussi pour le dirigeant.</li>
<li><strong>Le juridique et le financier restent du ressort des spécialistes.</strong> L'assistant peut expliquer une notion ou formuler une question pour votre expert-comptable ou votre avocat, pas remplacer leur avis.</li>
<li><strong>Une analyse convaincante n'est pas forcément exacte.</strong> Les contrôles décrits dans <a href="/ressources/verifier-reponse-ia/">comment vérifier une réponse d'IA</a> s'appliquent aussi aux raisonnements.</li>
</ul>
<h2>Ce qui reste la décision du dirigeant</h2>
<p>Trois éléments ne se délèguent pas à un assistant : choisir les critères de la décision, la porter devant l'équipe et les partenaires, et connaître la réalité de l'entreprise. Un message rédigé avec l'aide de l'IA doit aussi ressembler à celui qui le signe. Relisez-le à voix haute et retirez les formules qui ne vous ressemblent pas.</p>
<h2>Par où commencer</h2>
<ol>
<li><strong>Choisir un usage récurrent sans donnée sensible</strong>, par exemple la préparation des réunions de direction.</li>
<li><strong>Tester sur une décision passée</strong> dont vous connaissez l'issue, pour voir ce que l'outil aurait fait ressortir.</li>
<li><strong>Garder les consignes qui fonctionnent</strong> dans un fichier que vous reprendrez à chaque occasion.</li>
<li><strong>Partager ensuite la méthode avec vos responsables</strong>, une fois les règles de l'entreprise claires.</li>
</ol>
<p>Pour organiser ces usages à l'échelle de l'équipe, voir <a href="/ressources/recenser-usages-ia-entreprise/">comment recenser les usages de l'IA en entreprise</a>. Les usages par fonction sont travaillés dans la formation <a href="/metiers/">IA &amp; Métiers</a>, à partir de votre activité.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'taches-repetitives-confier-ia',
    titre: "Tâches répétitives : lesquelles confier à l'IA ?",
    description:
      "Relevé d'une semaine, cinq questions de tri, trois familles de tâches : la méthode pour repérer les tâches répétitives à confier à l'IA dans une PME.",
    theme: 'Automatisation',
    lecture: 5,
    date: '2026-12-19',
    module: { href: '/cerveau-ia/', nom: 'la formation Cerveau IA' },
    corps: `
<p>Pour repérer les tâches répétitives à confier à l'IA, tenez pendant une ou deux semaines un relevé simple de ce que chacun fait et refait : la tâche, sa fréquence, le temps qu'elle prend et les informations qu'elle manipule. Retenez ensuite celles qui reviennent souvent, suivent toujours les mêmes règles et donnent un résultat facile à vérifier. Celles qui demandent un jugement, concernent une personne ou engagent l'entreprise restent à l'humain, même si l'IA peut aider à les préparer.</p>
<h2>Tenir un relevé pendant une à deux semaines</h2>
<p>Les tâches répétitives sont rarement visibles : elles prennent quelques minutes, plusieurs fois par jour, et personne ne les compte. Demandez à chacun de noter, au fil de la journée, les tâches qu'il a l'impression d'avoir déjà faites la veille. Un tableau partagé à cinq colonnes suffit :</p>
<ul>
<li><strong>La tâche</strong>, en une phrase : « reporter les demandes du formulaire dans le tableau de suivi ».</li>
<li><strong>La fréquence</strong> : plusieurs fois par jour, chaque semaine, chaque mois.</li>
<li><strong>Le temps</strong> passé à chaque fois, même approximatif.</li>
<li><strong>Les outils</strong> traversés : messagerie, tableur, logiciel de gestion.</li>
<li><strong>Les informations</strong> manipulées, en particulier les données de clients ou de salariés.</li>
</ul>
<p>Précisez que le relevé sert à alléger le travail, pas à le mesurer : une équipe qui se sent surveillée note moins, ou autrement. La démarche rejoint celle du <a href="/ressources/recenser-usages-ia-entreprise/">recensement des usages de l'IA en entreprise</a> : comprendre d'abord, décider ensuite.</p>
<h2>Cinq questions pour trier</h2>
<p>Passez ensuite chaque ligne au crible de cinq questions. Plus la tâche obtient de « oui », plus elle est candidate.</p>
<ol>
<li><strong>Revient-elle souvent ?</strong> Une tâche quotidienne de cinq minutes, répétée dans toute l'équipe, pèse plus qu'une tâche mensuelle d'une heure.</li>
<li><strong>Suit-elle toujours les mêmes règles ?</strong> Si vous pouvez l'expliquer à un nouveau collègue en quelques phrases, une IA ou un scénario peut suivre les mêmes consignes. Si « ça dépend » revient à chaque étape, la tâche demande un jugement.</li>
<li><strong>Le résultat se vérifie-t-il facilement ?</strong> Une ligne ajoutée dans un tableau ou un courriel classé : l'erreur se voit et se corrige. Une synthèse qui sert à décider, beaucoup moins vite.</li>
<li><strong>Les informations peuvent-elles sortir de l'outil habituel ?</strong> Des données personnelles ou confidentielles limitent le choix des outils, et excluent la tâche tant qu'un outil autorisé par l'entreprise n'est pas en place.</li>
<li><strong>Une erreur coûterait-elle cher ?</strong> Un envoi à un client, un paiement, une décision sur une personne : l'IA peut préparer l'étape, mais une personne valide avant qu'elle ne s'exécute.</li>
</ol>
<h2>Trois familles de tâches</h2>
<ul>
<li><strong>À confier à un assistant, à la demande.</strong> Les tâches de rédaction ou de mise en forme qui changent un peu à chaque fois : un compte rendu, une relance, une réponse à une question fréquente. Une bonne consigne, partagée avec l'équipe, suffit souvent.</li>
<li><strong>À automatiser dans un scénario.</strong> Les enchaînements identiques entre plusieurs outils, déclenchés par un événement : un formulaire reçu, un courriel qui arrive, une échéance qui approche. C'est le domaine des plateformes d'automatisation, présentées dans <a href="/ressources/automatiser-taches-ia/">Automatiser ses tâches avec l'IA</a>.</li>
<li><strong>À garder, ou à repenser.</strong> Les tâches qui demandent un jugement, concernent une personne ou engagent l'entreprise. Certaines méritent une autre question : faut-il vraiment les faire ? Un rapport que personne ne lit se supprime, il ne s'automatise pas.</li>
</ul>
<h2>Choisir la première tâche</h2>
<p>Ne commencez pas par la tâche qui ferait gagner le plus de temps, mais par celle qui réunit un gain visible, des règles simples et un faible risque d'erreur. Un premier succès donne confiance à l'équipe ; un échec sur un cas complexe décourage pour longtemps. Décrivez la tâche retenue étape par étape, telle qu'elle est faite aujourd'hui, avant de toucher à un outil : cette description servira de cahier des charges et de base pour les tests.</p>
<p>Les tâches répétitives se déplacent : une automatisation en fait disparaître une et en crée parfois une autre, comme la relecture de ses résultats. Une question en réunion d'équipe, « qu'avez-vous refait cette semaine ? », garde la liste à jour. Inventorier ce qui se répète, mesurer le temps récupérable et prioriser par gain et faisabilité est la première étape de la formation <a href="/cerveau-ia/">Cerveau IA</a>, qui part des processus réels de votre entreprise.</p>`,
  },
  {
    slug: 'formation-ia-qui-former-en-premier',
    titre: 'Formation IA : qui former en premier dans une PME ?',
    description:
      "Tâches qui s'y prêtent, envie d'essayer, position de relais : comment composer la première vague d'une formation IA en PME, puis former les autres.",
    theme: 'Choisir sa formation',
    lecture: 5,
    date: '2026-12-20',
    module: { href: '/acculturation/', nom: 'la formation Acculturation IA' },
    corps: `
<p>Dans une PME, on ne forme pas tout le monde à l'IA en même temps ni de la même façon. Commencez par quelques personnes dont le travail contient déjà des tâches qu'un assistant IA peut alléger, qui ont envie d'essayer et que leurs collègues écoutent : elles deviendront les relais du reste de l'équipe. Le dirigeant et les managers suivent une initiation au même moment, pour comprendre ce qu'ils autorisent et fixer les règles. Les autres équipes suivent ensuite, métier par métier, à partir des usages que la première vague aura fait apparaître.</p>
<h2>Pourquoi l'ordre compte</h2>
<p>Former toute l'entreprise d'un coup paraît équitable, mais donne souvent une session trop générale : le comptable, la commerciale et le technicien n'ont ni les mêmes tâches ni le même point de départ. À l'inverse, former une seule personne ne change rien au collectif : elle revient à son poste sans interlocuteur. Entre les deux, une première vague bien choisie permet de tester les usages sur le vrai travail, de poser les règles et de préparer les sessions suivantes avec des exemples tirés de l'entreprise.</p>
<h2>Trois critères pour composer la première vague</h2>
<ul>
<li><strong>Des tâches qui s'y prêtent.</strong> Rédaction, synthèse, réponses à des demandes récurrentes, préparation de documents : les postes qui en contiennent beaucoup verront un effet rapide.</li>
<li><strong>L'envie d'essayer.</strong> Une personne curieuse, qui a déjà testé un assistant IA de son côté, progresse vite et entraîne les autres. Inutile de commencer par les plus réticents : ils viendront en voyant des résultats chez leurs collègues.</li>
<li><strong>Une position de relais.</strong> Quelqu'un que l'on consulte naturellement dans l'équipe, quel que soit son titre. C'est souvent dans cette première vague que l'on trouve le futur <a href="/ressources/referent-ia-entreprise-role/">référent IA de l'entreprise</a>.</li>
</ul>
<h2>Le dirigeant et les managers : en même temps, pas après</h2>
<p>Il est tentant de former « les équipes » et de laisser la direction en retrait. Ce sont pourtant les managers qui autorisent ou non les usages, qui décident du temps laissé à la pratique et qui répondent aux inquiétudes. S'ils ne savent pas ce qu'un assistant IA fait bien et fait mal, ils encadrent à l'aveugle. Une initiation courte leur suffit souvent, si elle aborde les règles à fixer (données personnelles, confidentialité, relecture) et les questions que l'équipe va leur poser.</p>
<h2>Les vagues suivantes : par métier</h2>
<p>Une fois la première vague revenue à son poste depuis quelques semaines, vous disposez de ce qui manquait au départ : des exemples réels, des consignes qui fonctionnent et des règles éprouvées. Les sessions suivantes peuvent alors être organisées par métier ou par service, avec des cas pratiques tirés de votre activité plutôt que d'exemples génériques.</p>
<p>Les personnes qui manipulent peu de texte ou de données au quotidien reçoivent une sensibilisation courte : comprendre ce que leurs collègues utilisent, connaître les règles de l'entreprise, signaler une idée d'usage.</p>
<h2>Les erreurs à éviter</h2>
<ul>
<li><strong>Former seulement les volontaires, sans suite.</strong> La première vague est un point de départ. Si rien n'est prévu pour les autres, l'écart se creuse dans l'équipe.</li>
<li><strong>Choisir sur le titre plutôt que sur les tâches.</strong> Une personne à l'accueil a souvent plus d'usages immédiats qu'un responsable dont la journée est faite de réunions.</li>
<li><strong>Former sans règles.</strong> Si la charte d'usage n'existe pas encore, la première vague est le bon moment pour la rédiger avec les personnes concernées.</li>
<li><strong>Oublier le temps de pratique.</strong> Une personne formée qui retrouve un agenda plein n'applique rien. Prévoyez des créneaux dans les semaines qui suivent.</li>
</ul>
<h2>Une séquence type pour une PME</h2>
<ol>
<li><strong>Recenser</strong> les usages existants et les tâches qui s'y prêtent.</li>
<li><strong>Former la direction et les managers</strong> à ce qu'il faut autoriser, encadrer et vérifier.</li>
<li><strong>Former une première vague</strong> de quelques volontaires issus de métiers différents.</li>
<li><strong>Recueillir</strong>, après quelques semaines, les usages qui ont pris, les consignes utiles et les difficultés.</li>
<li><strong>Former les équipes par métier</strong> avec ces exemples, puis sensibiliser le reste de l'entreprise.</li>
</ol>
<p>Le programme de chaque vague se choisit avec les <a href="/ressources/choisir-formation-ia-entreprise/">critères pour comparer les formations IA</a>. Pour la direction comme pour une première vague, la formation <a href="/acculturation/">Acculturation IA</a> est le point d'entrée habituel : elle ne demande aucun prérequis et se construit à partir de vos situations de travail.</p>`,
  },
  {
    slug: 'transcrire-reunion-ia-precautions',
    titre: "Transcrire une réunion avec l'IA : quelles précautions ?",
    description:
      "Accord des participants, outil autorisé, réunions à exclure, relecture du compte rendu : les précautions avant de transcrire une réunion avec un outil d'IA.",
    theme: 'RGPD & réglementation',
    lecture: 5,
    date: '2026-12-21',
    module: { href: '/rgpd-reglementation/', nom: 'la formation RGPD & réglementation' },
    corps: `
<p>Avant de faire enregistrer et transcrire une réunion par un outil d'IA, prévenez les participants et assurez-vous de leur accord, utilisez un outil autorisé par l'entreprise, décidez à l'avance qui pourra lire la transcription et combien de temps elle sera conservée, puis relisez le compte rendu produit avant de le diffuser. Certaines réunions, comme un entretien individuel ou un échange couvert par une clause de confidentialité, se passent de transcription automatique.</p>
<h2>Ce que fait un outil de transcription</h2>
<p>Ces outils enregistrent le son d'une réunion, le convertissent en texte, puis proposent souvent un résumé, la liste des décisions et les actions à mener. Le gain est réel : un premier compte rendu est disponible dès la fin de la réunion.</p>
<p>La contrepartie l'est aussi. La voix de chacun, ses propos, son nom et parfois son image sont transmis à l'éditeur de l'outil et traités sur ses serveurs. Il s'agit de données personnelles, et souvent d'informations confidentielles sur l'entreprise, ses clients ou ses salariés.</p>
<h2>Prévenir les participants et obtenir leur accord</h2>
<p>Personne ne doit découvrir après coup que la réunion a été enregistrée. Avant de lancer l'outil, dites clairement :</p>
<ul>
<li><strong>Ce qui est enregistré</strong> : le son, la vidéo, le partage d'écran.</li>
<li><strong>Avec quel outil</strong> et dans quel but : produire le compte rendu.</li>
<li><strong>Qui aura accès</strong> à l'enregistrement et à la transcription.</li>
<li><strong>Combien de temps</strong> ils seront conservés, et quand ils seront supprimés.</li>
</ul>
<p>Laissez à chacun la possibilité de s'y opposer, et arrêtez l'enregistrement si quelqu'un le demande. Avec des personnes extérieures à l'entreprise, clients, candidats ou fournisseurs, la demande se fait avant la réunion, par écrit si possible. Le cadre juridique exact dépend des personnes présentes et de la nature des propos : la personne qui suit le RGPD dans votre entreprise vous indiquera l'information à donner et les règles à respecter.</p>
<h2>Choisir l'outil et régler ce qu'il conserve</h2>
<ul>
<li><strong>Un outil validé par l'entreprise</strong>, avec un compte professionnel. La fonction de transcription de l'outil de visioconférence déjà en place est souvent préférable à une application installée par un participant.</li>
<li><strong>Savoir où vont les données.</strong> Où sont stockés l'enregistrement et le texte, s'ils servent à améliorer l'outil, et comment les supprimer.</li>
<li><strong>Désactiver les automatismes</strong> qui enregistrent toutes les réunions ou envoient la transcription à tous les participants sans relecture.</li>
<li><strong>Limiter l'accès</strong> à l'organisateur, qui diffuse ensuite le compte rendu relu plutôt que l'enregistrement.</li>
</ul>
<h2>Les réunions à ne pas transcrire automatiquement</h2>
<p>Certaines réunions n'ont pas vocation à être enregistrées :</p>
<ul>
<li><strong>Les entretiens individuels</strong> : entretien annuel, recadrage, échange sur une situation personnelle ou de santé.</li>
<li><strong>Les réunions couvertes par une clause de confidentialité</strong>, ou qui portent sur des informations qu'un client ou un partenaire vous a confiées.</li>
<li><strong>Les négociations</strong> et les discussions où les participants doivent pouvoir s'exprimer librement.</li>
<li><strong>Les instances dont les règles de compte rendu sont déjà fixées</strong>, par la loi ou par un accord.</li>
</ul>
<p>Pour ces réunions, les notes se prennent à la main. L'IA peut ensuite aider à les mettre en forme, à condition d'en retirer d'abord les noms et les détails qui désignent une personne.</p>
<h2>Relire avant de diffuser</h2>
<p>Une transcription contient des erreurs : noms propres mal orthographiés, chiffres confondus, propos attribués au mauvais interlocuteur. Le résumé peut présenter comme une décision ce qui n'était qu'une hypothèse, ou oublier une réserve. Avant toute diffusion, comparez le compte rendu à vos notes, en commençant par les décisions, les montants, les dates et les noms. Les contrôles décrits dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a> s'appliquent ici. Retirez aussi ce qui n'a pas sa place dans un document qui circule, comme une remarque faite en aparté.</p>
<h2>Fixer une règle d'équipe</h2>
<p>Pour éviter que chacun décide seul, inscrivez quelques lignes sur la transcription dans la <a href="/ressources/charte-usage-ia-entreprise/">charte d'usage de l'IA</a> : l'outil autorisé, la phrase d'annonce à prononcer en début de réunion, les réunions exclues, la durée de conservation des enregistrements et la personne qui veille à leur suppression. Reconnaître une donnée personnelle ou une information confidentielle dans une transcription, et savoir quoi en faire, se travaille sur des cas concrets dans la formation <a href="/rgpd-reglementation/">RGPD &amp; réglementation</a>.</p>
<p class="note">Cet article donne une information générale et ne constitue pas un conseil juridique.</p>`,
  },
  {
    slug: 'analyser-tableau-excel-ia',
    titre: "Analyser un tableau Excel avec l'IA : quelle méthode ?",
    description:
      "Fichier nettoyé, colonnes expliquées, questions précises, totaux recalculés : la méthode pour analyser un tableau Excel avec un assistant IA.",
    theme: 'Assistants IA',
    lecture: 5,
    date: '2026-12-22',
    module: { href: '/bootcamp-copilot/', nom: 'le Bootcamp Copilot' },
    corps: `
<p>Pour analyser un tableau Excel avec un assistant IA, préparez d'abord un fichier propre et sans données personnelles, expliquez ce que contient chaque colonne, puis posez une question précise à la fois. Demandez toujours comment le résultat a été obtenu et recalculez les chiffres importants dans le tableur : l'assistant aide à explorer et à expliquer, il ne garantit pas les calculs.</p>
<h2>Ce que l'IA apporte sur un tableau</h2>
<p>Un assistant IA permet d'interroger un tableau en langage courant, sans connaître la bonne formule. Il est utile pour :</p>
<ul>
<li><strong>Explorer.</strong> Repérer une évolution, un écart entre deux périodes, une valeur inhabituelle.</li>
<li><strong>Regrouper.</strong> Classer des commentaires libres par thème, ou des dépenses par catégorie.</li>
<li><strong>Écrire une formule</strong> ou expliquer celle qu'un collègue a laissée.</li>
<li><strong>Commenter.</strong> Transformer un tableau en quelques phrases claires pour une réunion.</li>
</ul>
<p>Il ne connaît pas, en revanche, l'histoire de vos chiffres : un mois faible à cause d'une fermeture ou une ligne saisie deux fois lui échappent si vous ne les signalez pas.</p>
<h2>Préparer le fichier</h2>
<ol>
<li><strong>Travailler sur une copie</strong>, réduite aux colonnes utiles à la question.</li>
<li><strong>Retirer les données personnelles et confidentielles.</strong> Noms, coordonnées et références client sont rarement nécessaires à l'analyse : voir <a href="/ressources/anonymiser-document-avant-ia/">comment anonymiser un document</a>. Utilisez dans tous les cas un outil autorisé par l'entreprise.</li>
<li><strong>Garder une structure simple.</strong> Une seule ligne de titres, une information par colonne, une ligne par enregistrement, pas de cellules fusionnées ni de sous-totaux au milieu des données.</li>
<li><strong>Harmoniser les valeurs.</strong> Dates au même format, mêmes unités, une seule orthographe par catégorie.</li>
</ol>
<h2>Expliquer les colonnes avant de poser une question</h2>
<p>Un titre comme « Montant » ou « Date » est ambigu : hors taxes ou toutes taxes comprises, date de commande ou de facture ? Quelques lignes d'explication évitent une analyse construite sur un malentendu. Demandez ensuite à l'assistant de décrire le tableau avant de l'analyser : nombre de lignes, période couverte, cellules vides, valeurs surprenantes. Si cette description ne correspond pas à votre fichier, inutile d'aller plus loin.</p>
<h2>Un exemple de consigne</h2>
<p>« Voici les ventes de notre magasin sur douze mois. Une ligne correspond à une vente. “Montant” est en euros hors taxes, “Date” est la date de facture. Le magasin a fermé deux semaines en août. Commence par décrire le fichier et signale les anomalies, sans rien corriger. Présente ensuite, dans un tableau, le total par mois et par famille de produits. Indique les lignes que tu as exclues et la formule Excel qui me permet de retrouver chaque total. »</p>
<p>Avancez ensuite par étapes : une question, une vérification, puis la question suivante.</p>
<h2>Vérifier les résultats</h2>
<ul>
<li><strong>Comparer un total connu.</strong> Le chiffre d'affaires d'un mois que vous avez déjà calculé doit se retrouver à l'identique.</li>
<li><strong>Contrôler le nombre de lignes.</strong> Un fichier long peut n'avoir été lu qu'en partie.</li>
<li><strong>Recalculer dans le tableur</strong> tout chiffre qui sera diffusé ou qui servira à décider.</li>
<li><strong>Tester les formules</strong> sur quelques lignes dont vous connaissez le résultat.</li>
<li><strong>Séparer constat et explication.</strong> « Les ventes baissent en août » se vérifie ; « parce que les clients sont partis » est une hypothèse.</li>
</ul>
<p>Les autres contrôles sont décrits dans <a href="/ressources/verifier-reponse-ia/">Comment vérifier une réponse d'IA</a>.</p>
<h2>Quand s'en tenir au tableur</h2>
<p>Pour un calcul simple ou un tableau refait chaque mois à l'identique, une formule ou un tableau croisé dynamique reste plus sûr : le même fichier donne toujours le même résultat. L'IA peut alors vous aider à construire ce modèle une fois, que vous réutiliserez sans elle.</p>
<p>Travailler sur des tableaux Excel et évaluer la fiabilité d'un résultat font partie du <a href="/bootcamp-copilot/">Bootcamp Copilot</a>, destiné aux équipes équipées de Microsoft 365.</p>`,
  },
];
