# CIVITAS — Site Officiel

> **L'Intelligence Artificielle au service de l'Afrique**

Site vitrine de **CIVITAS**, start-up gabonaise spécialisée dans les solutions d'Intelligence Artificielle, la transformation numérique, l'automatisation des processus et le développement des compétences technologiques en Afrique.

Fondée par **NZILA NGALA Amour Samuel**, CIVITAS a pour mission de démocratiser l'accès à l'IA et d'accompagner la transformation numérique des organisations africaines.

---

## Stack Technique

| Technologie | Usage |
|---|---|
| **Next.js 15** (App Router) | Framework fullstack — routing, SSR, optimisations |
| **TypeScript** | Typage strict sur l'ensemble du projet |
| **Tailwind CSS v4** | Styling utilitaire — design system personnalisé |
| **Lucide React** | Icônes SVG cohérentes et accessibles |
| **Framer Motion** *(optionnel)* | Animations avancées |
| **clsx + tailwind-merge** | Composition de classes CSS robuste |

---

## Architecture du Projet

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── layout.tsx          # Root layout — métadonnées, polices, globals
│   ├── page.tsx            # Page d'accueil — assemblage des sections
│   ├── globals.css         # Variables CSS, animations, scrollbar, polices
│   └── favicon.svg         # Icône CIVITAS
│
├── components/
│   ├── ui/                 # Composants atomiques réutilisables
│   │   ├── Button.tsx      # Bouton multi-variantes (primary / outline / ghost)
│   │   ├── Badge.tsx       # Badge / pill pour les labels de section
│   │   └── SectionHeading.tsx  # Titre de section standardisé
│   │
│   ├── layout/             # Composants structurels
│   │   ├── Navbar.tsx      # Navigation fixe avec scroll-spy et menu mobile
│   │   └── Footer.tsx      # Pied de page
│   │
│   └── sections/           # Sections de la page d'accueil
│       ├── HeroSection.tsx         # Hero pleine page
│       ├── VisionSection.tsx       # Vision & Mission
│       ├── ServicesSection.tsx     # 5 domaines d'intervention
│       ├── ObjectivesSection.tsx   # Objectifs court / long terme
│       ├── ValuesSection.tsx       # 5 valeurs CIVITAS
│       ├── AboutSection.tsx        # Fondateur & histoire de l'entreprise
│       └── ContactSection.tsx      # Formulaire de contact
│
├── hooks/                  # Custom hooks React
│   ├── useScrollSpy.ts     # Détection de section active pour la navbar
│   ├── useInView.ts        # Déclenchement des animations au scroll
│   └── useSmoothScroll.ts  # Navigation fluide entre ancres
│
├── data/                   # Données de contenu centralisées
│   └── index.ts            # Services, valeurs, objectifs, équipe, nav
│
├── types/                  # Types TypeScript
│   └── index.ts            # Interfaces partagées
│
└── lib/                    # Utilitaires
    └── utils.ts            # Fonction cn() — composition de classes CSS
```

---

## Démarrage

### Prérequis

- **Node.js** 20.x ou supérieur
- **npm** 10.x ou supérieur

### Installation

```bash
# Cloner le dépôt
git clone https://github.com/amourgit/Civitas-Site.git
cd Civitas-Site

# Installer les dépendances
npm install

# Lancer en développement
npm run dev
```

L'application est accessible sur [http://localhost:3000](http://localhost:3000).

### Commandes disponibles

```bash
npm run dev      # Serveur de développement (hot reload)
npm run build    # Build de production
npm run start    # Démarrer le build de production
npm run lint     # Linter ESLint
```

---

## Design System

### Palette de couleurs

| Variable | Valeur | Usage |
|---|---|---|
| `slate-950` | `#020617` | Fond principal |
| `slate-900` | `#0f172a` | Fond sections alternées |
| `amber-400` | `#fbbf24` | Couleur d'accent principale |
| `slate-400` | `#94a3b8` | Texte secondaire |

### Typographie

- **Display** : `Syne` (titres, logo, emphases) — caractère fort et africain
- **Corps** : `DM Sans` (texte courant, UI) — lisibilité optimale

---

## Sections

| Section | ID d'ancre | Description |
|---|---|---|
| Hero | `#accueil` | Accroche principale et CTA |
| Vision & Mission | `#vision` | Raison d'être de CIVITAS |
| Services | `#services` | 5 domaines d'intervention |
| Objectifs | `#objectifs` | Court terme (1–3 ans) et long terme (5–15 ans) |
| Valeurs | `#valeurs` | 5 valeurs fondatrices |
| À propos | `#apropos` | Fondateur et histoire |
| Contact | `#contact` | Formulaire de contact |

---

## Déploiement

### Vercel (recommandé)

```bash
# Via Vercel CLI
npx vercel

# Ou connecter le dépôt GitHub directement sur vercel.com
```

### Variables d'environnement

Aucune variable d'environnement requise pour le site vitrine. Pour les fonctionnalités de formulaire de contact, ajouter :

```env
# .env.local
CONTACT_EMAIL=contact@civitas-ai.africa
# Optionnel : clé API pour service d'emailing (Resend, SendGrid, etc.)
RESEND_API_KEY=your_key_here
```

---

## Contribution

Ce projet est la propriété de **CIVITAS** et de son fondateur **NZILA NGALA Amour Samuel**.

---

## À propos de CIVITAS

> *Parce que l'avenir appartient à ceux qui maîtrisent les technologies qui façonnent le monde de demain.*

**CIVITAS** — Innover, Former, Transformer.  
Libreville, Gabon · Présence panafricaine
