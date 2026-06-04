import type { Service, Value, Objective, Stat, NavItem, TeamMember } from "@/types";

export const NAV_ITEMS: NavItem[] = [
  { label: "Accueil", href: "#accueil" },
  { label: "Vision", href: "#vision" },
  { label: "Services", href: "#services" },
  { label: "Objectifs", href: "#objectifs" },
  { label: "Valeurs", href: "#valeurs" },
  { label: "À propos", href: "#apropos" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES: Service[] = [
  {
    id: "ia",
    icon: "Brain",
    title: "Intelligence Artificielle",
    description:
      "Des solutions IA concrètes et adaptées aux réalités africaines — agents intelligents, assistants virtuels, automatisation cognitive.",
    features: [
      "Solutions IA pour entreprises",
      "Agents IA autonomes",
      "Assistants virtuels",
      "Chatbots intelligents",
      "Automatisation assistée par IA",
    ],
  },
  {
    id: "automation",
    icon: "Cog",
    title: "Automatisation des Processus",
    description:
      "Libérez vos équipes des tâches répétitives grâce à des workflows intelligents et une intégration fluide de vos systèmes.",
    features: [
      "Automatisation des tâches répétitives",
      "Workflows intelligents",
      "Intégration de systèmes",
      "Optimisation opérationnelle",
    ],
  },
  {
    id: "dev",
    icon: "Code2",
    title: "Développement Logiciel",
    description:
      "Applications web, mobiles et plateformes SaaS conçues avec les meilleures pratiques du génie logiciel moderne.",
    features: [
      "Applications Web",
      "Applications Mobiles",
      "Plateformes SaaS",
      "API et services numériques",
    ],
  },
  {
    id: "formation",
    icon: "GraduationCap",
    title: "Formation & Accompagnement",
    description:
      "Des programmes sur-mesure pour former les talents africains aux technologies d'aujourd'hui et de demain.",
    features: [
      "Formation à l'IA",
      "Formation aux métiers du numérique",
      "Coaching technologique",
      "Accompagnement des organisations",
    ],
  },
  {
    id: "conseil",
    icon: "LineChart",
    title: "Conseil en Transformation Digitale",
    description:
      "Audit, stratégie et modernisation : nous vous guidons à chaque étape de votre transformation numérique.",
    features: [
      "Audit numérique",
      "Stratégie digitale",
      "Modernisation des processus",
      "Innovation technologique",
    ],
  },
];

export const VALUES: Value[] = [
  {
    id: "innovation",
    icon: "Lightbulb",
    title: "Innovation",
    description:
      "Nous encourageons la créativité et la recherche constante de solutions nouvelles face aux défis africains.",
  },
  {
    id: "excellence",
    icon: "Star",
    title: "Excellence",
    description:
      "Nous visons la qualité et la performance dans chacune de nos réalisations, sans compromis.",
  },
  {
    id: "accessibilite",
    icon: "Globe",
    title: "Accessibilité",
    description:
      "Nous croyons que la technologie doit être accessible au plus grand nombre, partout sur le continent.",
  },
  {
    id: "partage",
    icon: "BookOpen",
    title: "Partage des Connaissances",
    description:
      "Nous considérons la transmission du savoir comme un moteur essentiel du développement africain.",
  },
  {
    id: "impact",
    icon: "Target",
    title: "Impact",
    description:
      "Nous développons des solutions qui répondent à des problématiques concrètes et produisent des résultats mesurables.",
  },
];

export const OBJECTIVES: Objective[] = [
  {
    id: "formation-massive",
    phase: "court",
    title: "Former massivement aux technologies IA",
    description:
      "Développer des programmes accessibles permettant à des milliers d'Africains de découvrir et maîtriser les outils d'Intelligence Artificielle.",
    timeline: "1 – 3 ans",
  },
  {
    id: "communaute",
    phase: "court",
    title: "Créer une communauté technologique active",
    description:
      "Rassembler étudiants, entrepreneurs, professionnels et passionnés du numérique autour d'un même objectif : apprendre, collaborer et innover.",
    timeline: "1 – 3 ans",
  },
  {
    id: "solutions-locales",
    phase: "court",
    title: "Développer des solutions IA locales",
    description:
      "Concevoir des solutions adaptées aux réalités économiques, sociales et culturelles africaines.",
    timeline: "1 – 3 ans",
  },
  {
    id: "pme",
    phase: "court",
    title: "Accompagner les PME et startups",
    description:
      "Permettre aux petites et moyennes entreprises d'utiliser l'IA pour améliorer leur productivité et compétitivité.",
    timeline: "1 – 3 ans",
  },
  {
    id: "reference",
    phase: "long",
    title: "Devenir une référence africaine de l'IA",
    description:
      "Positionner CIVITAS parmi les acteurs majeurs de l'innovation technologique en Afrique.",
    timeline: "5 – 15 ans",
  },
  {
    id: "academie",
    phase: "long",
    title: "Construire une Académie de l'IA",
    description:
      "Créer un centre de formation spécialisé dans les métiers de l'IA, de l'automatisation et du numérique.",
    timeline: "5 – 15 ans",
  },
  {
    id: "panafricain",
    phase: "long",
    title: "Plateformes technologiques panafricaines",
    description:
      "Concevoir des solutions numériques capables de répondre aux besoins des administrations, universités et entreprises à l'échelle continentale.",
    timeline: "5 – 15 ans",
  },
  {
    id: "souverainete",
    phase: "long",
    title: "Souveraineté numérique africaine",
    description:
      "Contribuer à la création de technologies développées par des Africains pour répondre aux défis africains.",
    timeline: "5 – 15 ans",
  },
];

export const STATS: Stat[] = [
  {
    value: "5",
    label: "Domaines d'expertise",
    description: "IA, Automatisation, Dev, Formation, Conseil",
  },
  {
    value: "100%",
    label: "Made in Africa",
    description: "Solutions conçues par des Africains pour l'Afrique",
  },
  {
    value: "∞",
    label: "Ambition continentale",
    description: "Vision panafricaine à 15 ans",
  },
];

export const TEAM: TeamMember[] = [
  {
    name: "NZILA NGALA Amour Samuel",
    role: "Fondateur & Directeur Général",
    bio: "Passionné de technologies numériques, d'innovation et d'éducation, Amour Samuel œuvre depuis plusieurs années dans les domaines du développement logiciel, des réseaux informatiques et de la transformation numérique. Sa vision : contribuer à l'émergence d'une Afrique compétitive, capable de produire ses propres solutions numériques.",
    credentials: [
      "Licence en Réseaux et Télécommunications",
      "Master en Développement Web et Mobile",
    ],
  },
];
