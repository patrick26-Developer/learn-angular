# Étape 6 — 404, routes, aperçus et SSR

> **Objectif** — Comprendre la page `NotFound`, la route wildcard `'**'`, les fichiers de routes vides `auth.routes.ts` / `dashboard.routes.ts`, les routes temporaires d'aperçu des layouts, et la configuration SSR qui renvoie un **vrai statut HTTP 404** pour toute URL inconnue (`app.routes.server.ts`, `allowedHosts`).

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commits** : `b02bd4d` — `feat(routing): add not found page, layout previews and wildcard route` · `45ad421` — `fix(ssr): allow local hosts and render 404 for unknown routes`
- **Prérequis** : [04 — Routage & navigation](../04-routage-navigation.md), [09 — Serveur, SSR & configuration](../09-serveur-ssr-configuration.md), [Étape 4 — AuthLayout](./04-auth-layout.md), [Étape 5 — DashboardLayout](./05-dashboard-layout.md)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner, lancer et vérifier

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install

# Développement (CSR + serveur de dev) : http://localhost:4200
npm start

# Tests unitaires
npm test -- --watch=false

# Build de production (pré-rendu + serveur SSR)
npm run build

# Serveur de production : http://localhost:4000
npm run serve:ssr:learn-angular
```

Une fois le serveur de production lancé, testez dans un autre terminal :

```bash
curl -i http://localhost:4000/
curl -i http://localhost:4000/design-system
curl -i -L http://localhost:4000/design-system/preview/dashboard
curl -i http://localhost:4000/inconnu
```

---

## 1. La page `NotFound`

### 1.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`not-found.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/not-found/not-found.ts) | Composant autonome `NotFound`, importe `RouterLink`. |
| [`not-found.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/not-found/not-found.html) | Page 404 plein écran, sans header ni footer de layout. |
| [`not-found.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/not-found/not-found.spec.ts) | 3 tests : création, `h1` unique + 404 décoratif + liens de sortie, absence de header/footer. |

### 1.2 Le template

```html
<!-- not-found.html — version simplifiée -->
<main class="flex min-h-screen flex-col items-center justify-center bg-surface px-4 py-16 text-center sm:px-6">
  <a routerLink="/" aria-label="Atelier Angular — Accueil">…logo…</a>
  <p aria-hidden="true" class="… bg-linear-to-br from-brand-500 to-brand-700 bg-clip-text text-7xl font-extrabold text-transparent sm:text-8xl">404</p>
  <h1 class="…">Cette page n'existe pas (ou plus).</h1>
  <p class="…">L'adresse demandée est peut-être erronée, ou la page a été déplacée. Revenez à l'accueil pour continuer à découvrir Angular, ou connectez-vous pour retrouver votre espace apprenant.</p>
  <div class="…">
    <a routerLink="/">Retour à l'accueil</a>
    <a routerLink="/auth/login">Se connecter</a>
  </div>
</main>
```

Choix de conception :

- **Page autonome, sans layout** : elle est routée au premier niveau de `app.routes.ts`, en dehors de `PublicLayout`. Ni header ni footer : l'utilisateur n'est pas distrait par une navigation qui pourrait pointer vers des pages inexistantes.
- **Le grand « 404 » est décoratif** (`aria-hidden="true"`) : le titre `h1` « Cette page n'existe pas (ou plus). » porte le sens pour les lecteurs d'écran et le référencement.
- **Deux issues** : retour à l'accueil et connexion. On ne laisse jamais l'utilisateur dans un cul-de-sac.
- **Aucun `h1` superflu** : un seul titre de niveau 1, comme sur toutes les pages du site.

### 1.3 Tests (`not-found.spec.ts`)

- `should create` : le composant se crée.
- `should render a single h1, a decorative 404 and exit links` : un seul `h1`, le 404 est `aria-hidden`, les liens `/` et `/auth/login` existent.
- `should be a standalone page without layout header or footer` : aucun `<header>` ni `<footer>` de layout dans le composant.

---

## 2. Les fichiers de routes

### 2.1 `features/auth/auth.routes.ts` et `features/dashboard/dashboard.routes.ts`

En Phase 2, ces deux fichiers existent déjà à leur emplacement définitif, avec un tableau **volontairement vide** :

```ts
// src/app/features/auth/auth.routes.ts
import { Routes } from '@angular/router';

// FR : Routes enfants de l'espace d'authentification (AUTH_ROUTES). | EN: Child routes of the authentication area (AUTH_ROUTES).
// FR : Vide en Phase 2 : les écrans Login, Register, OtpVerify, ForgotPassword et ResetPassword | EN: Empty in Phase 2: the Login, Register, OtpVerify, ForgotPassword and ResetPassword screens.
// FR : seront branchés en Phase 3 sous le chemin /auth avec AuthLayout. | EN: will be wired in Phase 3 under the /auth path with AuthLayout.
export const AUTH_ROUTES: Routes = [];
```

```ts
// src/app/features/dashboard/dashboard.routes.ts
import { Routes } from '@angular/router';

// FR : Routes enfants de l'espace connecté (DASHBOARD_ROUTES). | EN: Child routes of the dashboard area (DASHBOARD_ROUTES).
// FR : Vide en Phase 2 : les écrans Overview, Profile et Settings seront branchés en Phase 3 | EN: Empty in Phase 2: the Overview, Profile and Settings screens will be wired in Phase 3.
// FR : sous le chemin /dashboard avec DashboardLayout et authGuard. | EN: under the /dashboard path with DashboardLayout and authGuard.
export const DASHBOARD_ROUTES: Routes = [];
```

Pourquoi les créer vides maintenant ?

1. **Préparer l'architecture** : les dossiers `features/auth/` et `features/dashboard/` existent, les noms exportés (`AUTH_ROUTES`, `DASHBOARD_ROUTES`) sont fixés et testés.
2. **Ne pas câbler de pages inexistantes** : si `app.routes.ts` chargeait `loadChildren` vers un tableau vide, `/auth` et `/dashboard` ne correspondraient à rien et tomberaient en 404 — ou pire, le build pourrait échouer selon les modes de rendu.
3. **Le test `app.routes.spec.ts`** vérifie que `AUTH_ROUTES` et `DASHBOARD_ROUTES` sont bien des tableaux vides en Phase 2. En Phase 3, ce test évoluera avec les vraies routes.

### 2.2 `app.routes.ts` — état réel en Phase 2

```ts
// src/app/app.routes.ts — version simplifiée, commentaires retirés
export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./shared/layout/public-layout/public-layout').then((m) => m.PublicLayout),
    children: [
      {
        path: '',
        title: 'Atelier Angular — Apprendre Angular 22 en construisant',
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
      {
        path: 'auth/login',
        title: 'Connexion — Atelier Angular',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Connexion', phase: 'Phase 3' },
      },
      {
        path: 'auth/register',
        title: 'Créer un compte — Atelier Angular',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Créer un compte', phase: 'Phase 3' },
      },
      {
        path: 'design-system',
        title: 'Design system — Atelier Angular',
        loadComponent: () =>
          import('./features/design-system/design-system').then((m) => m.DesignSystem),
      },
    ],
  },

  // Aperçu temporaire de AuthLayout (D-013)
  {
    path: 'design-system/preview/auth',
    title: 'Aperçu AuthLayout — Atelier Angular',
    loadComponent: () =>
      import('./shared/layout/auth-layout/auth-layout').then((m) => m.AuthLayout),
    children: [
      {
        path: '',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Aperçu AuthLayout', phase: 'Phase 3' },
      },
    ],
  },

  // Aperçu temporaire de DashboardLayout (D-013)
  {
    path: 'design-system/preview/dashboard',
    title: 'Aperçu DashboardLayout — Atelier Angular',
    loadComponent: () =>
      import('./shared/layout/dashboard-layout/dashboard-layout').then((m) => m.DashboardLayout),
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'overview' },
      {
        path: 'overview',
        title: 'Vue d’ensemble — Aperçu — Atelier Angular',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Vue d’ensemble', phase: 'Phase 3' },
      },
      {
        path: 'profile',
        title: 'Profil — Aperçu — Atelier Angular',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Profil', phase: 'Phase 3' },
      },
      {
        path: 'settings',
        title: 'Paramètres — Aperçu — Atelier Angular',
        loadComponent: () => import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        data: { pageTitle: 'Paramètres', phase: 'Phase 3' },
      },
    ],
  },

  // Wildcard 404, toujours en dernier
  {
    path: '**',
    title: 'Page introuvable — Atelier Angular',
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
```

### 2.3 Tableau des URL en Phase 2

| URL | Layout | Page | Titre de l'onglet | Statut |
| --- | --- | --- | --- | --- |
| `/` | `PublicLayout` | `Home` | Atelier Angular — Apprendre Angular 22 en construisant | Définitif |
| `/auth/login` | `PublicLayout` | `ComingSoon` | Connexion — Atelier Angular | Temporaire (D-011) |
| `/auth/register` | `PublicLayout` | `ComingSoon` | Créer un compte — Atelier Angular | Temporaire (D-011) |
| `/design-system` | `PublicLayout` | `DesignSystem` | Design system — Atelier Angular | Définitif |
| `/design-system/preview/auth` | `AuthLayout` | `ComingSoon` | Aperçu AuthLayout — Atelier Angular | Temporaire (D-013) |
| `/design-system/preview/dashboard` | `DashboardLayout` | redirection → `overview` | (redirection) | Temporaire (D-013) |
| `/design-system/preview/dashboard/overview` | `DashboardLayout` | `ComingSoon` | Vue d’ensemble — Aperçu — Atelier Angular | Temporaire (D-013) |
| `/design-system/preview/dashboard/profile` | `DashboardLayout` | `ComingSoon` | Profil — Aperçu — Atelier Angular | Temporaire (D-013) |
| `/design-system/preview/dashboard/settings` | `DashboardLayout` | `ComingSoon` | Paramètres — Aperçu — Atelier Angular | Temporaire (D-013) |
| Toute autre URL | — | `NotFound` | Page introuvable — Atelier Angular | Définitif |

### 2.4 Pourquoi la wildcard est-elle toujours en dernier ?

Le routeur Angular évalue les routes **dans l'ordre** et s'arrête à la première correspondance complète. `'**'` correspond à **tout**. Placée avant une autre route, elle l'« avalerait » : `/design-system` afficherait la 404. En la gardant en dernière position, toutes les routes connues gagnent et seules les URL inconnues atteignent `NotFound`.

Le test `should keep the wildcard 404 route last with its title` verrouille cette règle : il lit `routes.at(-1)` et vérifie `path === '**'` et le `title`.

### 2.5 Pourquoi des routes d'aperçu au premier niveau (D-013) ?

- `AuthLayout` et `DashboardLayout` doivent être visibles et testables **avant** que les pages d'authentification (Phase 3) et le dashboard (Phase 5) existent.
- Les routes d'aperçu sont placées **hors de la branche publique** : `AuthLayout` et `DashboardLayout` s'affichent donc sans header ni footer de `PublicLayout`.
- Elles utilisent `ComingSoon` comme enfant : ce composant lit `pageTitle` et `phase` via `withComponentInputBinding()`, ce qui vérifie le layout **et** la liaison de données de route.
- Les titres contiennent « Aperçu » pour qu'on ne les confonde pas avec les futures pages réelles.
- **Retrait** : en Phase 3, les vraies routes `/auth/**` et `/dashboard/**` arrivent ; ces aperçus et leurs entrées SSR sont supprimés (et les liens de la galerie `/design-system` avec).

---

## 3. SSR : pré-rendu explicite et vrai 404

### 3.1 `app.routes.server.ts`

```ts
// src/app/app.routes.server.ts — version simplifiée, commentaires retirés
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
  {
    path: '**',
    renderMode: RenderMode.Server,
    status: 404,
  },
];
```

### 3.2 Ce que fait cette configuration

| Route serveur | Mode | Résultat |
| --- | --- | --- |
| 9 chemins statiques (accueil, pages provisoires, galerie, aperçus) | `Prerender` | HTML généré au build dans `dist/learn-angular/browser/`. |
| `design-system/preview/dashboard` | `Prerender` | Angular traite la redirection vers `overview` au build (elle ne produit pas de page HTML, d'où « 8 static routes »). |
| `'**'` | `Server` + `status: 404` | Toute URL non pré-rendue est rendue à la demande par le serveur : Angular exécute le routeur côté serveur, affiche `NotFound` et renvoie le statut HTTP **404**. |

> ⚠️ **Pourquoi ne pas mettre `'**'` en `Prerender` ?** Le pré-rendu ne connaît que les routes listées au build. Une wildcard `Prerender` ne génère pas de HTML pour `/inconnu` : la requête tombe dans le vide et Express répond `Cannot GET /inconnu` (une erreur texte, sans la page 404 Angular). Il faut donc un catch-all `Server` pour que le serveur rende `NotFound` à la demande.

### 3.3 Les trois pièges rencontrés (et leur solution)

| Piège | Message / symptôme | Cause | Solution |
| --- | --- | --- | --- |
| **Hôte bloqué en SSR** | HTTP 400 : `URL with hostname "localhost" is not allowed.` | `angular.json` contenait `security.allowedHosts: []` : `AngularNodeAppEngine` refuse alors **tous** les hôtes, y compris `localhost`. | `"allowedHosts": ["localhost", "127.0.0.1"]` dans `angular.json`. En production, ajouter le vrai domaine (Phase 7). |
| **404 invisible en production** | `Cannot GET /inconnu` (Express) | La wildcard `'**'` était en `Prerender` : Angular ignore les routes contenant `*` au pré-rendu et aucune route serveur ne prenait le relais. | Catch-all `'**'` en `RenderMode.Server` avec `status: 404`. |
| **Redirection incompatible avec un catch-all 404** | Build en échec : `The '404' status code is not a valid redirect response code. Please use one of the following redirect response codes: 301, 302, 303, 307, 308.` | La route cliente `design-system/preview/dashboard` redirige vers `overview` ; le catch-all serveur `404` l'attrapait car elle n'avait pas d'entrée serveur explicite. | Déclarer explicitement `design-system/preview/dashboard` en `Prerender` (comme toutes les pages statiques) pour que la redirection soit traitée au build. |

Détail TypeScript : dans `app.routes.server.spec.ts`, `ServerRoute` est une union discriminée. Écrire `last?.status` ne compile pas (« `Property 'status' does not exist on type 'ServerRoute'` ») car toutes les variantes n'ont pas `status`. Le test utilise un affinage :

```ts
expect(last && 'status' in last ? last.status : undefined).toBe(404);
```

### 3.4 `angular.json` — hôtes autorisés

```jsonc
"security": {
  "allowedHosts": ["localhost", "127.0.0.1"]
}
```

- Cette option protège contre les attaques par en-tête `Host` en SSR : Angular ne répond qu'aux hôtes listés.
- En développement (`npm start`) et en production locale (`npm run serve:ssr:learn-angular`), `localhost` et `127.0.0.1` suffisent.
- Au déploiement (Phase 7), remplacez-les ou complétez-les par le domaine réel ; ne mettez jamais `"*"` sans comprendre le risque.

### 3.5 Développement vs production : deux comportements pour une URL inconnue

| Contexte | Requête `/inconnu` | Ce que voit l'utilisateur |
| --- | --- | --- |
| `npm start` (serveur de dev, `http://localhost:4200`) | HTTP **200** (coquille cliente), puis Angular rend `NotFound` côté navigateur et met le `title` à jour. | Page 404 correcte, mais le statut HTTP n'est pas 404 (comportement du serveur de dev). |
| `npm run serve:ssr:learn-angular` (production, `http://localhost:4000`) | HTTP **404** avec le HTML SSR de `NotFound` et le bon `<title>`. | Page 404 complète dès la première réponse, statut 404 pour les robots et outils. |

C'est pourquoi la vérification finale se fait **toujours** sur le serveur de production après `npm run build`.

### 3.6 Tests de la configuration

`app.routes.spec.ts` (4 tests) :

- `should keep the wildcard 404 route last with its title`
- `should expose the public pages and the design system gallery`
- `should declare the temporary layout preview routes`
- `should export empty domain route arrays for Phase 3`

`app.routes.server.spec.ts` (3 tests) :

- `should end with a server-rendered 404 catch-all` : dernière route `'**'`, `RenderMode.Server`, `status === 404`.
- `should prerender the static pages and previews` : liste exacte des 9 chemins `Prerender`.
- `should not attach a status code to prerendered routes` : aucune route `Prerender` ne porte de `status` (Angular l'interdit).

> 💡 **Pourquoi tester la configuration serveur ?** Une régression (wildcard supprimée, `status` oublié, route d'aperçu non déclarée) ne se voit pas toujours dans les tests de composants : elle se manifeste au build ou en production. Ces tests rapides verrouillent la forme attendue de `serverRoutes`.

---

## 4. Vérification complète

```bash
npm test -- --watch=false
npm run build
npm run serve:ssr:learn-angular
```

Résultats attendus au build :

- `Prerendered 8 static routes.`
- Bundle initial : **330,93 kB** brut / **85,30 kB** transféré (budget : 500 kB avertissement, 1 MB erreur).
- Chunks lazy : `design-system` 29,45 kB, `home` 20,35 kB, `public-layout` 10,96 kB, `dashboard-layout` 10,84 kB, `auth-layout` 5,03 kB, `not-found` 2,69 kB, `coming-soon` 2,39 kB.

Statuts HTTP attendus sur `http://localhost:4000` :

| Requête | Statut | Titre dans le HTML |
| --- | --- | --- |
| `/` | 200 | Atelier Angular — Apprendre Angular 22 en construisant |
| `/design-system` | 200 | Design system — Atelier Angular |
| `/design-system/preview/auth` | 200 | Aperçu AuthLayout — Atelier Angular |
| `/design-system/preview/dashboard` | 200 après redirection | Vue d’ensemble — Aperçu — Atelier Angular |
| `/design-system/preview/dashboard/profile` | 200 | Profil — Aperçu — Atelier Angular |
| `/design-system/preview/dashboard/settings` | 200 | Paramètres — Aperçu — Atelier Angular |
| `/inconnu` ou `/foo/bar` | **404** | **Page introuvable — Atelier Angular** |

---

## 5. Vérifier et s'entraîner

### Exercices

1. Expliquer pourquoi une wildcard `'**'` en `Prerender` ne produit pas de 404 Angular en production. Quelle est la différence avec `RenderMode.Server` ?
2. Pourquoi la route `design-system/preview/dashboard` doit-elle être déclarée en `Prerender` pour que le build accepte le catch-all `Server` avec `status: 404` ?
3. Lire l'erreur TypeScript `Property 'status' does not exist on type 'ServerRoute'` et expliquer le rôle du narrowing `'status' in last`.
4. Que se passe-t-il si vous retirez `"localhost"` de `security.allowedHosts` puis relancez le serveur SSR ? Relevez le message exact.
5. En Phase 3, quelles entrées de `app.routes.server.ts` devront passer en `RenderMode.Client` ? Pourquoi ? (Relire la décision D-010 et le doc 09.)

---

## 📚 Sources

- [angular.dev — Server-side & hybrid rendering](https://angular.dev/guide/ssr)
- [angular.dev — Rendering strategies / Server routes](https://angular.dev/guide/routing/rendering-strategies)
- [angular.dev — `RenderMode`](https://angular.dev/api/ssr/RenderMode)
- [angular.dev — Security best practices (`allowedHosts`)](https://angular.dev/best-practices/security)
- [angular.dev — Wildcard routes](https://angular.dev/guide/routing/define-routes#wildcard-routes)
- [MDN — HTTP 404 Not Found](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/404)
- Code source : [`app.routes.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/app.routes.ts) · [`app.routes.server.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/app.routes.server.ts) · [`not-found`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/features/not-found) · [`angular.json`](https://github.com/patrick26-Developer/learn-angular/blob/main/angular.json)

⬅️ Précédent : [Étape 5 — DashboardLayout](./05-dashboard-layout.md) · ➡️ Suivant : [Étape 7 — La galerie /design-system](./07-galerie-design-system.md)
