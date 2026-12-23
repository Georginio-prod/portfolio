# Portfolio — Komla Etonam Georges EKLOU

![Nuxt](https://img.shields.io/badge/Nuxt-4-00DC82?logo=nuxt.js&logoColor=white)
![Nuxt UI](https://img.shields.io/badge/Nuxt_UI-4-00DC82?logo=nuxt.js&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)
![i18n](https://img.shields.io/badge/i18n-FR%20%2F%20EN-blue)

🔗 **Site en ligne** : <https://georginio.w3frame.com/> (adresse Vercel : <https://portfolio-one-henna-3x9gzzyme5.vercel.app>)
📦 **Code source** : <https://github.com/Georginio-prod/portfolio>

---

## 📌 Présentation

Mon portfolio personnel de développeur Full Stack Web & Web3. Il présente mon parcours,
mes compétences, mes projets phares (professionnels et d'apprentissage), et permet de
télécharger mon CV en français ou en anglais.

Le site est **bilingue (anglais par défaut, français)**, en **mode sombre par défaut**,
et entièrement **rendu côté serveur (SSR)** pour un bon référencement.

## ✨ Fonctionnalités

- **Page d'accueil** en sections : héros, bandeau défilant des outils (logos gris, couleur et nom au survol), projets (réalisations principales, produits en développement, projets d'apprentissage), à propos, parcours, contact.
- **Pages de détail par projet** (`/projects/:id`) : description longue, contexte, stack complète, galerie de captures (desktop + mobile), lien vers la démo.
- **Bilinguisme** avec `@nuxtjs/i18n` : sélecteur de langue, choix mémorisé dans un cookie et **restauré avant le rendu** (aucun « flash » ni erreur d'hydratation).
- **Thème clair / sombre** (Nuxt UI + `colorMode`).
- **Téléchargement du CV** (PDF FR / EN) via un menu déroulant.
- **Animations** sans librairie : éditeur et terminal qui écrivent du code dans le héros, vagues en canvas près du contact, textes qui montent lettre par lettre, cartes projet qui s'empilent au scroll, apparition des contenus (`v-reveal`), transition de l'image entre la carte et la page du projet (View Transitions). Tout est désactivé si le visiteur réduit les animations.
- **Accessibilité** (WCAG 2.2 AA) : navigation complète au clavier, contrastes vérifiés, titres et liens décrits pour les lecteurs d'écran, bouton pour mettre les animations en pause (choix mémorisé), site lisible sans JavaScript.
- **SEO** : balises meta / Open Graph, canonical, `lang` dynamique, `sitemap.xml` et `robots.txt`.

## 🛠️ Stack technique

| Couche | Technologie | Rôle |
|---|---|---|
| Framework | **Nuxt 4** (Vue 3, SSR) | Structure, routing basé sur les fichiers, rendu serveur |
| UI | **Nuxt UI 4** (Tailwind CSS v4 + Reka UI) | Composants, thème, mode sombre |
| i18n | **@nuxtjs/i18n 10** | Traductions FR / EN, stratégie `no_prefix` |
| Langage | **TypeScript** | Typage des composables et des données |
| Scripts | **Python + ReportLab** | Génération des PDF de CV bilingues |
| Hébergement | **Vercel** (+ domaine `georginio.w3frame.com`) | Déploiement continu |

## 📁 Structure du projet

```
portfolio/
├── nuxt.config.ts               # Modules, i18n, colorMode, meta SEO
├── app/
│   ├── app.vue                  # Point d'entrée, titre et description traduits
│   ├── error.vue                # Page d'erreur (404…)
│   ├── app.config.ts            # Thème Nuxt UI (couleurs)
│   ├── assets/css/main.css      # Palette, typographie, boutons, effets d'apparition
│   ├── layouts/default.vue      # Header + footer communs
│   ├── pages/
│   │   ├── index.vue            # Page d'accueil (assemble les sections)
│   │   └── projects/[id].vue    # Page de détail d'un projet
│   ├── components/
│   │   ├── home/                # Sections de l'accueil : Hero, Projects, About, Experience, Contact
│   │   ├── SiteHeader.vue       # Navigation, langue et thème
│   │   ├── CodeWindow.vue       # Fenêtre où du code s'écrit tout seul (héros)
│   │   ├── WaveField.vue        # Vagues animées en canvas (contact)
│   │   ├── KineticText.vue      # Titre animé mot par mot ou lettre par lettre
│   │   ├── ScrubbedText.vue     # Paragraphe qui s'éclaire au scroll
│   │   ├── ToolMarquee.vue      # Bandeau défilant des logos d'outils
│   │   ├── ProjectCard.vue      # Projet principal (carte empilée au scroll)
│   │   ├── ProjectTile.vue      # Autre projet (vignette)
│   │   ├── ProjectCover.vue     # Image d'un projet, avec solution de repli
│   │   ├── ProjectSiteLink.vue  # Lien vers le site d'un projet
│   │   ├── ExternalLink.vue     # Lien qui annonce le nouvel onglet
│   │   ├── MotionToggle.vue     # Pause des animations
│   │   ├── LanguageSwitcher.vue # Bascule FR / EN
│   │   ├── ColorModeToggle.vue  # Bascule clair / sombre
│   │   └── CvDownloadMenu.vue   # Menu de téléchargement du CV
│   ├── composables/
│   │   ├── useProjects.ts       # ⭐ Source unique de la liste des projets
│   │   ├── useMotionPause.ts    # Pause des animations, mémorisée
│   │   ├── useFailedImages.ts   # Images en échec, à ne plus afficher
│   │   └── useScrollFrame.ts, useScrollProgress.ts, usePointerPosition.ts, useTypewriter.ts  # Défilement, pointeur, frappe
│   ├── plugins/
│   │   ├── restore-locale.ts    # Restaure la langue depuis le cookie (SSR + client)
│   │   └── reveal.ts            # Directive v-reveal
│   └── utils/
│       ├── heroCode.ts          # Code affiché dans le héros
│       ├── highlight.ts         # Coloration de ce code
│       ├── tools.ts             # Outils et compétences du bandeau (nom + logo)
│       └── motion.ts            # Aides communes aux animations
├── server/routes/               # sitemap.xml et robots.txt
├── shared/utils/site.ts         # Adresse publique du site (canonical, partage)
├── i18n/locales/{en,fr}.json    # Tous les textes traduits
├── public/
│   ├── cv/                      # CV PDF (FR / EN)
│   ├── projects/                # Captures d'écran des projets
│   ├── logos/                   # Logos des outils (SVG)
│   └── profile.jpg, profile-cutout.webp
└── scripts/generate_cv_assets.py  # Génère les CV PDF
```

### Comment fonctionne la liste des projets ?

`app/composables/useProjects.ts` est la **source unique de vérité** :
- les données « neutres » (URL, icône, groupe, stack, couverture, galerie) sont déclarées une seule fois dans `projectMeta` ;
- les textes (titre, description, statut, contexte) viennent des fichiers de traduction `i18n/locales/*.json` et sont fusionnés par `id`.

La page d'accueil et les pages `/projects/:id` lisent tous les deux ce composable :
**ajouter un projet = 1 entrée dans `projectMeta` + les textes dans `en.json` et `fr.json`.**

## 🚀 Installation & lancement

Prérequis : **Node.js ≥ 20** et **pnpm** (ou npm).

```bash
git clone https://github.com/Georginio-prod/portfolio.git
cd portfolio
pnpm install          # ou npm install
pnpm dev              # http://localhost:3000
```

| Commande | Description |
|---|---|
| `pnpm dev` | Serveur de développement avec rechargement à chaud |
| `pnpm build` | Build de production (SSR) |
| `pnpm preview` | Prévisualise le build |
| `pnpm generate` | Génération statique (SSG) |
| `pnpm typecheck` | Vérification TypeScript |

### Régénérer les CV (optionnel)

```bash
pip install reportlab
python scripts/generate_cv_assets.py
```

## 🎨 Personnalisation

| Quoi | Où |
|---|---|
| Projets (liens, stack, captures) | `app/composables/useProjects.ts` |
| Textes (FR / EN) | `i18n/locales/fr.json`, `i18n/locales/en.json` |
| Outils du bandeau | `app/utils/tools.ts` et `public/logos/` |
| Palette, polices | `app/assets/css/main.css` (et `nuxt.config.ts` pour les polices) |
| Adresse du site | `shared/utils/site.ts` |
| Titre et description SEO | `i18n/locales/*.json` (clé `seo`) |
| Photo de profil | `public/profile-cutout.webp` (site, détourée), `public/profile.jpg` (partage Open Graph) |

## 🌐 Déploiement

Le site est déployé sur **Vercel** : chaque `push` sur `main` déclenche un build Nuxt.
Aucune variable d'environnement n'est nécessaire.

---

## 👤 Auteur

**Komla Etonam Georges EKLOU** (Georginio) — Développeur Full Stack Web & Web3

[![GitHub](https://img.shields.io/badge/GitHub-Georginio--prod-181717?logo=github)](https://github.com/Georginio-prod)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Profil-0A66C2?logo=linkedin)](https://www.linkedin.com/in/komla-etonam-georges-eklou-68518b23b)
[![Portfolio](https://img.shields.io/badge/Portfolio-georginio.w3frame.com-6C63FF)](https://georginio.w3frame.com/)

> 📚 Tous mes projets sont listés et documentés sur mon [profil GitHub](https://github.com/Georginio-prod).
