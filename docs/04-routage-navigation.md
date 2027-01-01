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

## 3. Le plan de routes d'Atelier Angular (cible)

### 3.1 Tableau des URL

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

### 3.2 `app.routes.ts` (cible commentée)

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

### 3.3 `features/auth/auth.routes.ts` (cible)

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

### 3.4 `features/dashboard/dashboard.routes.ts` (cible)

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

Le fichier `src/app/app.routes.server.ts` indique, **par route**, comment Angular doit rendre la page côté serveur. Configuration cible :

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
| `RenderMode.Prerender` | HTML généré **au moment du build** (SSG). | Pages publiques stables, 404. |
| `RenderMode.Server` | HTML généré **à chaque requête** par le serveur. | Contenu personnalisé/SEO dynamique. |
| `RenderMode.Client` | Seule une coquille est servie ; le navigateur rend la page. | Dashboard, auth, pages dépendant de `localStorage`. |

> ⚠️ **Pourquoi `/dashboard` en `Client` ?** Le serveur ne connaît ni le `localStorage` ni la session de l'utilisateur. S'il pré-rendait le dashboard, il produirait un HTML « déconnecté » puis le navigateur le remplacerait — au mieux un flash, au pire une erreur d'hydratation. Le rendu client est le choix sûr pour tout ce qui dépend de l'état local.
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

## 🧪 À faire (Phase 1 → 2)

1. Sans coder, écrivez sur papier le trajet de `/` vers `/auth/login`, puis vers `/dashboard/settings` : quels layouts, quels outlets, quels guards ?
2. Ouvrez `app.routes.ts` (vide) et visualisez-y le tableau cible ci-dessus.
3. Répondez : *pourquoi `loadComponent` réduit-il le temps de chargement initial ?*
4. Générez en `--dry-run` : `npx ng g component features/not-found` et `npx ng g guard core/auth/guards/auth`. Notez les noms de fichiers obtenus.

## 📚 Sources

- [angular.dev — Routing overview](https://angular.dev/guide/routing)
- [angular.dev — Define routes](https://angular.dev/guide/routing/define-routes)
- [angular.dev — Route loading strategies](https://angular.dev/guide/routing/loading-strategies)
- [angular.dev — Read route state](https://angular.dev/guide/routing/read-route-state)
- [angular.dev — Common routing tasks](https://angular.dev/guide/routing/common-router-tasks)
- [angular.dev — Rendering strategies](https://angular.dev/guide/routing/rendering-strategies)
- [angular.dev — Deferred loading with @defer](https://angular.dev/guide/templates/defer)

➡️ Suivant : [05 — Composants, pages, templates](./05-composants-pages-templates.md)
