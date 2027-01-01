# 03 — Architecture & arborescence : chaque fichier a un rôle

> 🎯 **Objectif** — Savoir lire l'arborescence du dépôt les yeux fermés : à quoi sert chaque fichier, lesquels sont des placeholders à nettoyer, comment l'application démarre, où créer de nouveaux fichiers, et quelles règles d'architecture nous suivons.

---

## 1. L'arborescence actuelle (état réel au 2027-01-01)

```text
learn-angular/
├── .angular/                     # cache de build Angular (généré, ignoré par Git)
├── .vscode/
│   ├── extensions.json           # extension recommandée : Angular Language Service
│   ├── launch.json               # configs de débogage F5 (ng serve, ng test)
│   └── tasks.json                # tâches VS Code (npm start, npm test)
├── docs/                         # 📚 TOUTE la documentation du projet (ce dossier)
├── node_modules/                 # dépendances npm (généré, ignoré par Git)
├── public/
│   └── favicon.ico               # fichiers servis tels quels à la racine web
├── src/
│   ├── app/
│   │   ├── app.config.server.ts  # providers côté serveur (SSR)
│   │   ├── app.config.ts         # providers côté navigateur (routeur, hydratation…)
│   │   ├── app.css               # styles du composant racine (actuellement vide)
│   │   ├── app.html              # template racine (actuellement placeholder CLI)
│   │   ├── app.routes.server.ts  # stratégies de rendu serveur par route
│   │   ├── app.routes.ts         # définitions des routes (actuellement vide)
│   │   ├── app.spec.ts           # test du composant racine (teste le placeholder)
│   │   └── app.ts                # composant racine App (classe + métadonnées)
│   ├── index.html                # page HTML hôte (<app-root>) + metas
│   ├── main.server.ts            # point d'entrée du bootstrap serveur
│   ├── main.ts                   # point d'entrée du bootstrap navigateur
│   ├── server.ts                 # serveur Express 5 + AngularNodeAppEngine (SSR)
│   └── styles.css                # styles globaux + @import 'tailwindcss'
├── .editorconfig                 # règles d'édition (indentation, fins de ligne)
├── .gitignore                    # fichiers exclus du dépôt Git
├── .postcssrc.json               # plugin PostCSS Tailwind v4
├── .prettierrc                   # règles de formatage Prettier
├── angular.json                  # configuration de build/serve/test du projet
├── CONTRIBUTING.md               # guide de contribution
├── LICENSE                       # licence MIT
├── package-lock.json             # versions verrouillées des dépendances (à committer)
├── package.json                  # métadonnées, scripts npm, dépendances
├── README.md                     # vitrine du dépôt
├── tsconfig.app.json             # config TypeScript de l'application
├── tsconfig.json                 # config TypeScript de base
└── tsconfig.spec.json            # config TypeScript des tests
```

**Règle d'or** : tout ce qui est du **code d'interface** vit dans `src/`. La **configuration**, la documentation et les scripts vivent à la racine. `node_modules/`, `dist/`, `.angular/` sont **générés** : on ne les modifie jamais à la main et on ne les commite jamais.

---

## 2. Fichier par fichier : rôle et « faut-il y toucher ? »

### 2.1 Racine du projet

| Fichier | Rôle | On y touche ? |
| --- | --- | --- |
| `angular.json` | Décrit le projet pour la CLI : point d'entrée navigateur/serveur, builder, options SSR, budgets, configurations `production`/`development`, cible `serve`, cible `test`. | Rarement. On y ajoute des configurations (assets, styles, budgets, proxy) avec méthode. Détails : [09 — SSR & config](./09-serveur-ssr-configuration.md). |
| `package.json` | Nom, version, **scripts** (`start`, `build`, `test`…), dépendances et devDependencies, `packageManager`. | Pour ajouter un script ou une dépendance. Toujours justifier une nouvelle dépendance. |
| `package-lock.json` | Arbre exact des versions installées. Garantit des installations reproductibles (`npm ci`). | **Jamais à la main.** Toujours commité. |
| `tsconfig.json` | Options TypeScript communes + options du compilateur Angular. | En Phase 0/1 pour activer `strict`. Ensuite rarement. |
| `tsconfig.app.json` | Étend `tsconfig.json`, inclut `src/**/*.ts` sauf les tests, ajoute les types Node. | Rarement (ex. alias de chemins plus tard). |
| `tsconfig.spec.json` | Étend `tsconfig.json`, inclut les tests et les types `vitest/globals`. | Rarement. |
| `.postcssrc.json` | Déclare le plugin `@tailwindcss/postcss` : c'est ce qui compile `@import 'tailwindcss'` en CSS final. | Non, sauf si on ajoute un autre plugin PostCSS. |
| `src/styles.css` | Feuille globale : import Tailwind, tokens `@theme`, styles de base, variantes. | **Oui, souvent** (tokens, thème, base). Voir doc 06. |
| `.prettierrc` | Largeur 100, guillemets simples, parser Angular pour les `.html`. | Rarement (on ajoutera éventuellement le tri des classes Tailwind). |
| `.editorconfig` | 2 espaces, UTF-8, newline final. | Non. |
| `.gitignore` | Exclut `dist/`, `node_modules/`, `.angular/cache`, etc. | Avec prudence (ne jamais ignorer `package-lock.json` ou les docs). |
| `.vscode/*` | Recommandations d'extension, tâches, lancement debug. | Oui, pour améliorer l'expérience d'équipe (configs partagées). |
| `public/` | Fichiers copiés tels quels à la racine du site (`favicon.ico`, images publiques, `robots.txt`). | Oui : on remplacera le favicon et ajouterons les images publiques. |
| `README.md` | Page d'accueil du dépôt GitHub. | Oui, à chaque jalon important. |
| `CONTRIBUTING.md`, `LICENSE` | Contribution et licence MIT. | `LICENSE` : ne pas modifier (sauf décision explicite). |
| `docs/` | Documentation du projet et journal de bord. | **Oui, en continu.** |

### 2.2 `src/` — les fichiers d'entrée

| Fichier | Rôle détaillé | Importé par | À retenir |
| --- | --- | --- | --- |
| `src/index.html` | Page HTML hôte : `<app-root></app-root>`, `<base href="/">`, titre, viewport, favicon. | Servie par le serveur de dev / build | À personnaliser : `lang="fr"`, meta description, Open Graph, script anti-FOUC du thème, polices. |
| `src/main.ts` | Démarre l'application **dans le navigateur** : `bootstrapApplication(App, appConfig)`. | Chargé par le build navigateur | 5 lignes : on n'y met jamais de logique métier. |
| `src/main.server.ts` | Démarre l'application **côté serveur** avec la config serveur. | Utilisé par le build SSR | Généré, rarement modifié. |
| `src/server.ts` | Serveur **Express 5** : sert les fichiers statiques du build navigateur, puis délègue le reste à `AngularNodeAppEngine` (rendu SSR/prerender). Écoute sur `PORT` (4000 par défaut). Point d'extension pour une future API `/api/*`. | `npm run serve:ssr:…` | À comprendre en Phase 6 ; on y ajoutera éventuellement des routes mock Express en bonus. |
| `src/styles.css` | Point d'entrée CSS global. Contient aujourd'hui `@import 'tailwindcss';`. | `angular.json` → `options.styles` | Deviendra notre **design system** : `@theme`, `@custom-variant dark`, base, utilitaires. |

### 2.3 `src/app/` — le cœur de l'application

| Fichier | Rôle détaillé | Faut-il le modifier ? |
| --- | --- | --- |
| `app.ts` | Composant racine `App` : `selector: 'app-root'`, `imports: [RouterOutlet]`, `templateUrl: './app.html'`. Contient un signal `title` d'exemple. | **Oui** : on gardera une classe minimale (`imports: [RouterOutlet]`) et on supprimera `title` quand le placeholder partira. |
| `app.html` | **Placeholder CLI de 353 lignes** (logo SVG, styles inline, liens). Contient déjà `<router-outlet />` tout en bas. | **Oui, à remplacer** par un template minuscule : `<router-outlet />` (les layouts publics/auth/dashboard géreront la coquille). Le placeholder est le fichier « inutile » n°1. |
| `app.css` | Styles du composant racine. **Vide (0 octet).** | Inutile aujourd'hui. On peut le garder vide (inoffensif) ou supprimer la ligne `styleUrl` et le fichier. Décision : le **supprimer** en Phase 1 si le composant racine n'a aucun style propre. |
| `app.spec.ts` | Tests du composant racine. Aujourd'hui : « should create the app » + « should render title » qui attend `Hello, learn-angular`. | **Oui** : le second test **cassera** dès qu'on remplace `app.html`. À réécrire en Phase 1 (tester que l'app se crée et contient un `<router-outlet>`). |
| `app.config.ts` | Providers globaux côté navigateur : `provideBrowserGlobalErrorListeners()`, `provideRouter(routes)`, `provideClientHydration()`. | **Oui** : on y ajoutera `withComponentInputBinding()`, `withInMemoryScrolling(...)`, puis `provideHttpClient(...)` en Phase 4/5. |
| `app.config.server.ts` | Fusionne `appConfig` + `provideServerRendering(withRoutes(serverRoutes))`. | Rarement (seulement si on ajoute des providers serveur). |
| `app.routes.ts` | **Vide** (`export const routes: Routes = []`). C'est ici que le routeur lit l'URL → composant. | **Oui** : c'est le fichier central du routage (voir doc 04). |
| `app.routes.server.ts` | Stratégie de rendu serveur par route. Aujourd'hui : `{ path: '**', renderMode: RenderMode.Prerender }`. | **Oui, plus tard** (Phase 6) : accueil en `Prerender`, auth/dashboard en `Client`. |

---

## 3. Y a-t-il des fichiers inutiles ? (bilan honnête)

| Élément | Verdict | Action |
| --- | --- | --- |
| Contenu de `app.html` (placeholder 353 lignes, styles inline) | ❌ Inutile pour notre produit | Remplacer par `<router-outlet />` en Phase 1. |
| `app.css` vide | ⚪ Inutile mais inoffensif | Supprimer (et retirer `styleUrl: './app.css'`) ou garder vide ; décision Phase 1 : suppression. |
| Deuxième test de `app.spec.ts` (« should render title ») | ❌ Obsolète dès le nouveau template | Réécrire le test en Phase 1. |
| `title = signal('learn-angular')` dans `app.ts` | ❌ Démo du scaffold | Supprimer. |
| `src/main.server.ts`, `src/server.ts`, `app.config.server.ts`, `app.routes.server.ts` | ✅ Utiles (SSR) — pas du poids mort | **Conserver.** Ils servent au rendu hybride (doc 09). On les ajustera, on ne les supprime pas. |
| `.angular/`, `node_modules/`, `dist/` | ⚙️ Générés | Ne pas versionner, ne pas éditer. |
| `public/favicon.ico` | 🟡 À remplacer plus tard | Garder en attendant un favicon « Atelier Angular ». |
| `docs/`, `LICENSE`, `CONTRIBUTING.md` | ✅ Essentiels | À maintenir. |
| `zone.js` | ✅ Déjà absent (zoneless par défaut depuis v21) | Rien à faire : ne pas le réintroduire. |

**Conclusion** : il n'y a pas de « fichiers cachés inutiles » dans le scaffold, à part le **placeholder `app.html`**, le **`app.css` vide**, le **`title` d'exemple** et le **test associé**. Les fichiers SSR sont conservés car ils font partie de l'apprentissage (Phase 6) et du produit final.

---

## 4. Le flux de démarrage, étape par étape

### 4.1 Navigateur (CSR)

```mermaid
sequenceDiagram
    participant B as Navigateur
    participant I as index.html
    participant M as main.ts
    participant C as app.config.ts
    participant A as App (app.ts)
    participant R as Router (app.routes.ts)
    participant P as Page (ex. Home)

    B->>I: GET /
    I->>M: charge le bundle
    M->>C: bootstrapApplication(App, appConfig)
    C->>R: provideRouter(routes)
    M->>A: crée App
    A->>A: rend app.html (<router-outlet />)
    R->>P: URL → route → composant lazy
    P->>B: HTML + classes Tailwind
```

1. `index.html` charge le JS généré (point d'entrée `src/main.ts` défini dans `angular.json`).
2. `main.ts` appelle `bootstrapApplication(App, appConfig)`.
3. `app.config.ts` fournit le routeur (`provideRouter(routes)`) et l'hydratation (`provideClientHydration()`).
4. `App` est rendu : son template (`app.html`) contient `<router-outlet />`.
5. Le routeur lit l'URL, trouve la route correspondante et charge le composant (souvent en lazy via `loadComponent`).
6. Le composant de page s'affiche dans l'outlet ; les layouts s'imbriquent de la même façon.

### 4.2 Serveur (SSR/prerender)

```mermaid
sequenceDiagram
    participant N as Navigateur
    participant E as server.ts (Express)
    participant G as AngularNodeAppEngine
    participant S as main.server.ts
    participant C as app.config.server.ts

    N->>E: GET /auth/login
    E->>E: fichiers statiques ? (browser/)
    E->>G: handle(req)
    G->>S: bootstrapApplication(App, config serveur)
    S->>C: appConfig + provideServerRendering(serverRoutes)
    C-->>G: HTML rendu selon RenderMode
    G-->>N: HTML + scripts d'hydratation
    N->>N: provideClientHydration() reprend la main
```

- En développement, `ng serve` orchestre lui-même ce rendu.
- En production, `npm run build` produit `dist/learn-angular/browser/` (statique) et `dist/learn-angular/server/` (serveur), puis `npm run serve:ssr:learn-angular` démarre Express sur le port 4000.
- Le **mode de rendu** de chaque route (prerender, serveur, client) est décrit dans `app.routes.server.ts` — voir [09](./09-serveur-ssr-configuration.md#1-les-quatre-modes-de-rendu).

---

## 5. L'architecture cible du code applicatif

Nous organisons `src/app/` en **trois zones** aux frontières claires. C'est une architecture « par feature » : chaque dossier regroupe ce qui appartient au même domaine métier.

```text
src/app/
├── core/                                # 🔒 Singletons applicatifs & logique transverse
│   ├── auth/
│   │   ├── auth-service.ts              # AuthService : état de session (signals), login/logout…
│   │   ├── auth-service.spec.ts
│   │   └── guards/
│   │       ├── auth-guard.ts            # authGuard : protège /dashboard
│   │       └── guest-guard.ts           # guestGuard : redirige les connectés hors de /auth
│   ├── storage/
│   │   └── storage-service.ts           # accès localStorage SSR-safe (préfixe atelier-angular:)
│   ├── theme/
│   │   └── theme-service.ts             # thème clair/sombre/système (signal + classe .dark)
│   ├── toast/
│   │   └── toast-service.ts             # notifications éphémères
│   ├── mock/
│   │   ├── mock-auth-api.ts             # implémentation simulée de l'API d'auth
│   │   ├── mock-data-api.ts             # données simulées du dashboard (activité, modules…)
│   │   └── data/
│   │       ├── users.seed.ts            # comptes de démo
│   │       ├── learning.seed.ts         # modules / progression
│   │       └── activity.seed.ts         # flux d'activité
│   └── models/
│       ├── user.ts                      # User, UserRole
│       ├── session.ts                   # Session
│       ├── auth-error.ts                # AuthError, AuthErrorCode
│       ├── otp.ts                       # OtpChallenge
│       ├── reset-token.ts               # ResetToken
│       ├── learning.ts                  # LearningModule, ModuleStatus, DashboardStats
│       └── activity.ts                  # ActivityEvent
├── shared/                              # 🧩 Réutilisable, sans logique métier
│   ├── ui/                              # composants présentationnels (design system)
│   │   ├── button/                      # button.ts / .html / .css / .spec.ts
│   │   ├── input-field/
│   │   ├── password-input/
│   │   ├── password-strength/
│   │   ├── otp-input/
│   │   ├── card/
│   │   ├── alert/
│   │   ├── badge/
│   │   ├── avatar/
│   │   ├── spinner/
│   │   ├── skeleton/
│   │   ├── empty-state/
│   │   ├── stat-card/
│   │   └── toast-container/
│   ├── layout/
│   │   ├── public-layout/               # navbar publique + <router-outlet/> + footer
│   │   ├── auth-layout/                 # écran scindé marque / formulaire
│   │   └── dashboard-layout/            # sidebar + topbar + <router-outlet/>
│   └── pipes/
│       └── initials-pipe.ts             # « Camille Martin » → « CM »
├── features/                            # 🎯 Pages et logique par domaine
│   ├── home/
│   │   └── home.{ts,html,css,spec.ts}   # page vitrine /
│   ├── auth/
│   │   ├── auth.routes.ts               # routes enfants de /auth (lazy)
│   │   ├── login/                       # /auth/login
│   │   ├── register/                    # /auth/register
│   │   ├── otp-verify/                  # /auth/verify-otp
│   │   ├── forgot-password/             # /auth/forgot-password
│   │   └── reset-password/              # /auth/reset-password
│   ├── dashboard/
│   │   ├── dashboard.routes.ts          # routes enfants de /dashboard (lazy)
│   │   ├── overview/                    # /dashboard/overview
│   │   ├── profile/                     # /dashboard/profile
│   │   └── settings/                    # /dashboard/settings
│   └── not-found/
│       └── not-found.{ts,html,css}      # page 404 (wildcard **)
├── app.ts / app.html                    # coquille racine : <router-outlet />
├── app.config.ts                        # providers navigateur
├── app.config.server.ts                 # providers serveur
├── app.routes.ts                        # routes racine
├── app.routes.server.ts                 # modes de rendu serveur
└── app.spec.ts
```

### 5.1 Les règles de dépendance (à ne jamais violer)

```mermaid
flowchart LR
    F["features/"] --> S["shared/"]
    F --> C["core/"]
    S --> C
    C -. "interdit" .-> F
    S -. "interdit" .-> F
    C -. "interdit" .-> S
```

- `features/` peut importer `shared/` et `core/`.
- `shared/` peut importer `core/models` (types) et d'autres éléments `shared/`.
- `core/` ne dépend **jamais** de `features/` ni de `shared/ui`.
- Une feature **n'importe pas** une autre feature directement : si un besoin est partagé, il remonte dans `shared/` ou `core/`. (Exemple : le bouton « Se déconnecter » du dashboard appelle `AuthService` de `core/auth`.)

Pourquoi ces règles ? Pour éviter le « plat de spaghettis » : on peut supprimer ou déplacer une feature sans casser le reste, et `core` reste testable sans interface.

### 5.2 Où mettre quoi ? (guide de décision rapide)

| Ce que vous créez | Emplacement | Exemple |
| --- | --- | --- |
| Un bouton, une carte, un champ, un badge | `shared/ui/<nom>/` | `shared/ui/button/button.ts` |
| Une coquille de mise en page avec `<router-outlet />` | `shared/layout/<nom>/` | `shared/layout/auth-layout/auth-layout.ts` |
| Une page accessible par une URL | `features/<domaine>/<page>/` | `features/auth/login/login.ts` |
| Les routes enfants d'un domaine | `features/<domaine>/<domaine>.routes.ts` | `features/auth/auth.routes.ts` |
| Un modèle / type partagé | `core/models/` | `core/models/user.ts` |
| Un service singleton (session, thème, stockage) | `core/<domaine>/` | `core/auth/auth-service.ts` |
| Un guard de route | `core/auth/guards/` | `core/auth/guards/auth-guard.ts` |
| Une implémentation simulée d'API | `core/mock/` | `core/mock/mock-auth-api.ts` |
| Des données de démo (seed) | `core/mock/data/` | `core/mock/data/users.seed.ts` |
| Un pipe réutilisable | `shared/pipes/` | `shared/pipes/initials-pipe.ts` |
| Une image, un favicon, robots.txt | `public/` | `public/favicon.ico` |

**Les 3 questions à se poser avant de créer un fichier :**

1. **Qui en a besoin ?** Une seule feature → dans la feature. Plusieurs features → `shared/` (UI) ou `core/` (logique).
2. **Est-ce de la présentation ou de la logique ?** Présentation → `shared/ui`. Logique métier/état → service dans `core/` ou la feature.
3. **Est-ce un concept unique ?** Un fichier = un concept principal (un composant, un service, un modèle par fichier).

### 5.3 Numérotation des étapes de création (ordre recommandé)

L'ordre dans lequel nous allons créer les dossiers (détails en [Phase 1 → 7](./11-parcours-apprentissage.md)) :

1. **Phase 1** : `styles.css` (tokens), `app.html` → `<router-outlet />`, `shared/ui/button`, `shared/layout/public-layout`, `features/home`, `app.routes.ts`, `app.routes.server.ts`.
2. **Phase 2** : `shared/layout/auth-layout`, `dashboard-layout`, `shared/ui/*` (input, alert, card, badge…), `features/not-found`, `features/auth/auth.routes.ts`, `features/dashboard/dashboard.routes.ts` (routes vides ou coquilles).
3. **Phase 3** : pages d'auth + composants de formulaire (`input-field`, `password-input`, `password-strength`, `otp-input`).
4. **Phase 4** : `core/models/*`, `core/storage`, `core/mock/*`, `core/auth/*`, guards.
5. **Phase 5** : pages dashboard, `core/theme`, `core/toast`, composants `avatar`, `stat-card`, `skeleton`, `empty-state`, `toast-container`.
6. **Phase 6** : ajustements SSR (`app.routes.server.ts`), tests, accessibilité, performance.
7. **Phase 7** : CI, déploiement, release.

---

## 6. Anti-patterns d'architecture à éviter

| Anti-pattern | Pourquoi c'est un problème | À la place |
| --- | --- | --- |
| Tout dans `app/` (composants, services, modèles mélangés) | Illisible dès 10 fichiers | `core/`, `shared/`, `features/` |
| Dossiers par type technique globaux (`components/`, `services/`, `models/`) | Éclate chaque feature en 3 endroits | Dossiers par domaine, avec `shared/ui` pour le réutilisable |
| `features/auth` importe `features/dashboard/...` | Couplage caché, casse le lazy loading | Remonter ce qui est commun dans `shared/` ou `core/` |
| Un `CommonService` / `UtilsService` fourre-tout | Devient un dépotoir | Découper par responsabilité (`StorageService`, `ThemeService`…) |
| Fichiers `helpers.ts` / `utils.ts` génériques | Le style guide Angular les déconseille | Nommer par concept : `password-strength.ts`, `initials.ts` |
| Imports profonds `../../../../core/...` | Fragile | Imports relatifs courts ou alias `@core/*` (option Phase 2, pas obligatoire) |
| `any` pour « que ça compile » | Cache les bugs, annule l'intérêt de TypeScript | Typer les modèles, utiliser `unknown` puis affiner |
| Modifier `node_modules/` ou `angular.json` sans comprendre | Casse la reproductibilité | Lire le doc 09, changer une option à la fois, rebuilder |
| Composants de 500 lignes | Difficile à lire, tester, réutiliser | Découper : page → sous-composants → `shared/ui` |

---

## 7. Comprendre les deux fichiers de config qu'on croise tout le temps

### `angular.json` (résumé — détail dans le doc 09)

- Dit à la CLI **quoi construire** (`browser: src/main.ts`, `server: src/main.server.ts`, `ssr.entry: src/server.ts`) et **comment** (`@angular/build:application`).
- Déclare les **styles globaux** (`src/styles.css`) et les **assets** (`public/`).
- Définit les **configurations** `production` (optimisations, budgets) et `development` (source maps).
- Définit les cibles `serve` (serveur de dev) et `test` (Vitest).

### `tsconfig.json` (résumé)

- Options TypeScript communes à l'application et aux tests : cible ES2022, `module: preserve`, `isolatedModules`, `noImplicitReturns`, `noPropertyAccessFromIndexSignature`, etc.
- Options Angular : `strictInjectionParameters`, `strictInputAccessModifiers`.
- **Constat** : `strict` n'est pas activé explicitement dans le scaffold actuel. En Phase 1, nous ajouterons `"strict": true` (et vérifierons le build) pour bénéficier de `strictNullChecks`, `noImplicitAny`, etc. C'est un choix pédagogique fort : mieux vaut apprendre avec un TypeScript exigeant.
- `tsconfig.app.json` et `tsconfig.spec.json` héritent de cette base (`extends`).

---

## 8. `router-outlet` : pourquoi une seule ligne remplace 353 lignes

Le template racine de l'application n'a besoin que d'un point d'insertion pour les pages :

```html
<!-- src/app/app.html — cible Phase 1 -->
<router-outlet />
```

- Le **layout public** (navbar + footer) et le **layout dashboard** (sidebar + topbar) seront des composants routés qui contiennent **eux-mêmes** un `<router-outlet />` pour leurs pages enfants.
- C'est le principe des **routes imbriquées** : `App` → `PublicLayout` → `Home`, ou `App` → `DashboardLayout` → `Overview`. Chaque niveaux a son propre outlet.
- Détail complet : [04 — Routage & navigation](./04-routage-navigation.md).

---

## 🧪 À faire

1. Ouvrez chaque fichier de `src/` et `src/app/` listé ci-dessus et associez-le à sa ligne du tableau.
2. Dans `app.routes.ts`, repérez que le tableau `routes` est vide : c'est normal, il sera rempli en Phase 1.
3. Dans `app.html`, repérez la ligne `<router-outlet />` (tout en bas) et le bloc de styles inline : c'est ce placeholder que nous remplacerons.
4. Dessinez de mémoire l'architecture cible (`core/`, `shared/`, `features/`) et les flèches de dépendance autorisées.
5. Répondez sans regarder : *Pourquoi `server.ts`, `main.server.ts`, `app.config.server.ts` et `app.routes.server.ts` ne sont-ils pas des fichiers inutiles ?*

## 📚 Sources

- [angular.dev — Project structure / Workspace and project file structure](https://angular.dev/tools/cli)
- [angular.dev — Style guide : Project structure](https://angular.dev/style-guide#project-structure)
- [angular.dev — Components](https://angular.dev/guide/components)
- [angular.dev — Routing overview](https://angular.dev/guide/routing)
- [angular.dev — Server-side & hybrid rendering](https://angular.dev/guide/ssr)
- [angular.dev — Tailwind CSS guide](https://angular.dev/guide/tailwind)

➡️ Suivant : [04 — Routage & navigation](./04-routage-navigation.md)
