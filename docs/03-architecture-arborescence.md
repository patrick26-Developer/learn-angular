# 03 — Architecture & arborescence : chaque fichier a un rôle

> 🎯 **Objectif** — Savoir lire l'arborescence du dépôt les yeux fermés : à quoi sert chaque fichier, lesquels sont des placeholders à nettoyer, comment l'application démarre, où créer de nouveaux fichiers, et quelles règles d'architecture nous suivons.

---

## 1. L'arborescence actuelle (état réel au 2027-01-01)

```text
learn-angular/
├── .vscode/                      # extension, debug et tâches VS Code partagées
├── docs/                         # 📚 TOUTE la documentation du projet
│   ├── 01-… à 15-…               # 15 guides de référence
│   ├── JOURNAL.md                # journal de bord (décisions, avancement)
│   ├── phase-2/                  # guide complet + 7 guides d'étape de la Phase 2
│   └── journal/                  # modèles et journaux détaillés (Phases 1 et 2)
├── public/
│   └── favicon.ico               # fichiers servis tels quels à la racine web
├── src/
│   ├── app/
│   │   ├── app.config.server.ts  # providers côté serveur (SSR)
│   │   ├── app.config.ts         # providers navigateur : routeur, inputs liés, hydratation
│   │   ├── app.html              # template racine : <router-outlet />
│   │   ├── app.routes.server.spec.ts # tests du pré-rendu et du catch-all 404
│   │   ├── app.routes.server.ts  # pré-rendu explicite + 404 rendu côté serveur
│   │   ├── app.routes.spec.ts    # tests de la table de routes (wildcard, aperçus)
│   │   ├── app.routes.ts         # routes : public, aperçus temporaires, wildcard
│   │   ├── app.spec.ts           # tests du composant racine
│   │   ├── app.ts                # composant racine App (<router-outlet />)
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   └── auth.routes.ts        # AUTH_ROUTES, vide avant la Phase 3
│   │   │   ├── coming-soon/              # page provisoire (D-011)
│   │   │   ├── dashboard/
│   │   │   │   └── dashboard.routes.ts   # DASHBOARD_ROUTES, vide avant la Phase 5
│   │   │   ├── design-system/            # galerie /design-system
│   │   │   ├── home/                     # landing page /
│   │   │   └── not-found/                # page 404 autonome
│   │   └── shared/
│   │       ├── layout/
│   │       │   ├── auth-layout/          # écran scindé marque / formulaire
│   │       │   ├── dashboard-layout/     # sidebar, topbar, tiroir mobile
│   │       │   └── public-layout/        # header, menu mobile, footer
│   │       ├── pipes/
│   │       │   ├── initials-pipe.ts      # « Camille Martin » → « CM »
│   │       │   └── initials-pipe.spec.ts
│   │       └── ui/                       # 12 composants du kit UI
│   │           ├── alert/ · avatar/ · badge/ · button/ · card/
│   │           ├── empty-state/ · input-field/ · password-input/
│   │           └── progress-bar/ · skeleton/ · spinner/ · stat-card/
│   ├── index.html                # page HTML hôte (<app-root>), metas, anti-FOUC
│   ├── main.server.ts            # point d'entrée du bootstrap serveur
│   ├── main.ts                   # point d'entrée du bootstrap navigateur
│   ├── server.ts                 # serveur Express 5 + AngularNodeAppEngine (SSR)
│   └── styles.css                # Tailwind v4, tokens clair/sombre, styles de base
├── .editorconfig                 # règles d'édition (indentation, fins de ligne)
├── .gitignore                    # fichiers exclus du dépôt Git
├── .postcssrc.json               # plugin PostCSS Tailwind v4
├── .prettierrc                   # règles de formatage Prettier
├── angular.json                  # build/serve/test + security.allowedHosts
├── CONTRIBUTING.md               # guide de contribution
├── LICENSE                       # licence MIT
├── package-lock.json             # versions verrouillées des dépendances (à committer)
├── package.json                  # métadonnées, scripts npm, dépendances
├── README.md                     # vitrine du dépôt
├── tsconfig.app.json             # config TypeScript de l'application
├── tsconfig.json                 # config TypeScript de base (strict)
└── tsconfig.spec.json            # config TypeScript des tests
```

Chaque dossier `shared/ui/<nom>/` contient le composant `.ts`, son template `.html` et son test `.spec.ts` (aucun CSS de composant : tout passe par Tailwind et les tokens globaux). Les mêmes fichiers `.ts` / `.html` / `.spec.ts` existent dans chaque layout et chaque page ; `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts` sont les seuls fichiers de leurs dossiers respectifs tant que les pages métier ne sont pas créées.

Les dossiers `.angular/`, `node_modules/` et `dist/` sont générés et ignorés par Git.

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
| `src/index.html` | Page HTML hôte : `<app-root></app-root>`, `<base href="/">`, titre, viewport, favicon, meta description, Open Graph, script anti-FOUC lisant `atelier-angular:theme`. | Servie par le serveur de dev / build | Personnalisé en Phase 1 (`lang="fr"`). |
| `src/main.ts` | Démarre l'application **dans le navigateur** : `bootstrapApplication(App, appConfig)`. | Chargé par le build navigateur | 5 lignes : on n'y met jamais de logique métier. |
| `src/main.server.ts` | Démarre l'application **côté serveur** avec la config serveur. | Utilisé par le build SSR | Généré, rarement modifié. |
| `src/server.ts` | Serveur **Express 5** : sert les fichiers statiques du build navigateur, puis délègue le reste à `AngularNodeAppEngine` (rendu SSR/prerender). Écoute sur `PORT` (4000 par défaut). Point d'extension pour une future API `/api/*`. | `npm run serve:ssr:…` | À comprendre en Phase 6 ; les hôtes acceptés par le moteur SSR sont configurés dans `angular.json` (`security.allowedHosts`). |
| `src/styles.css` | Point d'entrée CSS global : `@import 'tailwindcss'`, `@custom-variant dark`, tokens sémantiques clair/sombre, `@theme inline`, palette `brand-*`, rayons, ombre et styles de base. | `angular.json` → `options.styles` | Notre **design system** est en place depuis la Phase 1. |

### 2.3 `src/app/` — le cœur de l'application

| Fichier / dossier | Rôle détaillé | État après la Phase 2 / à retenir |
| --- | --- | --- |
| `app.ts` | Composant racine `App` minimal : `selector: 'app-root'`, `imports: [RouterOutlet]`, `templateUrl: './app.html'`. | Stable : aucune logique métier ici. |
| `app.html` | Template racine réduit à `<router-outlet />` (plus le placeholder CLI). | Stable : les layouts publics/auth/dashboard gèrent leur propre coquille. |
| `app.css` | Styles du composant racine. | **Supprimé en Phase 1** : tous les styles passent par Tailwind et `src/styles.css`. |
| `app.spec.ts` | 2 tests : création de `App`, présence de `<router-outlet>` et absence du placeholder. | Stable. |
| `app.config.ts` | Providers navigateur : `provideBrowserGlobalErrorListeners()`, `provideRouter(routes, withComponentInputBinding(), withInMemoryScrolling(...))`, `provideClientHydration()`. | À compléter en Phase 4/5 (`provideHttpClient`, providers mock). |
| `app.config.server.ts` | Fusionne `appConfig` + `provideServerRendering(withRoutes(serverRoutes))`. | Rarement modifié (seulement pour un provider serveur). |
| `app.routes.ts` | Table de routage actuelle : branche publique (`PublicLayout` + `Home`, `ComingSoon` sur `auth/login` et `auth/register`, `DesignSystem`), aperçus temporaires des layouts, wildcard `'**'` en dernier. | **Évolue en Phase 3/5** : brancher `/auth` et `/dashboard`, retirer les aperçus temporaires. |
| `app.routes.spec.ts` | 4 tests : wildcard en dernier avec titre, pages publiques + galerie, routes d'aperçu, tableaux de routes de domaine vides en Phase 2. | À adapter quand `/auth` et `/dashboard` seront branchés. |
| `app.routes.server.ts` | 9 entrées `RenderMode.Prerender` (pages statiques et aperçus, dont la redirection du dashboard) puis catch-all `'**'` en `RenderMode.Server` avec `status: 404`. | **À faire évoluer en Phase 3/6** vers `Client` pour l'auth et le dashboard. |
| `app.routes.server.spec.ts` | 3 tests : catch-all `Server` 404 en dernier, liste exacte des chemins pré-rendus, aucun `status` sur une route `Prerender`. | À maintenir à chaque changement de route. |
| `features/home/` | Landing page publique `/` : hero, fonctionnalités, parcours, FAQ, CTA. | Livrée en Phase 1. |
| `features/coming-soon/` | Page provisoire lisant `pageTitle` et `phase` via `withComponentInputBinding()`. Sert sur `/auth/login`, `/auth/register` et dans les aperçus. | **Temporaire (D-011)** : remplacée par les vraies pages en Phase 3. |
| `features/design-system/` | Galerie `/design-system` : 7 sections, démos interactives, liens vers les aperçus. | Livrée en Phase 2, accessible depuis le footer public. |
| `features/not-found/` | Page 404 autonome, sans layout, avec un seul `h1` et deux liens de sortie. | Livrée en Phase 2. |
| `features/auth/auth.routes.ts` | Tableau `AUTH_ROUTES` vide, prêt pour `loadChildren`. | **À remplir en Phase 3** (5 écrans d'auth). |
| `features/dashboard/dashboard.routes.ts` | Tableau `DASHBOARD_ROUTES` vide, prêt pour `loadChildren`. | **À remplir en Phase 5** (Overview, Profile, Settings). |
| `shared/layout/public-layout/` | Header collant, navigation mobile accessible, `<router-outlet />`, footer 4 colonnes (lien vers `/design-system`). | Livré en Phase 1, complété en Phase 2. |
| `shared/layout/auth-layout/` | Écran scindé marque (desktop) / formulaire (`max-w-md`), lien d'évitement, aucun `h1`. | Livré en Phase 2, prévisualisable via `/design-system/preview/auth`. |
| `shared/layout/dashboard-layout/` | Sidebar 260 px, topbar, tiroir mobile modal accessible, liens relatifs, utilisateur de démo, déconnexion provisoire. | Livré en Phase 2, prévisualisable via `/design-system/preview/dashboard/**`. |
| `shared/pipes/initials-pipe.ts` | Pipe pur `initials` : « Camille Martin » → « CM ». | Livré en Phase 2, utilisé par `Avatar`. |
| `shared/ui/*` | 12 composants présentationnels standalone : `alert`, `avatar`, `badge`, `button`, `card`, `empty-state`, `input-field`, `password-input`, `progress-bar`, `skeleton`, `spinner`, `stat-card`. Chaque dossier contient `.ts`, `.html`, `.spec.ts`. | `Button`/`Spinner` en Phase 1, les 10 autres en Phase 2. `PasswordStrength`/`OtpInput` arriveront en Phase 3, `ToastContainer`/`Modal` en Phase 5. |

---

## 3. Y a-t-il des fichiers inutiles ? (bilan après la Phase 2)

| Élément | Verdict | Action |
| --- | --- | --- |
| Placeholder de `app.html` (353 lignes) | ✅ Supprimé en Phase 1 | Remplacé par `<router-outlet />`. |
| `app.css` vide, `title = signal('learn-angular')` | ✅ Supprimés en Phase 1 | Aucun reste du scaffold. |
| Ancien test « should render title » | ✅ Réécrit en Phase 1 | Deux tests utiles : création + `<router-outlet>`. |
| `src/main.server.ts`, `src/server.ts`, `app.config.server.ts`, `app.routes.server.ts` | ✅ Utiles (SSR) — désormais actifs | **Conserver.** Ils produisent le pré-rendu et le vrai 404 serveur (doc 09). |
| `features/coming-soon/` | 🟡 Temporaire mais utile | Conservé jusqu'en Phase 3 (D-011), puis remplacé par `Login`/`Register` et les autres écrans. |
| Routes `/design-system/preview/**` et liens de la galerie | 🟡 Temporaires mais utiles | Conservés jusqu'en Phase 3/5 (D-013) pour visualiser les layouts sans fausses pages métier. |
| `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts` | 🟡 Vides volontairement | À remplir en Phase 3 pour l'auth et en Phase 5 pour le dashboard. |
| `shared/ui/input-field` et `password-input` en `model()` simple | 🟡 Présentationnels (D-017) | À migrer vers Signal Forms en Phase 3. |
| `.angular/`, `node_modules/`, `dist/` | ⚙️ Générés | Ne pas versionner, ne pas éditer. |
| `public/favicon.ico` | 🟡 À remplacer plus tard | Garder en attendant un favicon « Atelier Angular ». |
| `docs/`, `LICENSE`, `CONTRIBUTING.md` | ✅ Essentiels | À maintenir. |
| `zone.js` | ✅ Absent (zoneless par défaut) | Ne pas le réintroduire. |

**Conclusion** : le scaffold est entièrement nettoyé. Les seuls éléments provisoires sont **assumés et tracés par des décisions** (D-011, D-013, D-017) : ils seront retirés ou remplacés en Phase 3/5. Les fichiers SSR, souvent soupçonnés d'être « en trop », sont au contraire le cœur du rendu hybride et du 404 de production.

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

**Où en est-on après la Phase 2 ?** Sont déjà construits : `shared/ui/` (sauf `password-strength`, `otp-input`, `toast-container` et `modal`), les trois layouts, `shared/pipes/initials-pipe.ts`, `features/home/`, `features/coming-soon/` (temporaire), `features/design-system/`, `features/not-found/`, ainsi que les fichiers de routes `auth.routes.ts` et `dashboard.routes.ts` (vides). Le dossier `core/`, les pages métier `features/auth/*` et `features/dashboard/*` restent à créer aux Phases 3 à 5. L'arborescence ci-dessous montre la **cible complète**.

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
│   │   ├── progress-bar/
│   │   ├── toast-container/
│   │   └── modal/
│   ├── layout/
│   │   ├── public-layout/               # navbar publique + <router-outlet/> + footer
│   │   ├── auth-layout/                 # écran scindé marque / formulaire
│   │   └── dashboard-layout/            # sidebar + topbar + <router-outlet/>
│   └── pipes/
│       └── initials-pipe.ts             # « Camille Martin » → « CM »
├── features/                            # 🎯 Pages et logique par domaine
│   ├── home/
│   │   └── home.{ts,html,spec.ts}       # page vitrine / (livrée Phase 1)
│   ├── design-system/
│   │   └── design-system.{ts,html,spec.ts} # galerie /design-system (Phase 2)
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
│       └── not-found.{ts,html,spec.ts}  # page 404 (wildcard **) (Phase 2)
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

1. **Phase 1** ✅ : `styles.css` (tokens), `app.html` → `<router-outlet />`, `shared/ui/button`, `shared/ui/spinner`, `shared/layout/public-layout`, `features/home`, `app.routes.ts`, `app.routes.server.ts`.
2. **Phase 2** ✅ : `shared/layout/auth-layout`, `shared/layout/dashboard-layout`, `shared/pipes/initials-pipe.ts`, les 10 composants UI (`card`, `alert`, `badge`, `avatar`, `skeleton`, `empty-state`, `input-field`, `password-input`, `progress-bar`, `stat-card`), `features/not-found`, `features/design-system`, `features/auth/auth.routes.ts`, `features/dashboard/dashboard.routes.ts`, aperçus temporaires et SSR 404.
3. **Phase 3** : migration `input-field`/`password-input` vers Signal Forms, ajout de `password-strength` et `otp-input`, pages d'auth (`login`, `register`, `otp-verify`, `forgot-password`, `reset-password`), `auth.routes.ts` complété, branchement de `/auth` dans `app.routes.ts` et retrait de `coming-soon`/aperçus.
4. **Phase 4** : `core/models/*`, `core/storage`, `core/mock/*`, `core/auth/*`, guards, providers dans `app.config.ts`.
5. **Phase 5** : pages dashboard (`overview`, `profile`, `settings`), `core/theme`, `core/toast`, `shared/ui/toast-container`, `shared/ui/modal`, `dashboard.routes.ts` complété, `DashboardLayout` branché sur `AuthService`.
6. **Phase 6** : ajustements SSR cible (`app.routes.server.ts` : `Client` pour auth/dashboard), tests, accessibilité, performance.
7. **Phase 7** : CI, déploiement, `allowedHosts` de production, release.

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
- Options Angular : `strictInjectionParameters`, `strictInputAccessModifiers` et `strictTemplates`.
- **`strict: true` est activé depuis la Phase 1** : `strictNullChecks`, `noImplicitAny`, etc. C'est un choix pédagogique fort : mieux vaut apprendre avec un TypeScript exigeant.
- `tsconfig.app.json` et `tsconfig.spec.json` héritent de cette base (`extends`).

---

## 8. `router-outlet` : pourquoi une seule ligne remplace 353 lignes

Le template racine de l'application n'a besoin que d'un point d'insertion pour les pages :

```html
<!-- src/app/app.html -->
<router-outlet />
```

- Le **layout public** (navbar + footer), **`AuthLayout`** (panneau de marque + formulaire) et **`DashboardLayout`** (sidebar + topbar + tiroir mobile) sont des composants routés qui contiennent **eux-mêmes** un `<router-outlet />` pour leurs pages enfants.
- C'est le principe des **routes imbriquées** : `App` → `PublicLayout` → `Home`/`DesignSystem`, `App` → `AuthLayout` → `Login` (Phase 3), ou `App` → `DashboardLayout` → `Overview` (Phase 5). Chaque niveau a son propre outlet.
- En Phase 2, `AuthLayout` et `DashboardLayout` sont montés temporairement sous `/design-system/preview/**` avec `ComingSoon` (D-013) ; le layout ne change pas quand les vraies pages arrivent.
- Détail complet : [04 — Routage & navigation](./04-routage-navigation.md).

---

## 🧪 À faire

1. Ouvrez chaque fichier de `src/` et `src/app/` listé ci-dessus et associez-le à sa ligne du tableau.
2. Dans `app.routes.ts`, repérez la branche publique, les deux blocs d'aperçu temporaires et la wildcard `'**'` en dernière position.
3. Dans `app.routes.server.ts` et `angular.json`, repérez les 9 entrées `Prerender`, le catch-all `'**'` en `Server` avec `status: 404` et `security.allowedHosts`.
4. Dessinez de mémoire l'architecture cible (`core/`, `shared/`, `features/`) et les flèches de dépendance autorisées.
5. Répondez sans regarder : *Pourquoi `server.ts`, `main.server.ts`, `app.config.server.ts` et `app.routes.server.ts` ne sont-ils pas des fichiers inutiles ? Quels fichiers sont temporaires après la Phase 2, et à quelle phase disparaissent-ils ?*

## 📚 Sources

- [angular.dev — Project structure / Workspace and project file structure](https://angular.dev/tools/cli)
- [angular.dev — Style guide : Project structure](https://angular.dev/style-guide#project-structure)
- [angular.dev — Components](https://angular.dev/guide/components)
- [angular.dev — Routing overview](https://angular.dev/guide/routing)
- [angular.dev — Server-side & hybrid rendering](https://angular.dev/guide/ssr)
- [angular.dev — Tailwind CSS guide](https://angular.dev/guide/tailwind)

➡️ Suivant : [04 — Routage & navigation](./04-routage-navigation.md)
