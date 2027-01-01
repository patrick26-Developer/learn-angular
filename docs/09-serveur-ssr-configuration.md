# 09 — Serveur, SSR & configuration

> 🎯 **Objectif** — Comprendre le rendu côté serveur (SSR), le pré-rendu (prerender) et l'hydratation tels qu'ils sont configurés dans ce dépôt ; savoir lire et modifier `server.ts`, `app.routes.server.ts`, `angular.json`, `package.json` et tous les `tsconfig*.json` ; connaître le rôle de chaque fichier `.json` ; construire, tester et déployer l'application sans mystère.

---

## 1. Les quatre modes de rendu

| Mode | Où le HTML est généré | Quand | Avantages | Limites |
| --- | --- | --- | --- | --- |
| **CSR** (Client-Side Rendering) | Dans le navigateur | À l'exécution, après chargement du JS | Simple, hébergement statique | Premier affichage plus lent, SEO dépendant de l'exécution JS |
| **SSR** (Server-Side Rendering) | Sur le serveur Node | À chaque requête | HTML immédiat, SEO, contenu par requête | Coût serveur, contraintes (pas de `localStorage` côté serveur) |
| **Prerender** (SSG) | Au moment du **build** | Une fois, pour chaque route connue | Ultra rapide, hébergeable en statique, excellent SEO | Contenu figé au build |
| **Hydratation** | — | Après le premier rendu | Le JavaScript « reprend » le DOM existant sans le recréer | Le HTML serveur et client doivent être identiques |

Dans Angular, l'hydratation est fournie par `provideClientHydration()` : le HTML pré-rendu ou SSR reste affiché, puis Angular attache les événements et la réactivité sans re-render complet (pas de flash, meilleur LCP/INP).

> 🧠 **À retenir pour ce projet (fin Phase 2)** : les pages statiques connues (accueil `/`, pages provisoires `/auth/login` et `/auth/register`, galerie `/design-system`, aperçus de layouts) sont **pré-rendues** au build. Toute URL inconnue est rendue **côté serveur** (`RenderMode.Server` + `status: 404`) pour afficher `NotFound` avec un vrai statut HTTP 404. **Cible Phase 6** : les vraies pages d'authentification et le dashboard dépendront du `localStorage` et de la session → `RenderMode.Client`.

---

## 2. `app.routes.server.ts` : le mode de rendu par route

### 2.1 État réel du dépôt (fin Phase 2)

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

| Entrée | Mode | Pourquoi |
| --- | --- | --- |
| 8 pages statiques (accueil, `auth/login`, `auth/register`, `design-system`, aperçu auth, 3 aperçus dashboard) | `Prerender` | HTML généré une fois au build (rapide, SEO). `auth/login` et `auth/register` sont encore les pages provisoires `ComingSoon`. |
| `design-system/preview/dashboard` | `Prerender` | Cette route **redirige** vers `overview` ; elle doit être déclarée explicitement pour être traitée au build et ne pas tomber dans le catch-all 404. Elle ne produit pas de HTML : le build affiche donc `Prerendered 8 static routes.` pour 9 entrées `Prerender`. |
| `'**'` | `Server` + `status: 404` | Toute URL non pré-rendue est rendue à la demande : Angular exécute le routeur, affiche `NotFound` et renvoie le statut HTTP 404. |

> ⚠️ **Pourquoi pas `'**'` en `Prerender` ?** Angular ignore les routes contenant `*` lors du pré-rendu. Avec une wildcard `Prerender`, `/inconnu` n'a aucun HTML pré-généré et Express répond `Cannot GET /inconnu` au lieu de la page 404 Angular. Le catch-all `Server` règle le problème.
>
> ⚠️ **Pourquoi une entrée explicite pour la redirection ?** Si `design-system/preview/dashboard` n'est pas déclarée, elle est attrapée par le catch-all `Server` 404 ; Angular refuse alors le build avec `The '404' status code is not a valid redirect response code. Please use one of the following redirect response codes: 301, 302, 303, 307, 308.`
>
> **Tests** : `app.routes.server.spec.ts` (3 tests) verrouille la dernière route `Server` 404, la liste exacte des 9 chemins `Prerender` et l'absence de `status` sur les routes pré-rendues. **Sécurité locale** : le serveur SSR ne répond que si l'hôte est autorisé dans `angular.json` (`security.allowedHosts: ["localhost", "127.0.0.1"]`, voir §5.3).

### 2.2 Configuration cible (Phase 6)

```ts
// src/app/app.routes.server.ts — cible Phase 6
import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  // Site public : HTML pré-généré au build (SEO + vitesse)
  { path: '', renderMode: RenderMode.Prerender },

  // Authentification : dépend du navigateur (localStorage, session, OTP en démo)
  { path: 'auth', renderMode: RenderMode.Client },
  { path: 'auth/**', renderMode: RenderMode.Client },

  // Espace connecté : session locale uniquement
  { path: 'dashboard', renderMode: RenderMode.Client },
  { path: 'dashboard/**', renderMode: RenderMode.Client },

  // 404 et tout le reste : pré-rendu
  { path: '**', renderMode: RenderMode.Prerender },
];
```

| Mode | Quand le choisir dans notre projet |
| --- | --- |
| `Prerender` | Pages publiques sans état utilisateur (`Home`, `DesignSystem`, pages statiques). |
| `Server` | Pages dont le HTML dépend de la requête, ou catch-all 404 avec `status: 404` (comportement observé en Phase 2, D-015). |
| `Client` | Pages qui lisent `localStorage`/session au premier rendu (`/auth/**`, `/dashboard/**`). |

> ⚠️ **Vérification obligatoire au build** : cette cible est à revalider en Phase 3/6 (`npm run build` + `npm run serve:ssr:learn-angular`). La Phase 2 a montré qu'une wildcard `**` en `Prerender` ne rend pas `NotFound` pour une URL inconnue (D-015) : pour conserver un vrai statut HTTP 404, garder le catch-all en `RenderMode.Server` avec `status: 404`. Ne jamais valider une config SSR sans lancer le build de production et tester une URL inconnue.

### 2.3 Pourquoi pas de SSR pour `/dashboard` ?

Le serveur ne voit ni le `localStorage`, ni la session fictive. S'il rendait `/dashboard`, il produirait un HTML « déconnecté » ; le navigateur afficherait le dashboard seulement après hydratation → au mieux un flash, au pire une erreur d'hydratation (`NG0500`), ou une redirection du `authGuard` incohérente. Le mode `Client` est le choix sûr.

---

## 3. Le chemin d'une requête, fichier par fichier

### 3.1 Côté navigateur (CSR) — `src/main.ts`

```ts
// src/main.ts
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig).catch((err) => console.error(err));
```

1. `index.html` charge le bundle.
2. `bootstrapApplication(App, appConfig)` démarre l'application avec les providers de `app.config.ts`.
3. `App` (`app.ts`) rend son template (`app.html` → `<router-outlet />`).
4. Le routeur (`provideRouter(routes)`) choisit le composant de la route et le charge (souvent en lazy).
5. `provideClientHydration()` hydrate le HTML s'il provient du serveur.

### 3.2 Côté serveur — `src/main.server.ts` et `app.config.server.ts`

```ts
// src/main.server.ts
import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { App } from './app/app';
import { config } from './app/app.config.server';

const bootstrap = (context: BootstrapContext) => bootstrapApplication(App, config, context);

export default bootstrap;
```

```ts
// src/app/app.config.server.ts
import { mergeApplicationConfig, ApplicationConfig } from '@angular/core';
import { provideServerRendering, withRoutes } from '@angular/ssr';
import { appConfig } from './app.config';
import { serverRoutes } from './app.routes.server';

const serverConfig: ApplicationConfig = {
  providers: [provideServerRendering(withRoutes(serverRoutes))],
};

export const config = mergeApplicationConfig(appConfig, serverConfig);
```

- `main.server.ts` est le **point d'entrée serveur** : même composant `App`, mais configuration fusionnée (`appConfig` + providers serveur).
- `app.config.server.ts` ajoute `provideServerRendering(withRoutes(serverRoutes))` : c'est ce qui indique, pour chaque URL, s'il faut pré-rendre, rendre côté serveur ou renvoyer la coquille client.
- `app.config.ts` reste partagé : tout provider ajouté là (ex. `AUTH_API`, `DATA_API`, `provideHttpClient`) est disponible **des deux côtés**. Attention aux providers navigateur-only (ex. `localStorage`) : toujours les garder derrière `isPlatformBrowser`.

### 3.3 Le serveur Express — `src/server.ts`

```ts
// src/server.ts — résumé commenté
import { AngularNodeAppEngine, createNodeRequestHandler, isMainModule, writeResponseToNodeResponse } from '@angular/ssr/node';
import express from 'express';
import { join } from 'node:path';

const browserDistFolder = join(import.meta.dirname, '../browser'); // dist/learn-angular/browser
const app = express();
const angularApp = new AngularNodeAppEngine();

// (1) Ici pourront vivre de futures routes API : app.get('/api/…', …)

// (2) Fichiers statiques du build navigateur (JS, CSS, images, favicon)
app.use(express.static(browserDistFolder, { maxAge: '1y', index: false, redirect: false }));

// (3) Tout le reste est délégué à Angular (SSR, prerender, coquille Client)
app.use((req, res, next) => {
  angularApp
    .handle(req)
    .then((response) => (response ? writeResponseToNodeResponse(response, res) : next()))
    .catch(next);
});

// (4) Démarrage : uniquement si lancé directement (node server.mjs) ou via PM2
if (isMainModule(import.meta.url) || process.env['pm_id']) {
  const port = process.env['PORT'] || 4000;
  app.listen(port, (error) => {
    if (error) throw error;
    console.log(`Node Express server listening on http://localhost:${port}`);
  });
}

// (5) Handler exporté pour la CLI Angular (dev-server, build) et Firebase Cloud Functions
export const reqHandler = createNodeRequestHandler(app);
```

| Élément | Rôle |
| --- | --- |
| `browserDistFolder` | Dossier des fichiers statiques générés (`dist/learn-angular/browser`). |
| `express.static(...)` | Sert JS/CSS/assets directement, sans passer par Angular. `index: false` empêche de servir un `index.html` par défaut. |
| `AngularNodeAppEngine` | Pont entre Express et Angular : reçoit la requête, applique `app.routes.server.ts`, renvoie une `Response`. |
| `app.use((req, res, next) => …)` | Fallback : toute URL non statique part vers Angular. |
| `PORT` | Port d'écoute en production (4000 par défaut) ; la plupart des hébergeurs l'injectent. |
| `isMainModule` / `pm_id` | N'écoute que lorsqu'on exécute `node dist/.../server.mjs` (ou PM2), pas quand la CLI importe le handler. |
| `reqHandler` | Export utilisé par le serveur de dev Angular, le build (pré-rendu) ou Firebase Functions. |
| Commentaire `/api/{*splat}` | Exemple Express 5 pour ajouter plus tard une vraie API locale (bonus). |

> **Dev vs prod** : en développement, `npm start` lance `ng serve` sur **4200** (Vite/esbuild + rendu SSR géré par la CLI). En production, `npm run build` puis `npm run serve:ssr:learn-angular` lance Express sur **4000**. Ce sont deux serveurs différents ; ne pas confondre les ports.

---

## 4. Hydratation et pièges SSR

### 4.1 La règle d'or : le premier rendu doit être déterministe

Le HTML généré côté serveur et le premier rendu côté navigateur doivent être **identiques**. Sinon Angular jette une erreur d'hydratation (`NG0500` et variantes) et reconstruit le DOM.

| ❌ À éviter au rendu initial | ✅ Alternative |
| --- | --- |
| Lire `localStorage`/`sessionStorage` sans garde | `isPlatformBrowser` + service, ou route en `Client` |
| Utiliser `window`, `document`, `navigator` directement | `afterNextRender`, `isPlatformBrowser`, `effect` côté navigateur |
| `Date.now()`, `new Date()`, `Math.random()` dans le template | Valeur stable injectée, ou calcul dans `afterNextRender`/action, ou route `Client` |
| Largeur d'écran pour un rendu conditionnel initial | CSS responsive d'abord ; mesure dans `afterNextRender` |
| Bibliothèque tierce qui touche au DOM au constructeur | Charger dans `afterNextRender`/`isPlatformBrowser` |
| `setTimeout` pour afficher un contenu différent au 1er rendu | Signal initialisé à la même valeur serveur/client, puis mis à jour par action |

### 4.2 Outils Angular

- `isPlatformBrowser(inject(PLATFORM_ID))` : booléen pour conditionner les accès navigateur.
- `afterNextRender(() => …)` / `afterEveryRender(() => …)` : exécuter du code **uniquement dans le navigateur**, après le rendu. Idéal pour les mesures, focus initial, libs tierces.
- `@defer` : différer des blocs de template côté client (graphiques, cartes lourdes) — voir [05](./05-composants-pages-templates.md#64-defer--charger-un-bloc-à-la-demande).
- **Transfer state** : ce que le serveur a déjà chargé peut être transféré au client pour éviter de refaire la requête (intégré à `provideClientHydration` et à `resource`/`HttpClient` dans les cas prévus par Angular).
- `APP_ID` / aléas : Angular gère les identifiants d'hydratation ; ne pas générer d'`id`/attributs aléatoires dans les templates.

### 4.3 Tester le rendu

1. `npm run build` : vérifie la compilation serveur + navigateur et le pré-rendu. En Phase 2, le build affiche **`Prerendered 8 static routes.`** (`dist/learn-angular/browser/` contient les fichiers pré-rendus, `dist/learn-angular/server/` le serveur).
2. `npm run serve:ssr:learn-angular` : ouvrir `http://localhost:4000` et vérifier :
   - `/`, `/design-system`, `/auth/login` et les aperçus `/design-system/preview/auth` et `/design-system/preview/dashboard/overview` répondent **HTTP 200** ;
   - `/design-system/preview/dashboard` redirige vers `/overview` ;
   - `/inconnu` et `/foo/bar` répondent **HTTP 404** avec le HTML SSR de `NotFound`.
3. **Afficher le code source** (`Ctrl+U`) de `/` : le HTML de l'accueil doit être présent (pré-rendu). Pour `/auth/login` et les aperçus, vérifier aussi le HTML et l'absence d'erreur en console.
4. Console navigateur : aucune erreur d'hydratation ni avertissement Angular.
5. `npm test -- --watch=false` : 23 fichiers, 83 tests verts en fin de Phase 2 (Vitest, jsdom).
6. **Attention au serveur de développement** : avec `npm start` (port 4200), une URL inconnue renvoie d'abord la coquille cliente en **HTTP 200**, puis Angular affiche `NotFound` et met le titre à jour. Le vrai statut HTTP 404 ne s'observe que sur le serveur SSR de production (port 4000).

```powershell
# Vérification rapide du serveur SSR de production (PowerShell)
npm run build
npm run serve:ssr:learn-angular   # dans un autre terminal
curl.exe -s -o NUL -w "accueil: %{http_code}`n" http://localhost:4000/
curl.exe -s -o NUL -w "galerie: %{http_code}`n" http://localhost:4000/design-system
curl.exe -s -o NUL -w "login: %{http_code}`n" http://localhost:4000/auth/login
curl.exe -s -o NUL -w "inconnu: %{http_code}`n" http://localhost:4000/inconnu
```

---

## 5. Tous les fichiers de configuration, un par un

```text
package.json        → métadonnées, scripts, dépendances
package-lock.json   → arbre exact des versions installées (généré, commité)
angular.json        → configuration CLI : build, serve, test, builders, options, budgets
tsconfig.json       → options TypeScript communes + options compilateur Angular
tsconfig.app.json   → compilation de l'application (src/**/*.ts hors tests)
tsconfig.spec.json  → compilation des tests (src/**/*.spec.ts, types Vitest)
.postcssrc.json     → plugin PostCSS Tailwind v4
.prettierrc         → formatage (100 colonnes, guillemets simples, parser Angular)
.editorconfig       → indentation/encodage de l'éditeur
.gitignore          → fichiers exclus de Git
.vscode/*.json      → extensions recommandées, tâches, débogueur
```

### 5.1 `package.json`

| Champ | Valeur ici | Signification |
| --- | --- | --- |
| `name` | `learn-angular` | Nom npm du projet (et du dossier `dist/learn-angular`). |
| `version` | `0.0.0` | Version du projet ; passera à `0.1.0` à la première release (voir doc 13). |
| `private` | `true` | Empêche une publication accidentelle sur npm. **Cela n'empêche pas un dépôt GitHub public.** |
| `packageManager` | `npm@11.20.0` | Outil et version attendus (Corepack/CI). |
| `scripts` | `ng`, `start`, `build`, `watch`, `test`, `serve:ssr:learn-angular` | Raccourcis de commandes (voir doc 02). |
| `dependencies` | `@angular/*` (core, common, compiler, forms, platform-browser, platform-server, router, ssr), `express`, `rxjs`, `tslib` | Nécessaires à l'exécution (front + serveur SSR). |
| `devDependencies` | `@angular/build`, `@angular/cli`, `@angular/compiler-cli`, `@tailwindcss/postcss`, `tailwindcss`, `postcss`, `typescript`, `vitest`, `jsdom`, `prettier`, `@types/*` | Outils de build, tests, formatage, types Node/Express. |

Ajouter une dépendance : `npm install <paquet>` (runtime) ou `npm install -D <paquet>` (outil). Chaque ajout doit être justifié : le poids et la surface de maintenance comptent. Ne jamais modifier `package.json` à la main pour une version sans lancer `npm install` derrière.

### 5.2 `package-lock.json`

- Généré par npm, contient les versions exactes de tout l'arbre de dépendances.
- **À commiter** : sans lui, `npm ci` ne peut pas garantir une installation reproductible.
- Ne pas l'éditer à la main ; ne pas le mettre dans `.gitignore`.

### 5.3 `angular.json`

```jsonc
{
  "$schema": "./node_modules/@angular/cli/lib/config/schema.json",
  "version": 1,
  "cli": { "packageManager": "npm" },
  "newProjectRoot": "projects",
  "projects": {
    "learn-angular": {
      "projectType": "application",
      "schematics": {},              // options par défaut pour ng generate (vide ici)
      "root": "",                    // racine du projet dans le workspace
      "sourceRoot": "src",
      "prefix": "app",               // préfixe des sélecteurs : <app-button>
      "architect": {
        "build": {
          "builder": "@angular/build:application",
          "options": {
            "browser": "src/main.ts",           // point d'entrée navigateur
            "tsConfig": "tsconfig.app.json",
            "assets": [{ "glob": "**/*", "input": "public" }], // copiés tels quels
            "styles": ["src/styles.css"],       // CSS global (Tailwind)
            "server": "src/main.server.ts",     // point d'entrée SSR
            "outputMode": "server",             // génère browser/ + server/
            "security": { "allowedHosts": ["localhost", "127.0.0.1"] }, // hôtes autorisés en SSR (D-016)
            "ssr": { "entry": "src/server.ts" } // serveur Express
          },
          "configurations": {
            "production": {
              "budgets": [
                { "type": "initial", "maximumWarning": "500kB", "maximumError": "1MB" },
                { "type": "anyComponentStyle", "maximumWarning": "4kB", "maximumError": "8kB" }
              ],
              "outputHashing": "all"           // noms de fichiers hashés pour le cache
            },
            "development": {
              "optimization": false,
              "extractLicenses": false,
              "sourceMap": true
            }
          },
          "defaultConfiguration": "production"
        },
        "serve": {
          "builder": "@angular/build:dev-server",
          "configurations": {
            "production": { "buildTarget": "learn-angular:build:production" },
            "development": { "buildTarget": "learn-angular:build:development" }
          },
          "defaultConfiguration": "development"
        },
        "test": {
          "builder": "@angular/build:unit-test" // Vitest (jsdom)
        }
      }
    }
  }
}
```

Points d'attention :

- **Budgets** : `initial` (bundle initial JS+CSS) prévient à 500 kB et échoue à 1 MB ; `anyComponentStyle` limite le CSS d'un composant (Tailwind global n'est pas concerné, mais un composant avec beaucoup de CSS inline le sera). Un dépassement se règle par du lazy loading/`@defer`/nettoyage, pas en augmentant le budget sans réflexion.
- **`assets`** : tout ce qui est dans `public/` est copié à la racine du site (`/favicon.ico`).
- **`security.allowedHosts`** : en SSR, `AngularNodeAppEngine` vérifie l'en-tête `Host`. En Phase 2, la liste vaut `["localhost", "127.0.0.1"]` (D-016) : une liste vide (`[]`) refusait tous les hôtes, y compris `localhost`, avec `HTTP 400 — URL with hostname "localhost" is not allowed.`. En production derrière un domaine personnalisé ou un proxy, ajouter les hôtes autorisés (ex. `"atelier-angular.example"`) plutôt que de désactiver la protection. À traiter au déploiement (Phase 7).
- **`outputMode: "server"`** : produit `dist/learn-angular/browser/` (statique) et `dist/learn-angular/server/` (Express + rendu).

### 5.4 `tsconfig.json`, `tsconfig.app.json`, `tsconfig.spec.json`

```jsonc
// tsconfig.json — options communes
{
  "compileOnSave": false,
  "compilerOptions": {
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "skipLibCheck": true,
    "isolatedModules": true,
    "experimentalDecorators": true,
    "importHelpers": true,
    "target": "ES2022",
    "module": "preserve",
    "strict": true // ajouté en Phase 1 : strictNullChecks, noImplicitAny, etc.
  },
  "angularCompilerOptions": {
    "enableI18nLegacyMessageIdFormat": false,
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true // ajouté en Phase 1 : vérification stricte des templates
  },
  "files": [],
  "references": [{ "path": "./tsconfig.app.json" }, { "path": "./tsconfig.spec.json" }]
}
```

| Fichier | Contenu | Rôle |
| --- | --- | --- |
| `tsconfig.json` | Options communes + Angular compiler options + `references` | Base héritée par les deux autres. |
| `tsconfig.app.json` | `extends: ./tsconfig.json`, `types: ["node"]`, `include: ["src/**/*.ts"]`, `exclude: ["src/**/*.spec.ts"]` | Compile l'application (y compris le serveur `server.ts` qui utilise `node:path`). |
| `tsconfig.spec.json` | `extends`, `types: ["vitest/globals"]`, `include: ["src/**/*.d.ts", "src/**/*.spec.ts"]` | Compile les tests Vitest (les `describe`/`it`/`expect` sont globaux). |

**État après la Phase 2** : `"strict": true` et `"strictTemplates": true` sont actifs depuis la Phase 1 et le build comme les tests passent avec ces options. C'est un investissement rentable : `strictNullChecks`, `noImplicitAny`, vérification des templates. Les erreurs de type rencontrées en Phase 2 (par exemple `Property 'status' does not exist on type 'ServerRoute'`) ont été résolues par un affinage propre (`'status' in route`), jamais par `any`.

**Alias de chemins (optionnel, plus tard)** : on peut ajouter `"baseUrl": "."` et `"paths": { "@core/*": ["src/app/core/*"], "@shared/*": ["src/app/shared/*"], "@features/*": ["src/app/features/*"] }` dans `tsconfig.json`. À ne faire que si les imports relatifs deviennent pénibles ; les imports relatifs courts restent la norme Angular.

### 5.5 `.postcssrc.json`, `.prettierrc`, `.editorconfig`

| Fichier | Contenu | Rôle |
| --- | --- | --- |
| `.postcssrc.json` | `{ "plugins": { "@tailwindcss/postcss": {} } }` | Compile Tailwind v4 dans le pipeline CSS d'Angular. |
| `.prettierrc` | `printWidth: 100`, `singleQuote: true`, parser `angular` pour `*.html` | Formatage homogène. Ajouter plus tard `prettier-plugin-tailwindcss` pour trier les classes (optionnel). |
| `.editorconfig` | UTF-8, 2 espaces, newline final, trim trailing whitespace, guillemets simples en TS | Réglages d'éditeur communs. |

### 5.6 `.gitignore` et `.vscode/`

- `.gitignore` exclut `/dist`, `/node_modules`, `/.angular/cache`, `/coverage`, les fichiers IDE, etc. **Ne jamais y ajouter** `package-lock.json`, `docs/`, `LICENSE` ou `angular.json`.
- `.vscode/extensions.json` recommande `angular.ng-template`.
- `.vscode/tasks.json` définit les tâches npm `start` et `test`.
- `.vscode/launch.json` permet de déboguer `ng serve` / `ng test` avec Chrome (F5). La config `ng test` référence `http://localhost:9876/debug.html` (héritage Karma) — à vérifier/adapter quand on déboguerera Vitest (Phase 6).

### 5.7 Environnements

Le scaffold n'a **pas** de dossier `src/environments/`. Il est optionnel et se génère avec :

```powershell
npx ng g environments
# CREATE src/environments/environment.ts
# CREATE src/environments/environment.development.ts
# UPDATE angular.json (fileReplacements en configuration development)
```

```ts
// src/environments/environment.ts (exemple)
export const environment = {
  production: true,
  apiBaseUrl: '/api',
  mockAuth: true,
};
```

> ⚠️ **Aucun secret dans un environnement frontend** : tout ce qui est compilé dans le bundle est lisible par l'utilisateur. Les clés d'API privées restent côté serveur (variables d'environnement Node ou service backend). Les `environment*.ts` ne servent qu'à des **options publiques** (URL d'API, feature flags).

---

## 6. Build, scripts et tests

### 6.1 Ce que produit `npm run build`

```text
dist/
└── learn-angular/
    ├── browser/                  # site statique : index.html, JS hashés, CSS, assets, pages pré-rendues
    │   ├── index.html
    │   ├── favicon.ico
    │   ├── main-XXXX.js
    │   ├── chunk-…js             # lazy chunks des routes
    │   └── styles-XXXX.css
    └── server/                   # serveur de rendu
        ├── server.mjs            # point d'entrée Express (@angular/ssr)
        ├── main.server.js
        └── chunk-…js
```

- `browser/` seul suffit **si** toutes les routes sont `Prerender` ou `Client` (pas de `Server` à la demande) — à vérifier selon la config finale.
- `server/` est nécessaire dès qu'une route est rendue par le serveur Express (SSR à la demande ou prerender servi dynamiquement). C'est le cas de notre configuration qui conserve le serveur.

### 6.2 Scripts npm (rappel)

| Script | Commande | Usage |
| --- | --- | --- |
| `npm start` | `ng serve` | Dev sur `http://localhost:4200` |
| `npm run build` | `ng build` | Vérification complète avant commit/PR |
| `npm run watch` | `ng build --watch --configuration development` | Build continu |
| `npm test` | `ng test` | Vitest (watch si terminal interactif, single-run sinon) ; en CI : `npm test -- --watch=false` |
| `npm run serve:ssr:learn-angular` | `node dist/learn-angular/server/server.mjs` | Tester le serveur de prod sur `http://localhost:4000` |

### 6.3 Tests unitaires Vitest

- Builder : `@angular/build:unit-test` (cible `test` de `angular.json`), runner `vitest` par défaut, environnement `jsdom` (ou `happy-dom` s'il est installé — ici `jsdom` est présent).
- Fichiers : `**/*.spec.ts` (et `**/*.test.ts`), config TypeScript via `tsconfig.spec.json`.
- Options utiles : `npx ng test --watch=false`, `--watch`, `--include`, `--filter`, `--coverage`, `--reporters`, `--runner-config` (pour un `vitest-base.config.mts` avancé, non nécessaire au début).
- L'écriture des tests est détaillée dans [14 — Conventions, qualité, tests](./14-conventions-qualite-accessibilite-tests.md).

---

## 7. Déploiement

Le choix dépend du mode de rendu final :

| Hébergement | Compatible SSR/prerender/Client ? | Remarques |
| --- | --- | --- |
| **Node managé** (Render, Railway, Fly.io, Azure App Service, Clever Cloud…) | ✅ Complet | Build `npm run build`, start `node dist/learn-angular/server/server.mjs`, variable `PORT` fournie par l'hébergeur, Node ≥ 22. |
| **VPS / Docker** | ✅ Complet | Dockerfile multi-étapes (build → image Node alpine/slim), reverse proxy HTTPS (Caddy/Nginx), `PORT`. |
| **Firebase Cloud Functions/App Hosting** | ✅ | `src/server.ts` exporte déjà `reqHandler` pour la CLI/Firebase. |
| **Statique** (Netlify, Vercel static, Cloudflare Pages, GitHub Pages) | ⚠️ Seulement si routes `Prerender`/`Client` uniquement | Pas de serveur Express : tester la config `app.routes.server.ts` et le build ; GitHub Pages a en plus une contrainte de `base href` si déployé dans un sous-chemin. |

**Checklist de déploiement (Phase 7)** :

- [ ] `npm ci` + `npm run build` passent sur une machine propre.
- [ ] `npm test -- --watch=false` passe.
- [ ] `npm run serve:ssr:learn-angular` répond correctement sur `/`, `/design-system` (ou les pages publiques finales), l'entrée d'auth et le dashboard (redirigés), et `/inconnu` (**404**).
- [ ] `PORT` respecté ; HTTPS terminé par l'hébergeur/proxy.
- [ ] `security.allowedHosts` configuré pour le domaine de production (ou testé sans).
- [ ] Variables d'environnement définies côté hébergeur (aucun secret dans le repo).
- [ ] Page d'accueil pré-rendue vérifiée (`Ctrl+U`), console sans erreur d'hydratation.
- [ ] README mis à jour avec l'URL de démo.

---

## 8. Dépannage SSR / configuration

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `NG0500: During hydration Angular expected …` | HTML serveur ≠ HTML client | Chercher `localStorage`, `Date.now`, `Math.random`, largeur d'écran ou accès DOM au premier rendu ; passer la route en `Client` si nécessaire. |
| `ReferenceError: window is not defined` / `localStorage is not defined` | Accès navigateur côté serveur | `isPlatformBrowser`, `afterNextRender`, ou service `StorageService`. |
| Page blanche après build, sans erreur serveur | `index: false` ou mauvais dossier statique | Vérifier `dist/learn-angular/browser` et le chemin `browserDistFolder`. |
| `Cannot find module 'dist/.../server.mjs'` | Build absent ou échoué | Lancer `npm run build` avant `serve:ssr:*`. |
| Port 4000 déjà utilisé | Un serveur tourne déjà | Arrêter le processus ou `$env:PORT=4100; npm run serve:ssr:learn-angular`. |
| Erreur budget au build | Bundle initial > 1 MB | Lazy loading des routes, pas de librairie lourde inutile, `@defer`. |
| Erreurs TypeScript en cascade après `strict: true` | Propriétés possiblement `null`/`undefined` | Typer les retours, initialiser les signaux, gardes de type (`if (!x) return`). |
| Le pré-rendu échoue sur `/auth/login` | Route dynamique en `Prerender` | Ajouter la règle `Client` dans `app.routes.server.ts` (cible Phase 3/6). |
| Avertissement hôte bloqué en SSR | En-tête `Host` non autorisé | Ajouter le domaine dans `security.allowedHosts` de `angular.json`. |
| `HTTP 400 — URL with hostname "localhost" is not allowed.` | `security.allowedHosts` vaut `[]` : le moteur SSR refuse tous les hôtes, même `localhost` | Renseigner `["localhost", "127.0.0.1"]` (D-016) ; ajouter le domaine de production en Phase 7. |
| `Cannot GET /inconnu` (réponse texte d'Express, pas de page 404 Angular) | Wildcard `'**'` en `RenderMode.Prerender` : Angular ignore les routes `*` au pré-rendu, aucun HTML n'est généré pour `/inconnu` | Passer le catch-all `'**'` en `RenderMode.Server` avec `status: 404` (D-015). |
| `The '404' status code is not a valid redirect response code. Please use one of the following redirect response codes: 301, 302, 303, 307, 308.` | Une route cliente qui redirige (ex. `design-system/preview/dashboard` → `overview`) n'a pas d'entrée serveur et tombe dans le catch-all `Server` 404 | Déclarer explicitement cette route en `Prerender` dans `app.routes.server.ts`. |
| `Property 'status' does not exist on type 'ServerRoute'` | `ServerRoute` est une union discriminée : toutes ses variantes n'ont pas `status` | Affiner avant de lire le statut : `route && 'status' in route ? route.status : undefined` (dans un test typé, pas de `any`). |

---

## 🧪 À faire (Phase 2 puis Phase 6)

1. Ouvrez `angular.json` et repérez : le builder, `browser`, `server`, `ssr.entry`, `styles`, les budgets, `security.allowedHosts`, les configurations `production`/`development`.
2. Répondez sans regarder : *que se passe-t-il si on supprime `provideClientHydration()` de `app.config.ts` ?* (Le HTML serveur reste affiché puis Angular re-rend le DOM côté client — moins performant, pas d'hydratation.)
3. Dessinez le trajet d'une requête `GET /` en production (`server.ts` → static ? → `AngularNodeAppEngine` → `app.routes.server.ts` → `Prerender`/`Server`/`Client`), puis celui de `GET /inconnu` (doit finir en `Server` avec `status: 404`).
4. Listez 3 choses qui ne doivent jamais être faites au rendu initial d'une page pré-rendue.
5. Expliquez pourquoi le build affiche `Prerendered 8 static routes.` alors que `app.routes.server.ts` contient 9 entrées `Prerender`.
6. Lancez le build et le serveur SSR, puis testez `/`, `/design-system`, `/auth/login`, `/inconnu` : comparez les statuts HTTP et le HTML obtenu avec `npm start`.

## 📚 Sources

- [angular.dev — Server-side & hybrid-rendering](https://angular.dev/guide/ssr)
- [angular.dev — Rendering strategies / Server routes](https://angular.dev/guide/routing/rendering-strategies)
- [angular.dev — Hydration](https://angular.dev/guide/hydration)
- [angular.dev — Build environments & file replacements](https://angular.dev/guide/build)
- [angular.dev — Workspace configuration (`angular.json`)](https://angular.dev/reference/configs/workspace-config)
- [angular.dev — TypeScript configuration](https://angular.dev/reference/configs/typescript-config)
- [angular.dev — Angular CLI builders](https://angular.dev/tools/cli/build-system-migration)
- [angular.dev — Unit testing / Vitest](https://angular.dev/guide/testing/unit-tests)
- [angular.dev — Deployment](https://angular.dev/guide/deployment)

➡️ Suivant : [10 — Projet fil rouge : cahier des charges](./10-projet-fil-rouge.md)
