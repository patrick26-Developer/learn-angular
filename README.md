# Learn Angular — Atelier Angular

> **Apprendre Angular 22 en construisant, comprendre en expliquant, maîtriser sans dépendre de l'IA.**

[![Licence MIT](https://img.shields.io/badge/licence-MIT-success.svg)](./LICENSE)
[![Angular](https://img.shields.io/badge/Angular-22.3-DD0031.svg)](https://angular.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.1-06B6D4.svg)](https://tailwindcss.com)
[![SSR](https://img.shields.io/badge/rendu-SSR_%2B_prerender-6D28D9.svg)](./docs/09-serveur-ssr-configuration.md)

Bienvenue dans **Atelier Angular** : un projet pédagogique open source pour apprendre Angular correctement, avec Tailwind CSS, du premier composant jusqu'à une application complète — page vitrine, inscription, connexion, vérification OTP, mot de passe oublié et réinitialisé, espace connecté, données simulées (mock), UI/UX professionnelle, responsive, accessible et testée.

Le projet est **documentation-first** : aucune fonctionnalité n'est codée avant d'être comprise, spécifiée et documentée.

---

## État du projet

| Élément | Statut |
| --- | --- |
| Dépôt GitHub public | [patrick26-Developer/learn-angular](https://github.com/patrick26-Developer/learn-angular) |
| Licence | [MIT](./LICENSE) |
| Documentation (`docs/`) | ✅ Prête — 15 guides + journal de bord + guides pas à pas de la [Phase 2](./docs/phase-2/README.md) |
| Scaffold Angular 22.3 + Tailwind 4 + SSR | ✅ Généré par Angular CLI |
| Application | 🚧 Phase 2 ✅ — Phase 1 (landing publique prérendue, design tokens, `Button`/`Spinner`, `PublicLayout`) + UI kit complet, layouts `AuthLayout`/`DashboardLayout`, galerie `/design-system`, page 404 avec vrai statut SSR — Phases 3 à 7 à venir, voir la [feuille de route](./docs/11-parcours-apprentissage.md) |
| Qualité | ✅ 23 fichiers de tests / 83 tests Vitest verts, build de production avec 8 routes pré-rendues |

---

## Démarrage rapide

Prérequis : **Node.js 22+** (testé ici avec Node 26), **npm 11+**.

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement (http://localhost:4200)
npm start

# Lancer les tests unitaires (Vitest)
npm test

# Construire la version de production (navigateur + serveur SSR)
npm run build

# Exécuter le serveur SSR après un build (http://localhost:4000)
npm run serve:ssr:learn-angular
```

> Les commandes détaillées, les options de la CLI et le dépannage sont dans
> [docs/02-installation-outils-commandes.md](./docs/02-installation-outils-commandes.md).

---

## Par où commencer ?

1. Lire **[docs/README.md](./docs/README.md)** : la carte complète du savoir et les parcours de lecture.
2. Suivre **[docs/03-architecture-arborescence.md](./docs/03-architecture-arborescence.md)** pour comprendre chaque fichier du dépôt.
3. Ouvrir **[docs/11-parcours-apprentissage.md](./docs/11-parcours-apprentissage.md)** pour la feuille de route en 7 phases.
4. Tenir son **[journal de bord](./docs/JOURNAL.md)** à chaque session.

---

## Ce que nous allons construire

- **Vitrine publique** (`/`) : présentation du projet, sections pédagogiques, CTA, footer.
- **Parcours d'authentification simulé** : inscription, vérification OTP (6 chiffres), connexion, mot de passe oublié, réinitialisation.
- **Espace connecté protégé** (`/dashboard`) : vue d'ensemble, profil, paramètres, activité et progression mock.
- **Design system maison** avec Tailwind CSS 4 : tokens, thème clair/sombre, composants réutilisables et accessibles.
- **Compte de démonstration** (mock) : `demo@atelier-angular.dev` / `Demo1234!`.
- **Qualité** : guards, formulaires typés (Signal Forms), état par signals, SSR/hydration, tests Vitest, responsive, accessibilité WCAG AA.

Tout le cahier des charges est dans **[docs/10-projet-fil-rouge.md](./docs/10-projet-fil-rouge.md)**.

---

## Documentation

| # | Guide | Ce que vous y trouvez |
| --- | --- | --- |
| — | [docs/README.md](./docs/README.md) | Carte du savoir, parcours de lecture, règles d'or |
| 01 | [Comprendre Angular](./docs/01-comprendre-angular.md) | Utilité, marché, comparaison, pourquoi l'apprendre, modèle mental |
| 02 | [Installation, outils, commandes](./docs/02-installation-outils-commandes.md) | CLI, scripts, VS Code, cycle de développement, dépannage |
| 03 | [Architecture & arborescence](./docs/03-architecture-arborescence.md) | Rôle de chaque fichier, fichiers inutiles, architecture cible |
| 04 | [Routage & navigation](./docs/04-routage-navigation.md) | Routage par configuration, lazy loading, guards, routes du projet |
| 05 | [Composants, pages, templates](./docs/05-composants-pages-templates.md) | Créer composants et pages, signals, control flow, cycle de vie |
| 06 | [Tailwind, design system, UI/UX](./docs/06-tailwind-design-system-ui-ux.md) | Tailwind 4, tokens, composants UI, responsive, a11y, dark mode |
| 07 | [Formulaires & auth simulée](./docs/07-formulaires-auth-mock.md) | Signal Forms, validation, flux inscription/OTP/reset |
| 08 | [Services, état, données mock](./docs/08-services-etat-donnees-mock.md) | DI, signals, RxJS, HttpClient, localStorage SSR-safe, mock API |
| 09 | [Serveur, SSR & configuration](./docs/09-serveur-ssr-configuration.md) | SSR, server.ts, tous les fichiers `.json`, tests, déploiement |
| 10 | [Projet fil rouge](./docs/10-projet-fil-rouge.md) | Cahier des charges complet : pages, user stories, données, DoD |
| 11 | [Parcours d'apprentissage](./docs/11-parcours-apprentissage.md) | Feuille de route en 7 phases, exercices, critères de sortie |
| 12 | [Méthode & autonomie face à l'IA](./docs/12-methode-autonomie-humaine-ia.md) | Boucle d'apprentissage, debugging, usage sain de l'IA |
| 13 | [GitHub, licence MIT, open source](./docs/13-github-licence-open-source.md) | Git, commits, branches, PR, CI, publication, licence |
| 14 | [Conventions, qualité, a11y, tests](./docs/14-conventions-qualite-accessibilite-tests.md) | Nommage, style Angular, accessibilité, Vitest, checklist |
| 15 | [Glossaire & ressources](./docs/15-glossaire-ressources.md) | Tous les termes FR/EN, sources officielles, veille |
| — | [Guide de la Phase 2](./docs/phase-2/README.md) | UI kit, layouts, 404, galerie `/design-system`, SSR : 7 guides pas à pas |
| — | [Journal de bord](./docs/JOURNAL.md) | Décisions, avancement, journal quotidien |
| — | [Journaux détaillés](./docs/journal/) | Récits de session des Phases 1 et 2 (erreurs, vocabulaire, prochaine action) |

---

## Licence

Projet distribué sous licence **[MIT](./LICENSE)** — vous pouvez apprendre, copier, modifier, partager et réutiliser librement, à condition de conserver la notice de copyright et la licence.

Fait avec exigence par [patrick26-Developer](https://github.com/patrick26-Developer).
