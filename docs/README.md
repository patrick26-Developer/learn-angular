# Documentation — Learn Angular / Atelier Angular

> **La carte complète pour apprendre Angular 22 avec Tailwind CSS 4, sans se perdre et sans dépendre à 100 % de l'IA.**

Ce dossier `docs/` est le **point d'entrée unique** du projet. Il est écrit pour être lu dans l'ordre par un débutant, parcouru par un développeur intermédiaire, et utilisé comme référence par un expert ou un contributeur.

- **Projet** : Learn Angular — *Atelier Angular* (titre de travail de l'application)
- **Dépôt** : <https://github.com/patrick26-Developer/learn-angular> (public, licence MIT)
- **Stack actuelle** : Angular 22.3 (CLI 22.3.2), TypeScript ~6.0, Tailwind CSS 4.1 via PostCSS, SSR Express 5 (`@angular/ssr`), Vitest 5, Prettier 3.8
- **Environnement de référence** : Node 26.13, npm 11.20, Windows 11
- **Date de départ** : 1er janvier 2027
- **Langue** : documentation en français ; le code, les noms de fichiers et les API restent en anglais (convention de l'écosystème).

---

## 1. La promesse

À la fin du parcours, vous serez capable de :

- expliquer **ce qu'est Angular**, pourquoi il existe et comment il se situe face à React, Vue, Svelte ou Next.js ;
- lire **n'importe quelle arborescence Angular** et savoir à quoi sert chaque fichier ;
- créer des **composants, pages, layouts, services, guards, pipes** avec la CLI et les conventions modernes (standalone, signals, control flow, inject) ;
- maîtriser le **routage par configuration**, le lazy loading, les guards et la lecture des paramètres ;
- construire une **UI professionnelle, responsive et accessible** avec Tailwind CSS 4 et un design system à tokens ;
- gérer des **formulaires typés** (Signal Forms d'Angular 22) et un parcours d'authentification complet **simulé** (inscription, OTP, connexion, mot de passe oublié, réinitialisation) ;
- structurer l'État avec les **signals**, dialoguer avec une **API mock** puis de vraies API, et comprendre le **SSR / prerender / hydration** ;
- lire la configuration (**`angular.json`, `package.json`, `tsconfig*.json`, `.postcssrc.json`, `server.ts`**) sans mystère ;
- **déboguer seul**, lire la documentation officielle, utiliser l'IA comme partenaire et non comme béquille ;
- publier un projet **open source de qualité** (Git, licence MIT, README, CI, déploiement).

---

## 2. Par où commencer ? (3 parcours)

### Parcours A — « Je débute » (~6 à 8 semaines, 1 h/jour)

1. [01 — Comprendre Angular](./01-comprendre-angular.md)
2. [02 — Installation, outils, commandes](./02-installation-outils-commandes.md)
3. [03 — Architecture & arborescence](./03-architecture-arborescence.md)
4. [04 — Routage & navigation](./04-routage-navigation.md)
5. [05 — Composants, pages, templates](./05-composants-pages-templates.md)
6. [06 — Tailwind, design system, UI/UX](./06-tailwind-design-system-ui-ux.md)
7. [11 — Parcours d'apprentissage](./11-parcours-apprentissage.md) ← votre feuille de route
8. [07](./07-formulaires-auth-mock.md) → [08](./08-services-etat-donnees-mock.md) → [09](./09-serveur-ssr-configuration.md) au fil des phases
9. [12 — Méthode & autonomie](./12-methode-autonomie-humaine-ia.md) et [15 — Glossaire](./15-glossaire-ressources.md) en accompagnement permanent

### Parcours B — « Je connais déjà les bases » (2 à 3 semaines)

1. [03 — Architecture cible](./03-architecture-arborescence.md) (sections 5 à 9)
2. [04 — Routage du projet](./04-routage-navigation.md)
3. [07 — Signal Forms & auth](./07-formulaires-auth-mock.md)
4. [08 — Services, état, mock](./08-services-etat-donnees-mock.md)
5. [10 — Cahier des charges](./10-projet-fil-rouge.md)
6. [14 — Conventions & qualité](./14-conventions-qualite-accessibilite-tests.md)
7. [11 — Phase 1 → 7](./11-parcours-apprentissage.md), en sautant ce qui est déjà maîtrisé

### Parcours C — « Expert / contributeur »

1. [03 — Architecture](./03-architecture-arborescence.md) · [09 — SSR & configuration](./09-serveur-ssr-configuration.md) · [13 — GitHub & open source](./13-github-licence-open-source.md) · [14 — Qualité](./14-conventions-qualite-accessibilite-tests.md)
2. Contribuer selon [CONTRIBUTING.md](../CONTRIBUTING.md) et [JOURNAL.md](./JOURNAL.md)

---

## 3. Index complet des documents

| # | Fichier | Rôle | Lire quand ? |
| --- | --- | --- | --- |
| — | [README.md](./README.md) | Carte du savoir, parcours, règles d'or | En premier |
| — | [JOURNAL.md](./JOURNAL.md) | Journal de bord : décisions, état d'avancement, prochaines étapes | À chaque session |
| — | [journal/](./journal/) | Journal quotidien (modèle + entrées datées) | Chaque jour de travail |
| — | [phase-2/](./phase-2/README.md) | Guide complet de la Phase 2 + 7 guides d'étape (UI kit, layouts, 404, galerie, SSR) | Après la Phase 1, ou pour refaire la Phase 2 |
| 01 | [01-comprendre-angular.md](./01-comprendre-angular.md) | Qu'est-ce qu'Angular ? Utilité, marché mondial, comparaison, pourquoi l'apprendre, modèle mental, pièges | Avant de coder |
| 02 | [02-installation-outils-commandes.md](./02-installation-outils-commandes.md) | Prérequis, CLI `ng`, scripts npm, VS Code, DevTools, cycle de développement, dépannage | Avant le premier `ng serve` |
| 03 | [03-architecture-arborescence.md](./03-architecture-arborescence.md) | Arborescence actuelle commentée, rôle de chaque fichier, fichiers inutiles/placeholder, architecture cible, flux de bootstrap | Avant de créer un fichier |
| 04 | [04-routage-navigation.md](./04-routage-navigation.md) | Routage par configuration (pas par fichiers !), outlets, lazy loading, guards, params, routes du projet, SSR routes | Avant de créer une page |
| 05 | [05-composants-pages-templates.md](./05-composants-pages-templates.md) | Anatomie d'un composant, CLI, inputs/outputs, signals, control flow, cycle de vie, pages vs UI, tests de composant | Avant de créer un composant |
| 06 | [06-tailwind-design-system-ui-ux.md](./06-tailwind-design-system-ui-ux.md) | Tailwind v4 dans ce dépôt, tokens, thème sombre, responsive, composants UI, patterns UX, accessibilité, motion | Avant de styler |
| 07 | [07-formulaires-auth-mock.md](./07-formulaires-auth-mock.md) | Signal Forms, validation, machine à états auth, login/register/OTP/forgot/reset, guards, sécurité, scénarios de test | Phase 3–4 |
| 08 | [08-services-etat-donnees-mock.md](./08-services-etat-donnees-mock.md) | DI, services, signals d'état, computed/effect/resource, RxJS, HttpClient, mock API, localStorage SSR-safe, données mock | Phase 4–5 |
| 09 | [09-serveur-ssr-configuration.md](./09-serveur-ssr-configuration.md) | CSR/SSR/prerender/hydration, `server.ts`, `angular.json`, `package.json`, `tsconfig`, `.json`, env, build, tests, déploiement | Phase 5–6 |
| 10 | [10-projet-fil-rouge.md](./10-projet-fil-rouge.md) | Cahier des charges : vision, personas, sitemap, specs page par page, modèle de données, user stories, Definition of Done | Avant la Phase 1 |
| 11 | [11-parcours-apprentissage.md](./11-parcours-apprentissage.md) | Feuille de route en 7 phases : objectifs, livrables, exercices, critères de sortie, banque de questions | Chaque semaine |
| 12 | [12-methode-autonomie-humaine-ia.md](./12-methode-autonomie-humaine-ia.md) | Boucle d'apprentissage, lire les erreurs, debugging, protocole d'usage de l'IA, rituels, preuves d'autonomie | En continu |
| 13 | [13-github-licence-open-source.md](./13-github-licence-open-source.md) | Dépôt public, licence MIT, Git, branches, commits, PR, issues, CI, déploiement, sécurité | Avant le premier commit |
| 14 | [14-conventions-qualite-accessibilite-tests.md](./14-conventions-qualite-accessibilite-tests.md) | Conventions de nommage, style Angular, TypeScript, a11y WCAG, Vitest, perfs, checklist de revue | Avant chaque PR |
| 15 | [15-glossaire-ressources.md](./15-glossaire-ressources.md) | Glossaire FR/EN, ressources officielles fiables, grille pour juger un tutoriel, veille | Dès qu'un mot est flou |

---

## 4. Comment lire ces documents

Chaque guide suit une structure stable :

- 🎯 **Objectif** — ce que vous saurez faire à la fin.
- 🧠 **À retenir** — l'essentiel en quelques phrases.
- ⚠️ **Piège** — les erreurs classiques et comment les éviter.
- 🧪 **À faire** — l'action concrète liée au document.
- 📚 **Sources** — les références officielles.

Les blocs de code dans les docs sont **illustratifs** tant que la phase correspondante n'est pas implémentée. Le code réel sera écrit phase par phase, en suivant [le parcours](./11-parcours-apprentissage.md) et [le cahier des charges](./10-projet-fil-rouge.md). Si un extrait de doc et le code divergent, **le code et la documentation officielle Angular v22 font foi** — et on corrige la doc.

> **État réel du dépôt au 1er janvier 2027** : documentation complète, **Phase 1 — Fondations** et **Phase 2 — Routing avancé, layouts & UI kit** livrées. L'application dispose du design system et du kit UI (`Card`, `Alert`, `Badge`, `Avatar` + `InitialsPipe`, `InputField`, `PasswordInput`, `ProgressBar`, `StatCard`, `Skeleton`, `EmptyState`, en plus de `Button`/`Spinner`), des layouts `PublicLayout`, `AuthLayout` et `DashboardLayout`, de la page 404 avec un vrai statut HTTP 404 en SSR, et de la galerie `/design-system`. Les routes `/auth/login` et `/auth/register` restent des pages provisoires (`ComingSoon`, D-011) et les aperçus de layouts sous `/design-system/preview/**` sont temporaires (D-013) en attendant la Phase 3. Prochaine étape : **Phase 3 — Écrans d'authentification (UI + formulaires)** (voir [JOURNAL.md](./JOURNAL.md) et le [guide de la Phase 2](./phase-2/README.md)).

---

## 5. Les 10 règles d'or du projet

1. **Comprendre avant de copier.** Aucune ligne de code (humaine ou IA) n'entre dans le dépôt sans être comprise et explicable.
2. **La doc officielle d'abord.** `angular.dev` (version v22), `tailwindcss.com`, `vitest.dev`, MDN. Les blogs et vidéos viennent en complément, jamais en première source.
3. **Une notion à la fois.** On ne mélange pas routing + forms + SSR dans un même premier jet. On suit les phases.
4. **Tout est typé.** Pas de `any` sans justification écrite. Les modèles vivent dans `core/models`.
5. **Signals d'abord.** L'état local et partagé s'exprime avec `signal`, `computed`, `input`, `output`, `model`, `resource`. RxJS reste utile pour HTTP et l'interopérabilité.
6. **Les composants restent bêtes.** Les pages orchestrent, les composants `shared/ui` affichent et émettent. La logique métier vit dans les services.
7. **SSR-safe par défaut.** Pas de `window`, `document` ou `localStorage` au niveau module. On passe par `isPlatformBrowser` ou un service dédié.
8. **Accessible et responsive ne sont pas des options.** Chaque écran est vérifié à 375 px, 768 px et 1440 px, au clavier, en clair et en sombre.
9. **Petit commit, message clair, journal tenu.** Chaque session se termine par une entrée dans le journal et un prochain pas explicite.
10. **L'IA est un partenaire, pas un pilote.** Voir [le protocole](./12-methode-autonomie-humaine-ia.md) : d'abord 20 minutes d'effort personnel, puis des indices, pas des solutions toutes faites.

---

## 6. Ce que « maîtriser Angular » veut dire ici

| Niveau | Preuve de maîtrise |
| --- | --- |
| **Débutant solide** | Je crée un composant avec la CLI, je l'affiche via une route, je le style avec Tailwind, je lis une erreur TypeScript et je la corrige. |
| **Intermédiaire** | Je conçois un formulaire validé, un service avec signals, un guard, une route lazy, un composant réutilisable accessible ; j'écris des tests Vitest. |
| **Avancé** | Je choisis entre state local/service/resource, je débogue une erreur d'hydratation, je lis `angular.json` et `server.ts`, j'optimise le bundle, je fais une revue de code exigeante. |
| **Autonome** | Je lis la doc officielle en anglais, je trouve l'information sans IA, je justifie mes choix d'architecture, j'aide quelqu'un d'autre à comprendre. |

---

## 7. Conventions de nommage utilisées dans la documentation

Pour éviter toute ambiguïté, voici les noms fixés (détails et justifications dans [14 — Conventions](./14-conventions-qualite-accessibilite-tests.md)) :

- **Composants / pages / layouts / directives / pipes** : sans suffixe `Component`, `Page`, etc. — `Button` dans `button.ts`, `Login` dans `login.ts`, `AuthLayout` dans `auth-layout.ts`, `InitialsPipe` dans `initials-pipe.ts`. C'est la convention par défaut de la CLI Angular 22.
- **Services** : suffixe `Service` (ex. `AuthService` dans `auth-service.ts`), nommage aligné sur la CLI (`ng g service core/auth/auth-service`).
- **Guards** : fonctions `authGuard`, `guestGuard` dans `auth-guard.ts`, `guest-guard.ts`.
- **Modèles** : interfaces/types dans `core/models/*.ts` (`User`, `Session`, `LearningModule`…).
- **Composants UI** : préfixe de sélecteur `app-` (`<app-button>`), dossier `shared/ui/<nom>/`.
- **Features** : `features/<domaine>/<page>/` (`features/auth/login/login.ts`).
- **Tests** : `*.spec.ts` à côté du fichier testé.

---

## 8. Sources de vérité

- Documentation officielle Angular v22 : <https://angular.dev> (guide, API, style guide, [error encyclopedia](https://angular.dev/errors), [roadmap](https://angular.dev/roadmap))
- Tailwind CSS v4 : <https://tailwindcss.com/docs>
- Vitest : <https://vitest.dev>
- MDN Web Docs (HTML, CSS, ARIA, Web APIs) : <https://developer.mozilla.org>
- web.dev (Core Web Vitals, accessibilité, performance) : <https://web.dev>
- Stack Overflow Developer Survey 2025 : <https://survey.stackoverflow.co/2025/technology>
- Blog officiel Angular : <https://blog.angular.dev>
- Ce dépôt : `docs/`, `JOURNAL.md`, code source.

---

## 9. Prochaine action

> Les Phases 1 et 2 sont terminées : lisez [le journal de la Phase 2](./journal/2027-01-01-phase-2-routing-ui-kit.md) et parcourez les [guides Phase 2](./phase-2/README.md), puis lancez `npm start` pour explorer `/` et `/design-system` (ainsi que les aperçus temporaires des layouts). Ensuite, ouvrez [le journal de bord](./JOURNAL.md) et attaquez la **Phase 3 — Écrans d'authentification (UI + formulaires)** du [parcours](./11-parcours-apprentissage.md).
