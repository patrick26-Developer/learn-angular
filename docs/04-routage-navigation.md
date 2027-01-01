# 04 — Routage & navigation

> 🎯 **Objectif** — Comprendre et maîtriser le routeur Angular : comment une URL affiche un composant, pourquoi ce n'est **pas** du routage par fichiers, comment imbriquer des layouts, charger les pages à la demande (lazy loading), protéger des routes avec des guards, lire les paramètres, et quel plan de routes nous appliquons pour Atelier Angular.

---

## 1. Le principe : configuration, pas fichiers

Contrairement à Next.js ou Nuxt (où un fichier `app/login/page.tsx` crée la route `/login`), **Angular ne déduit jamais les routes de l'arborescence des dossiers**. Le routage est **déclaré explicitement** dans un fichier TypeScript :

```ts
// src/app/app.routes.ts
import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'login', component: Login },
];
```

Puis le routeur est fourni à l'application dans `app.config.ts` :

```ts
// src/app/app.config.ts (cible)
import { ApplicationConfig } from '@angular/core';
import { provideRouter, withComponentInputBinding, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // … autres providers
    provideRouter(
      routes,
      withComponentInputBinding(),
      withInMemoryScrolling({ scrollPositionRestoration: 'enabled' }),
    ),
  ],
};
```

> **Conséquence pratique** : vous pouvez ranger vos composants comme vous voulez, l'URL ne changera que quand vous modifierez `Routes`. À l'inverse, renommer un dossier ne casse **aucune** URL — c'est votre fichier de routes qui fait foi.

**Le vocabulaire :**

| Terme | Définition |
| --- | --- |
| **Route** | Un objet `{ path, component/loadComponent, children, canActivate, title… }` décrivant « quelle URL → quel contenu ». |
| **`Routes`** | Tableau de routes. |
| **`RouterOutlet`** | Directive (`<router-outlet />`) qui marque l'endroit où Angular insère le composant de la route active. |
| **Route enfant (`children`)** | Route dont l'URL s'ajoute à celle du parent et dont le composant s'affiche dans l'outlet du composant parent. |
| **Route lazy** | Route dont le composant (ou les enfants) n'est téléchargé qu'à la première navigation (`loadComponent` / `loadChildren`). |
| **Guard** | Fonction qui décide si une navigation est autorisée (`canActivate`, `canActivateChild`, `canMatch`…). |
| **Resolver** | Fonction qui pré-charge des données avant l'activation de la route. |
| **`ActivatedRoute`** | Service décrivant la route active (paramètres, query params, data). |

---

## 2. Les briques du routeur

### 2.1 Afficher la route : `<router-outlet />`

```html
<!-- src/app/app.html -->
<router-outlet />
```

Chaque niveau de layout possède son propre outlet :

```text
App (app.html)
└── <router-outlet />
    ├── PublicLayout (navbar + <router-outlet /> + footer) → Home
    ├── AuthLayout   (panneau marque + <router-outlet />)   → Login / Register / OTP / …
    └── DashboardLayout (sidebar + topbar + <router-outlet />) → Overview / Profile / Settings
```

### 2.2 Naviguer : `routerLink`, `RouterLinkActive`, `Router`

```html
<!-- Dans un template -->
<a routerLink="/" routerLinkActive="text-brand-600" [routerLinkActiveOptions]="{ exact: true }">
  Accueil
</a>
<a [routerLink]="['/auth', 'login']" [queryParams]="{ returnUrl: '/dashboard/settings' }">
  Se connecter
</a>
```

```ts
// Dans une classe : navigation programmatique
import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-example',
  imports: [RouterLink],
  template: `<button type="button" (click)="goToDashboard()">Aller au tableau de bord</button>`,
})
export class Example {
  private readonly router = inject(Router);

  protected goToDashboard(): void {
    void this.router.navigate(['/dashboard']);
  }
}
```

| API | Usage |
| --- | --- |
| `routerLink="/auth/login"` | Lien déclaratif dans un template (génère un `href`, accessible, Ctrl+clic OK). |
| `[routerLink]="['/dashboard', 'profile']"` | Lien avec segments. |
| `[queryParams]="{ returnUrl: '/dashboard' }"` | Ajoute `?returnUrl=%2Fdashboard`. |
| `routerLinkActive="ma-classe"` | Ajoute une classe quand le lien correspond à la route active. |
| `[routerLinkActiveOptions]="{ exact: true }"` | Évite que `/` soit actif sur toutes les pages. |
| `router.navigate([...])` | Navigation impérative (après un login, un clic…). |
| `router.navigateByUrl('/dashboard')` | Navigation par URL complète. |
| `router.createUrlTree(['/auth/login'])` | Construit une URL sans naviguer — idéal dans un guard pour retourner une redirection. |

> 🧠 **À retenir** : pour les liens de l'interface, utilisez toujours `routerLink` (pas de `href="/login"`), sinon la page se recharge entièrement et l'état de l'application est perdu.

### 2.3 Redirections

```ts
{ path: '', pathMatch: 'full', redirectTo: 'login' }        // /auth → /auth/login
{ path: '**', component: NotFound }                          // toute URL inconnue → 404
```

- `pathMatch: 'full'` est obligatoire pour une route vide `''` qui redirige, sinon elle correspondrait à **toutes** les URL préfixées par ce chemin.
- La route `'**'` (wildcard) doit être placée **en dernier** dans le tableau.

### 2.4 Routes paramétrées et query params

```ts
// Déclaration
{ path: 'reset-password', loadComponent: () => import('./reset-password/reset-password').then(m => m.ResetPassword) }
// URL : /auth/reset-password?token=abc123
```

Deux façons de lire les paramètres :

**A. Avec `withComponentInputBinding()` (recommandé, moderne)** — les paramètres de route, query params et `data` sont liés automatiquement aux `input()` du composant :

```ts
import { Component, input } from '@angular/core';

@Component({ /* … */ })
export class ResetPassword {
  readonly token = input<string>('');        // lié à ?token=…
  readonly returnUrl = input<string>('');    // lié à ?returnUrl=…
}
```

**B. Avec `ActivatedRoute`** (utile pour réagir aux changements ou lire `data`) :

```ts
import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({ /* … */ })
export class ResetPassword {
  private readonly route = inject(ActivatedRoute);
  protected readonly token = this.route.snapshot.queryParamMap.get('token') ?? '';
}
```

> ⚠️ **Piège** : `snapshot` lit la valeur **une fois** à la création du composant. Si la route peut changer sans que le composant soit recréé (même route, autre paramètre), utilisez `route.queryParamMap` (Observable) ou les `input()` réactifs.

> ⚠️ **Sécurité** : ne faites jamais confiance à un paramètre d'URL. `token`, `returnUrl`, `id` doivent être validés côté logique. Pour `returnUrl`, n'acceptez qu'un chemin interne commençant par `/` et **pas** par `//` (sinon redirection ouverte vers un site externe).

### 2.5 Titre de page et données statiques

```ts
{
  path: 'login',
  title: 'Connexion — Atelier Angular',
  loadComponent: () => import('./login/login').then((m) => m.Login),
  data: { layout: 'auth' },
}
```

- `title` met à jour `document.title` à chaque navigation (et fonctionne avec le SSR/prerender).
- `data` transporte des informations statiques lisibles via `ActivatedRoute` ou les `input()`.

---

## 3. Le plan de routes d'Atelier Angular

### 3.1 État réel en Phase 2 (ce qui tourne aujourd'hui)

La table de routage actuelle est plus simple que la cible : les écrans métier d'authentification et de dashboard n'existent pas encore. Les layouts sont visibles grâce à des **routes d'aperçu temporaires** (D-013) et les routes `/auth/login` et `/auth/register` affichent encore `ComingSoon` (D-011).

| URL | Layout | Page | Titre de l'onglet | Statut |
| --- | --- | --- | --- | --- |
| `/` | `PublicLayout` | `Home` | Atelier Angular — Apprendre Angular 22 en construisant | Définitif — `Prerender` |
| `/auth/login` | `PublicLayout` | `ComingSoon` | Connexion — Atelier Angular | Temporaire (D-011) — `Prerender` |
| `/auth/register` | `PublicLayout` | `ComingSoon` | Créer un compte — Atelier Angular | Temporaire (D-011) — `Prerender` |
| `/design-system` | `PublicLayout` | `DesignSystem` | Design system — Atelier Angular | Définitif — `Prerender` |
| `/design-system/preview/auth` | `AuthLayout` | `ComingSoon` | Aperçu AuthLayout — Atelier Angular | Temporaire (D-013) — `Prerender` |
| `/design-system/preview/dashboard` | `DashboardLayout` | redirection → `overview` | (redirection) | Temporaire (D-013) — `Prerender` |
| `/design-system/preview/dashboard/overview` | `DashboardLayout` | `ComingSoon` | Vue d’ensemble — Aperçu — Atelier Angular | Temporaire (D-013) — `Prerender` |
| `/design-system/preview/dashboard/profile` | `DashboardLayout` | `ComingSoon` | Profil — Aperçu — Atelier Angular | Temporaire (D-013) — `Prerender` |
| `/design-system/preview/dashboard/settings` | `DashboardLayout` | `ComingSoon` | Paramètres — Aperçu — Atelier Angular | Temporaire (D-013) — `Prerender` |
| `/**` (toute autre URL) | — (page autonome) | `NotFound` | Page introuvable — Atelier Angular | Définitif — `RenderMode.Server` + `status: 404` |

Points à retenir de l'état réel :

- `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts` existent déjà mais exportent des tableaux **vides** (`AUTH_ROUTES`, `DASHBOARD_ROUTES`) : ils ne sont pas encore branchés dans `app.routes.ts`.
- Les aperçus sont au **premier niveau** (hors branche publique) pour s'afficher sans header ni footer de `PublicLayout`.
- La wildcard `'**'` est en **dernière position** ; en production, un catch-all serveur renvoie un vrai statut HTTP 404 (voir §7 et [guide 06](./phase-2/06-not-found-routes-et-ssr.md)).
- `app.routes.spec.ts` (4 tests) verrouille la wildcard, les pages publiques + galerie, les aperçus et les tableaux de routes vides.

```ts
// src/app/app.routes.ts — squelette réel en Phase 2 (commentaires retirés)
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      { path: '', title: '…', loadComponent: () => import('./features/home/home').then((m) => m.Home) },
      { path: 'auth/login', title: 'Connexion — Atelier Angular', loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon), data: { pageTitle: 'Connexion', phase: 'Phase 3' } },
      { path: 'auth/register', title: 'Créer un compte — Atelier Angular', loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon), data: { pageTitle: 'Créer un compte', phase: 'Phase 3' } },
      { path: 'design-system', title: 'Design system — Atelier Angular', loadComponent: () => import('./features/design-system/design-system').then((m) => m.DesignSystem) },
    ],
  },
  { path: 'design-system/preview/auth', /* AuthLayout + ComingSoon */ },
  { path: 'design-system/preview/dashboard', /* DashboardLayout + redirection + 3 ComingSoon */ },
  { path: '**', title: 'Page introuvable — Atelier Angular', loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound) },
];
```

### 3.2 Tableau des URL — cible (Phases 3 à 6)

Le tableau ci-dessous décrit la **cible** une fois les pages d'authentification (Phase 3), les guards (Phase 4) et le dashboard (Phase 5) en place. Les colonnes « Rendu serveur (cible) » supposent la configuration finale de la Phase 6.

| URL | Composant | Layout | Guard | Lazy | Rendu serveur (cible) |
| --- | --- | --- | --- | --- | --- |
| `/` | `Home` | `PublicLayout` | — | oui | `Prerender` |
| `/auth` | redirection → `/auth/login` | `AuthLayout` | `guestGuard` | oui | `Client` |
| `/auth/login` | `Login` | `AuthLayout` | `guestGuard` | oui | `Client` |
| `/auth/register` | `Register` | `AuthLayout` | `guestGuard` | oui | `Client` |
| `/auth/verify-otp` | `OtpVerify` | `AuthLayout` | — (état vérifié dans la page) | oui | `Client` |
| `/auth/forgot-password` | `ForgotPassword` | `AuthLayout` | `guestGuard` | oui | `Client` |
| `/auth/reset-password` | `ResetPassword` | `AuthLayout` | — (token validé dans la page) | oui | `Client` |
| `/dashboard` | redirection → `/dashboard/overview` | `DashboardLayout` | `authGuard` | oui | `Client` |
| `/dashboard/overview` | `Overview` | `DashboardLayout` | `authGuard` | oui | `Client` |
| `/dashboard/profile` | `Profile` | `DashboardLayout` | `authGuard` | oui | `Client` |
| `/dashboard/settings` | `Settings` | `DashboardLayout` | `authGuard` | oui | `Client` |
| `/**` | `NotFound` | — (page autonome) | — | oui | `Prerender` |

**Pourquoi `guestGuard` sur `/auth` mais pas sur `verify-otp` et `reset-password` ?** Un utilisateur connecté n'a rien à faire sur login/register/forgot : on le renvoie au dashboard. En revanche, un utilisateur connecté qui clique sur un lien de réinitialisation (ou un compte en attente d'OTP) doit pouvoir ouvrir la page ; ces pages valident elles-mêmes leur état (token, challenge OTP) et affichent un message clair sinon.

### 3.3 `app.routes.ts` (cible commentée — Phases 3 à 6)

```ts
// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { authGuard } from './core/auth/guards/auth-guard';
import { guestGuard } from './core/auth/guards/guest-guard';

export const routes: Routes = [
  // ── Site public ────────────────────────────────────────────────
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      {
        path: '',
        title: 'Atelier Angular — Apprendre Angular en construisant',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
    ],
  },

  // ── Authentification (layout dédié + invité seulement) ────────
  {
    path: 'auth',
    canActivate: [guestGuard],
    loadComponent: () =>
      import('./shared/layout/auth-layout/auth-layout').then((m) => m.AuthLayout),
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },

  // ── Espace connecté (layout dédié + authentification requise) ─
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./shared/layout/dashboard-layout/dashboard-layout').then((m) => m.DashboardLayout),
    loadChildren: () =>
      import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
  },

  // ── 404 (toujours en dernier) ──────────────────────────────────
  {
    path: '**',
    title: 'Page introuvable — Atelier Angular',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
```

### 3.4 `features/auth/auth.routes.ts` (cible — Phase 3)

```ts
// src/app/features/auth/auth.routes.ts
import { Routes } from '@angular/router';

export const AUTH_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  {
    path: 'login',
    title: 'Connexion — Atelier Angular',
    loadComponent: () => import('./login/login').then((m) => m.Login),
  },
  {
    path: 'register',
    title: 'Créer un compte — Atelier Angular',
    loadComponent: () => import('./register/register').then((m) => m.Register),
  },
  {
    path: 'verify-otp',
    title: 'Vérification — Atelier Angular',
    loadComponent: () => import('./otp-verify/otp-verify').then((m) => m.OtpVerify),
  },
  {
    path: 'forgot-password',
    title: 'Mot de passe oublié — Atelier Angular',
    loadComponent: () => import('./forgot-password/forgot-password').then((m) => m.ForgotPassword),
  },
  {
    path: 'reset-password',
    title: 'Réinitialiser le mot de passe — Atelier Angular',
    loadComponent: () => import('./reset-password/reset-password').then((m) => m.ResetPassword),
  },
];
```

### 3.5 `features/dashboard/dashboard.routes.ts` (cible — Phase 5)

```ts
// src/app/features/dashboard/dashboard.routes.ts
import { Routes } from '@angular/router';

export const DASHBOARD_ROUTES: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'overview' },
  {
    path: 'overview',
    title: 'Vue d’ensemble — Atelier Angular',
    loadComponent: () => import('./overview/overview').then((m) => m.Overview),
  },
  {
    path: 'profile',
    title: 'Profil — Atelier Angular',
    loadComponent: () => import('./profile/profile').then((m) => m.Profile),
  },
  {
    path: 'settings',
    title: 'Paramètres — Atelier Angular',
    loadComponent: () => import('./settings/settings').then((m) => m.Settings),
  },
];
```

> 💡 **Pourquoi `loadChildren` avec un fichier `*.routes.ts` ?** Chaque domaine garde ses routes près de ses pages, `app.routes.ts` reste court, et tout le bloc auth/dashboard est chargé à la demande. C'est la structure recommandée dès qu'une feature a plusieurs pages.

---

## 4. Les guards : protéger les routes

> 📌 **État en Phase 2** : aucun guard n'existe encore (`core/auth/` n'est pas créé). Les exemples de cette section décrivent la **cible Phase 4**, quand `AuthService` et les sessions mock seront disponibles. Les routes `/dashboard/**` ne sont donc pas protégées pour l'instant.

Un **guard** est une fonction exécutée par le routeur avant d'activer une route. Elle retourne :

- `true` → navigation autorisée ;
- `false` → navigation annulée ;
- un `UrlTree` (via `router.createUrlTree([...])` ou `router.parseUrl('/…')`) → navigation **redirigée** vers cette URL ;
- une `Promise` ou un `Observable` de ces valeurs (pour les vérifications asynchrones).

### 4.1 `authGuard` — protéger `/dashboard`

```ts
// src/app/core/auth/guards/auth-guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth-service';

export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.isAuthenticated()) {
    return true;
  }

  // On mémorise la page demandée pour y revenir après connexion
  return router.createUrlTree(['/auth/login'], {
    queryParams: { returnUrl: state.url },
  });
};
```

### 4.2 `guestGuard` — rediriger un utilisateur déjà connecté

```ts
// src/app/core/auth/guards/guest-guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../auth-service';

export const guestGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);

  return auth.isAuthenticated() ? router.createUrlTree(['/dashboard']) : true;
};
```

### 4.3 Retour après connexion (`returnUrl`)

Dans `Login`, après un `auth.login()` réussi :

```ts
const returnUrl = this.returnUrl();
const safeUrl = returnUrl.startsWith('/') && !returnUrl.startsWith('//') ? returnUrl : '/dashboard';
await this.router.navigateByUrl(safeUrl);
```

> ⚠️ **Piège de sécurité** : sans le contrôle `startsWith('/') && !startsWith('//')`, un lien piégé `/auth/login?returnUrl=https://site-malveillant.example` pourrait rediriger l'utilisateur hors du site après connexion (open redirect).

### 4.4 Bonnes pratiques des guards

- **Fonctionnels** (`CanActivateFn`) plutôt que des classes : moins de code, `inject()` direct.
- **Pas de logique lourde** dans un guard : il interroge un service (`AuthService.isAuthenticated()` lit un signal).
- **SSR** : un guard qui lit `localStorage` doit passer par un service SSR-safe (voir doc 08). En rendu serveur, il n'y a pas de session : c'est pour cela que `/dashboard` est en `RenderMode.Client`.
- **Tester** les guards : `TestBed.runInInjectionContext(() => authGuard(route, state))` ou via `RouterTestingHarness`.

---

## 5. Lazy loading, préchargement et `@defer`

### 5.1 `loadComponent` et `loadChildren`

```ts
{
  path: 'login',
  loadComponent: () => import('./login/login').then((m) => m.Login),
}
```

- Le code de `Login` (TS + HTML + CSS) est placé dans un **chunk séparé** au build.
- Il n'est téléchargé que lorsque l'utilisateur navigue vers `/auth/login`.
- Résultat : un **premier chargement plus léger** (bon pour les Core Web Vitals), et des fonctionnalités isolées.

**Différence avec `component: Login`** : importé en haut du fichier, le composant est dans le bundle initial. On réserve l'import statique aux composants réellement nécessaires tout de suite (rare dans les routes).

### 5.2 Préchargement (optionnel, Phase 6)

```ts
import { provideRouter, withPreloading, PreloadAllModules } from '@angular/router';

provideRouter(routes, withPreloading(PreloadAllModules));
```

Une fois l'application initiale chargée, le routeur télécharge les chunks lazy en arrière-plan pour rendre les navigations suivantes instantanées. À utiliser quand le budget réseau le permet.

### 5.3 `@defer` : différer une partie d'un template

Le lazy loading route concerne les **pages**. Pour différer un **bloc lourd** dans une page (graphique, carte, tableau), on utilise `@defer` :

```html
@defer (on viewport) {
  <app-progress-chart />
} @placeholder {
  <div class="h-64 animate-pulse rounded-2xl bg-slate-100"></div>
} @loading (minimum 150ms) {
  <app-spinner />
} @error {
  <p class="text-sm text-red-600">Impossible de charger le graphique.</p>
}
```

Candidats dans notre dashboard (Phase 5+) : graphique de progression, liste d'activité avancée, éventuel éditeur riche. Détails : [05 — Composants & templates](./05-composants-pages-templates.md).

---

## 6. Naviguer : parcours complets

### 6.1 Visiteur → connexion → dashboard

```mermaid
flowchart LR
    A["/dashboard/overview"] --> B{"authGuard"}
    B -- "non connecté" --> C["Redirection /auth/login?returnUrl=/dashboard/overview"]
    C --> D["Login"]
    D -- "succès" --> E["navigateByUrl(returnUrl)"]
    E --> B
    B -- "connecté" --> F["Overview"]
    D -- "échec" --> G["Message d'erreur inline"]
```

### 6.2 Visiteur connecté → `/auth/login`

`guestGuard` détecte la session → `UrlTree` vers `/dashboard` → l'utilisateur ne voit jamais le formulaire de connexion.

### 6.3 OTP après inscription

```mermaid
flowchart LR
    R["/auth/register"] -- "submit OK" --> O["navigate /auth/verify-otp?email=..."]
    O -- "code valide" --> D["AuthService ouvre la session"]
    D --> H["/dashboard/overview"]
    O -- "code invalide / expiré" --> O2["Message + réessayer / renvoyer"]
```

Les règles détaillées (expiration, tentatives, renvoi) sont dans [07 — Formulaires & auth](./07-formulaires-auth-mock.md).

---

## 7. Routage et SSR : les modes de rendu serveur

Le fichier `src/app/app.routes.server.ts` indique, **par route**, comment Angular doit rendre la page côté serveur.

### 7.1 État réel en Phase 2

```ts
// src/app/app.routes.server.ts — état réel en Phase 2 (commentaires retirés)
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  { path: '', renderMode: RenderMode.Prerender },
  { path: 'auth/login', renderMode: RenderMode.Prerender },
  { path: 'auth/register', renderMode: RenderMode.Prerender },
  { path: 'design-system', renderMode: RenderMode.Prerender },
  { path: 'design-system/preview/auth', renderMode: RenderMode.Prerender },
  { path: 'design-system/preview/dashboard', renderMode: RenderMode.Prerender },
  { path: 'design-system/preview/dashboard/overview', renderMode: RenderMode.Prerender },
  { path: 'design-system/preview/dashboard/profile', renderMode: RenderMode.Prerender },
  { path: 'design-system/preview/dashboard/settings', renderMode: RenderMode.Prerender },
  { path: '**', renderMode: RenderMode.Server, status: 404 },
];
```

- **9 entrées `Prerender` explicites** : toutes les pages statiques connues en Phase 2 (accueil, pages provisoires, galerie, aperçus). L'entrée `design-system/preview/dashboard` traite la redirection vers `overview` ; elle ne produit pas de fichier HTML, d'où le message de build **`Prerendered 8 static routes.`**.
- **Catch-all `'**'` en `RenderMode.Server` avec `status: 404`** : Angular exécute le routeur côté serveur à la demande, rend `NotFound` et renvoie un vrai statut HTTP 404 pour `/inconnu` ou `/foo/bar`.
- **Pourquoi pas `'**'` en `Prerender` ?** Angular ignore les routes contenant `*` lors du pré-rendu : aucune page 404 n'est générée et Express répond `Cannot GET /inconnu`. Une route qui redirige doit par ailleurs avoir sa propre entrée `Prerender`, sinon le catch-all `Server` 404 l'attrape et le build échoue (`The '404' status code is not a valid redirect response code…`).
- **`allowedHosts`** : `angular.json` contient `"allowedHosts": ["localhost", "127.0.0.1"]` ; une liste vide bloquait le serveur SSR local avec `URL with hostname "localhost" is not allowed.` (D-016).
- **Tests** : `app.routes.server.spec.ts` (3 tests) vérifie le catch-all `Server` 404 en dernier, la liste exacte des 9 chemins `Prerender` et l'absence de `status` sur les routes pré-rendues.

> 💡 Détails, erreurs et vérifications curl : [guide 06 — 404, routes, aperçus et SSR](./phase-2/06-not-found-routes-et-ssr.md) et [09 — Serveur, SSR & configuration](./09-serveur-ssr-configuration.md).

### 7.2 Configuration cible (Phases 3 et 6)

Une fois les vraies pages d'authentification et le dashboard branchés, la cible est de rendre les écrans qui dépendent du navigateur (`localStorage`, session) en `Client`, tout en gardant les pages publiques pré-rendues :

```ts
// src/app/app.routes.server.ts (cible Phase 6)
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Accueil public : HTML pré-généré au build (rapide, SEO)
  { path: '', renderMode: RenderMode.Prerender },

  // Auth et dashboard dépendent du navigateur (localStorage, session) :
  // rendu côté client uniquement
  { path: 'auth/**', renderMode: RenderMode.Client },
  { path: 'dashboard/**', renderMode: RenderMode.Client },

  // Par défaut / page 404 : pré-généré
  { path: '**', renderMode: RenderMode.Prerender },
];
```

| Mode | Signification | Routes adaptées |
| --- | --- | --- |
| `RenderMode.Prerender` | HTML généré **au moment du build** (SSG). | Pages publiques stables. |
| `RenderMode.Server` | HTML généré **à chaque requête** par le serveur, avec possibilité de fixer un statut HTTP. | Contenu personnalisé/SEO dynamique, 404 réelle. |
| `RenderMode.Client` | Seule une coquille est servie ; le navigateur rend la page. | Dashboard, auth, pages dépendant de `localStorage`. |

> ⚠️ **Pourquoi `/dashboard` en `Client` ?** Le serveur ne connaît ni le `localStorage` ni la session de l'utilisateur. S'il pré-rendait le dashboard, il produirait un HTML « déconnecté » puis le navigateur le remplacerait — au mieux un flash, au pire une erreur d'hydratation. Le rendu client est le choix sûr pour tout ce qui dépend de l'état local.
>
> ⚠️ **Cible à revalider au build** : la Phase 2 a montré qu'une wildcard `**` en `Prerender` ne rend pas `NotFound` pour une URL inconnue (D-015). En Phase 6, si l'on veut conserver un vrai statut HTTP 404 en production, il faudra garder un catch-all `Server` avec `status: 404` plutôt que `Prerender` — la décision D-010 (« 404 en Prerender ») devra être réconciliée avec ce comportement observé.
>
> Le fonctionnement complet (Express, `server.ts`, hydratation) est dans [09 — Serveur, SSR & configuration](./09-serveur-ssr-configuration.md).

---

## 8. Tester le routage

```ts
// Exemple de test de guard (Vitest + TestBed)
import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { provideRouter } from '@angular/router';
import { authGuard } from './auth-guard';
import { AuthService } from '../auth-service';
import { signal } from '@angular/core';

describe('authGuard', () => {
  it('redirige un visiteur vers la page de connexion', () => {
    const isAuthenticated = signal(false);
    TestBed.configureTestingModule({
      providers: [
        provideRouter([]),
        { provide: AuthService, useValue: { isAuthenticated } },
      ],
    });

    const result = TestBed.runInInjectionContext(() =>
      authGuard({} as never, { url: '/dashboard/overview' } as never),
    );

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toContain('/auth/login');
  });
});
```

Autres tests utiles (Phase 4/6) :
- `RouterTestingHarness` pour naviguer vers une route et vérifier le composant rendu ;
- tester qu'une URL inconnue affiche `NotFound` ;
- tester que `guestGuard` redirige un utilisateur connecté.

**Tests de configuration déjà en place (Phase 2)** : `app.routes.spec.ts` vérifie notamment que la wildcard reste la dernière, avec son titre :

```ts
import { routes } from './app.routes';

it('should keep the wildcard 404 route last with its title', () => {
  const last = routes.at(-1);
  expect(last?.path).toBe('**');
  expect(last?.title).toBe('Page introuvable — Atelier Angular');
});
```

`app.routes.server.spec.ts` vérifie de son côté la configuration serveur : catch-all `RenderMode.Server` avec `status: 404`, liste exacte des 9 chemins `Prerender`, et absence de `status` sur les routes pré-rendues. Comme `ServerRoute` est une union discriminée, le test affine l'accès au statut : `last && 'status' in last ? last.status : undefined`.

---

## 9. Erreurs fréquentes & pièges

| Symptôme | Cause | Solution |
| --- | --- | --- |
| La page est vide, pas d'erreur | Composant affiché hors d'un `<router-outlet />`, ou outlet manquant dans le layout | Vérifier `<router-outlet />` dans `app.html` **et** dans le layout parent |
| `NG04002: Cannot match any routes` | URL sans route correspondante | Vérifier l'ordre, les `path`, la wildcard `'**'` |
| La redirection `''` boucle | `pathMatch: 'full'` oublié sur un enfant | Ajouter `pathMatch: 'full'`, ou rendre la redirection relative correcte |
| Le guard ne redirige pas | Retour `false` au lieu d'un `UrlTree` | Retourner `router.createUrlTree([...])` |
| `NullInjectorError: No provider for Router` | Guard testé hors contexte d'injection | `TestBed.runInInjectionContext(...)` ou navigation réelle |
| Le layout parent ne s'affiche pas | Route enfant déclarée hors du tableau `children` du layout | Imbriquer correctement via `children` / `loadChildren` |
| Le titre d'onglet ne change pas | `title` absent de la route | Ajouter `title` sur chaque route de page |
| `routerLink` casse le style du bouton | Le lien ne ressemble pas à un bouton | Styler le `<a>` ou utiliser un `<button>` avec `router.navigate` |
| Erreur d'hydratation sur une page | Page dépendant du navigateur rendue côté serveur | Passer la route en `RenderMode.Client` |

---

## 10. Checklist routage (avant de déclarer une page terminée)

- [ ] La page est dans `features/<domaine>/<page>/` et générée avec la CLI.
- [ ] Sa route est déclarée dans le bon fichier (`app.routes.ts` ou `<domaine>.routes.ts`).
- [ ] Elle est en **lazy** (`loadComponent`), avec un `title` complet.
- [ ] Le layout parent contient bien `<router-outlet />`.
- [ ] Les guards nécessaires sont posés (`authGuard`, `guestGuard`) et testés.
- [ ] Les paramètres (`token`, `returnUrl`, `email`) sont lus via `input()` ou `ActivatedRoute` **et validés**.
- [ ] La navigation utilise `routerLink` ou `Router.navigate` (jamais `href` en dur).
- [ ] La route `'**'` existe et renvoie une vraie page 404.
- [ ] Le mode de rendu serveur est cohérent dans `app.routes.server.ts`.
- [ ] Le titre de l'onglet et le retour navigateur (back/forward) fonctionnent.

## 🧪 À faire (Phase 2 → 3)

1. Sans coder, écrivez sur papier le trajet de `/` vers `/auth/login`, puis vers `/dashboard/settings` : quels layouts, quels outlets, quels guards ?
2. Ouvrez `app.routes.ts` et repérez la branche publique, les aperçus temporaires et la wildcard ; comparez avec le tableau cible du §3.2.
3. Répondez : *pourquoi `loadComponent` réduit-il le temps de chargement initial ?*
4. Ouvrez `app.routes.server.ts` et expliquez pourquoi la wildcard est en `RenderMode.Server` avec `status: 404` en Phase 2, et pourquoi une route qui redirige doit avoir sa propre entrée `Prerender`.
5. Générez en `--dry-run` : `npx ng g component features/not-found` et `npx ng g guard core/auth/guards/auth`. Notez les noms de fichiers obtenus.

## 📚 Sources

- [angular.dev — Routing overview](https://angular.dev/guide/routing)
- [angular.dev — Define routes](https://angular.dev/guide/routing/define-routes)
- [angular.dev — Route loading strategies](https://angular.dev/guide/routing/loading-strategies)
- [angular.dev — Read route state](https://angular.dev/guide/routing/read-route-state)
- [angular.dev — Common routing tasks](https://angular.dev/guide/routing/common-router-tasks)
- [angular.dev — Rendering strategies](https://angular.dev/guide/routing/rendering-strategies)
- [angular.dev — Deferred loading with @defer](https://angular.dev/guide/templates/defer)

➡️ Suivant : [05 — Composants, pages, templates](./05-composants-pages-templates.md)
