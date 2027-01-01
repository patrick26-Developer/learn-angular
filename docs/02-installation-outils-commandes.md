# 02 — Installation, outils et commandes

> 🎯 **Objectif** — Savoir lancer, générer, tester et construire le projet ; connaître les commandes `ng` et `npm` utiles ; configurer VS Code et le navigateur ; comprendre le cycle de développement d'une fonctionnalité ; dépanner les problèmes courants sur Windows.

---

## 1. Ce qui est déjà installé dans ce dépôt

| Outil | Version locale constatée | Rôle |
| --- | --- | --- |
| Node.js | **v26.13.0** | Exécute Angular CLI, le serveur de dev, Express, les tests |
| npm | **11.20.0** | Installe les dépendances, lance les scripts |
| Angular CLI (locale) | **22.3.2** | Génère, compile, sert, teste le projet |
| Angular (framework) | **22.3.4** | `@angular/core`, `common`, `router`, `forms`, `ssr`… |
| TypeScript | **~6.0.2** | Langage du projet |
| Tailwind CSS | **4.1.12** + `@tailwindcss/postcss` | Styles utilitaires |
| Express | **5.1.x** | Serveur Node pour le SSR |
| Vitest | **5.x** + `jsdom` | Tests unitaires |
| Prettier | **3.8.x** | Formatage du code |
| OS | Windows 11, PowerShell | Les exemples utilisent PowerShell |

> **Pas besoin d'installer Angular CLI globalement.** Le projet embarque sa propre version dans `node_modules`. On invoque `npm start` ou `npx ng …`. Si vous tapez `ng` et obtenez « commande introuvable », utilisez `npx ng` (ou installez globalement : `npm install -g @angular/cli@22`).

Prérequis généraux pour un autre poste : **Node.js 22 LTS minimum** (la version 26 est utilisée ici), **npm**, **Git**, un éditeur (VS Code recommandé), un navigateur récent (Chrome/Edge/Firefox).

---

## 2. Premier lancement

Ouvrez un terminal **à la racine du projet** (`F:\Projets\learn-angular`) :

```powershell
# 1. Installer les dépendances (déjà fait ici, à refaire après un clone)
npm install

# 2. Lancer le serveur de développement
npm start
```

Puis ouvrez **http://localhost:4200/**. Vous devez voir la page de bienvenue Angular par défaut (placeholder). Le navigateur se recharge à chaque modification de fichier.

```powershell
# 3. Lancer les tests unitaires (Vitest)
npm test

# 4. Construire la version de production
npm run build

# 5. Exécuter le serveur SSR après un build
npm run serve:ssr:learn-angular
# → http://localhost:4000
```

**Différence importante** :

- `npm start` → serveur de **développement** sur `http://localhost:4200` (rechargement rapide, source maps, pas de optimisation).
- `npm run serve:ssr:learn-angular` → serveur **Node/Express de production** sur `http://localhost:4000`, après `npm run build`. C'est lui qui sert le HTML pré-rendu/SSR et les fichiers du dossier `dist/`.

---

## 3. Les scripts `package.json`

| Script | Commande réelle | Quand l'utiliser |
| --- | --- | --- |
| `npm start` | `ng serve` | Développer au quotidien |
| `npm run build` | `ng build` | Vérifier que la production compile (à faire avant chaque commit/PR) |
| `npm run watch` | `ng build --watch --configuration development` | Rebuild automatique en mode développement |
| `npm test` | `ng test` | Lancer les tests Vitest |
| `npm run ng -- …` | `ng …` | Passer n'importe quelle commande CLI sans installation globale (ex. `npm run ng -- g component …`) |
| `npm run serve:ssr:learn-angular` | `node dist/learn-angular/server/server.mjs` | Tester le rendu serveur après un build |

> Les noms exacts viennent de [`package.json`](../package.json). Ne pas les modifier sans raison ; ajouter un script (ex. `format`) se fait dans ce fichier.

---

## 4. La CLI Angular (`ng`) : commandes essentielles

### 4.1 Générer du code (scaffolding)

La commande `ng generate` (alias `ng g`) crée les fichiers **avec les conventions Angular 22** : standalone par défaut, noms sans suffixe pour les composants.

```powershell
# Composant réutilisable (crée .ts, .html, .css, .spec.ts)
npx ng g component shared/ui/button
# → src/app/shared/ui/button/button.ts        (classe Button)
# → src/app/shared/ui/button/button.html
# → src/app/shared/ui/button/button.css
# → src/app/shared/ui/button/button.spec.ts

# Page (même chose, mais rangée dans une feature)
npx ng g component features/auth/login

# Service (classe AuthService dans auth-service.ts)
npx ng g service core/auth/auth-service

# Guard fonctionnel (authGuard dans auth-guard.ts)
npx ng g guard core/auth/guards/auth

# Pipe (InitialsPipe dans initials-pipe.ts)
npx ng g pipe shared/pipes/initials

# Interface / type
npx ng g interface core/models/user

# Intercepteur HTTP fonctionnel
npx ng g interceptor core/auth/auth

# Directive
npx ng g directive shared/directives/autofocus
```

**Options utiles** (à vérifier avec `npx ng g component --help`) :

| Option | Effet |
| --- | --- |
| `--dry-run` (`-d`) | Affiche ce qui **serait** créé, sans rien écrire. À utiliser systématiquement avant une génération incertaine. |
| `--skip-tests` | Ne génère pas le fichier `.spec.ts` (à réserver aux composants purement visuels sans logique, ou à décider consciemment). |
| `--inline-template` / `--inline-style` | Met le template / les styles dans le `.ts` (pratique pour les tout petits composants). |
| `--prefix` | Change le préfixe de sélecteur (par défaut `app`). |
| `--flat` | Ne crée pas de sous-dossier au nom du composant. |

> **Astuce** : `ng g` ne **modifie jamais** la route automatiquement. Après avoir généré une page, il faut l'ajouter dans `*.routes.ts` (voir [04 — Routage](./04-routage-navigation.md)).

### 4.2 Autres commandes `ng` utiles

| Commande | Rôle |
| --- | --- |
| `ng serve` / `ng serve --port 4300` | Serveur de développement (port 4200 par défaut). |
| `ng serve --open` (`-o`) | Ouvre le navigateur automatiquement. |
| `ng build` | Build de production dans `dist/learn-angular/`. |
| `ng build --configuration development` | Build non optimisé, avec source maps. |
| `ng test` | Tests unitaires Vitest (mode watch par défaut ; options `--watch=false` en CI à vérifier selon la version). |
| `ng version` | Affiche les versions Angular, CLI, Node, OS. À coller dans un ticket en cas de problème. |
| `ng config` | Lit/écrit la configuration CLI. |
| `ng cache clean` | Vide le cache `.angular/cache` (utile en cas de comportement bizarre). |
| `ng update` | Met à jour Angular et applique les migrations. **Ne pas lancer sans lire le guide de mise à jour.** |
| `ng add <paquet>` | Ajoute une bibliothèque avec schéma (ex. `ng add tailwindcss` — déjà fait ici manuellement). |
| `ng analytics off` | Désactive la télémétrie CLI. |
| `npx ng g … --help` | Aide détaillée d'un schéma. |

### 4.3 Comprendre les noms générés (important)

Dans ce dépôt (CLI 22) :

- `ng g component shared/ui/button` crée `button.ts` avec `export class Button` — **pas** `ButtonComponent` ni `button.component.ts`.
- `ng g service core/auth/auth-service` crée `auth-service.ts` avec `export class AuthService`.
- `ng g guard core/auth/guards/auth` crée `auth-guard.ts` avec `export const authGuard: CanActivateFn = …`.
- `ng g pipe shared/pipes/initials` crée `initials-pipe.ts` avec `export class InitialsPipe`.

C'est la convention officielle du [style guide Angular](https://angular.dev/style-guide) : nom de fichier en kebab-case, nom de classe en PascalCase, **le nom du fichier reflète celui de la classe**. Nos conventions complètes sont dans [14 — Conventions](./14-conventions-qualite-accessibilite-tests.md).

---

## 5. VS Code : configuration recommandée

Le dépôt contient déjà un dossier `.vscode/` :

- `extensions.json` recommande l'extension **Angular Language Service** (`angular.ng-template`).
- `tasks.json` définit les tâches npm `start` et `test`.
- `launch.json` permet de lancer `ng serve` / `ng test` avec Chrome depuis le débogueur (F5).

### Extensions recommandées

| Extension | Pourquoi |
| --- | --- |
| **Angular Language Service** | Autocomplétion, diagnostic et navigation dans les templates Angular. Indispensable. |
| **Tailwind CSS IntelliSense** | Autocomplétion des classes Tailwind, aperçu des couleurs, détection des classes invalides. |
| **Prettier — Code formatter** | Formatage automatique avec le `.prettierrc` du projet. |
| **Vitest** (ou support de test intégré) | Lancer/déboguer les tests depuis l'éditeur. |
| **Error Lens** (optionnel) | Affiche les erreurs TypeScript directement sur la ligne. |
| **Angular DevTools** (extension **navigateur**, pas VS Code) | Inspection de l'arbre de composants, des signals, profilage. |

### Réglages VS Code conseillés (à ajouter dans vos préférences utilisateur)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.organizeImports": "explicit"
  },
  "files.eol": "\n",
  "typescript.preferences.importModuleSpecifier": "relative"
}
```

- Le formatage de secours suit le `.prettierrc` du dépôt : `printWidth: 100`, guillemets simples, parser Angular pour les `.html`.
- `.editorconfig` impose : 2 espaces, UTF-8, saut de ligne final.

---

## 6. Outils navigateur

| Outil | Usage dans ce projet |
| --- | --- |
| **Chrome DevTools → Éléments** | Inspecter le DOM, les classes Tailwind, les styles calculés. |
| **Console** | Lire les erreurs Angular/TypeScript ; cliquer sur le fichier source. |
| **Network** | Vérifier les requêtes HTTP, les fichiers mock, les tailles. |
| **Application** | Inspecter `localStorage` (clés `atelier-angular:*`), le cache, les cookies. |
| **Mode responsive** (Ctrl+Maj+M) | Tester 375 px (mobile), 768 px (tablette), 1440 px (desktop). |
| **Angular DevTools** | Arbre de composants, valeurs des signals, profiler de détection de changements. |
| **Lighthouse** (onglet Lighthouse) | Performance, accessibilité, SEO, bonnes pratiques. |
| **axe DevTools** | Audit d'accessibilité plus détaillé. |

---

## 7. Le cycle de développement d'une fonctionnalité

Voici le rythme de travail que nous suivrons à chaque phase :

```mermaid
flowchart LR
    A["1. Lire la spec<br/>(doc + user story)"] --> B["2. Générer<br/>ng g ... --dry-run"]
    B --> C["3. Coder le TS<br/>signals, inputs, logique"]
    C --> D["4. Template + Tailwind<br/>états + a11y"]
    D --> E["5. Tester<br/>navigateur + npm test"]
    E --> F["6. Vérifier<br/>npm run build"]
    F --> G["7. Journal + commit<br/>docs/JOURNAL.md"]
    G --> A
```

1. **Lire la spec** : quel écran, quels états (chargement, vide, erreur, succès), quel comportement, quelle route, quelles données mock ?
2. **Générer** : `npx ng g component … --dry-run` pour voir les fichiers, puis sans `--dry-run`.
3. **Le TypeScript d'abord** : modèle, signals, `input()`/`output()`, logique. Pas de `any`.
4. **Le template ensuite** : structure sémantique HTML, control flow Angular, classes Tailwind, accessibilité (labels, aria, focus).
5. **Tester dans le navigateur** : états, responsive (375 / 768 / 1440), clavier, thème sombre, console sans erreur.
6. **Automatiser** : `npm test` (si logique testée) et `npm run build` (vérifie compilation prod + budgets).
7. **Journaliser et commiter** : entrée dans `docs/JOURNAL.md`, puis commit Conventional Commits (voir [13 — GitHub](./13-github-licence-open-source.md)).

---

## 8. Le terminal pour débutants (PowerShell)

| Besoin | Commande PowerShell | Équivalent bash |
| --- | --- | --- |
| Voir où on est | `Get-Location` (`pwd`) | `pwd` |
| Lister les fichiers | `Get-ChildItem` (`ls`, `dir`) | `ls` |
| Aller dans un dossier | `Set-Location docs` (`cd docs`) | `cd docs` |
| Remonter d'un dossier | `cd ..` | `cd ..` |
| Afficher un fichier | `Get-Content README.md` (`cat README.md`) | `cat README.md` |
| Créer un dossier | `New-Item -ItemType Directory docs` | `mkdir docs` |
| Copier un fichier | `Copy-Item a.txt b.txt` | `cp a.txt b.txt` |
| Supprimer un fichier | `Remove-Item fichier` | `rm fichier` |
| Historique | flèche ↑ | flèche ↑ |
| Interrompre | `Ctrl + C` | `Ctrl + C` |

Règles de survie :

- Les chemins contenant des espaces s'écrivent entre guillemets : `cd "F:\Mes projets\learn-angular"`.
- Dans les commandes npm, un nom de dossier se termine sans slash : `ng g component features/home` (pas `features/home/`).
- En cas de doute sur une commande : `--help`.

---

## 9. Dépannage courant

| Symptôme | Cause probable | Solution |
| --- | --- | --- |
| `ng : commande introuvable` | CLI non installée globalement | Utiliser `npx ng …` ou `npm start` (les scripts npm trouvent la CLI locale). |
| `Port 4200 is already in use` | Un autre `ng serve` tourne déjà | Fermer l'autre terminal, ou `npx ng serve --port 4300`. |
| Modifications non visibles | Cache navigateur / serveur | Recharger fort (`Ctrl+Shift+R`), vérifier le terminal, redémarrer `npm start`. |
| Comportement incohérent après changement de branche | Cache `.angular` | `npx ng cache clean` puis relancer. |
| `npm install` échoue | Version de Node trop ancienne / proxy | Vérifier `node -v` (≥ 22), supprimer `node_modules` et `package-lock.json` seulement en dernier recours puis `npm install`. Préférer `npm ci` pour une installation propre. |
| Script PowerShell bloqué (`UnauthorizedAccess`) | Politique d'exécution Windows | Taper `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` (si vous comprenez et acceptez), ou lancer les commandes `npm.cmd` / `npx.cmd`. |
| Erreur d'hydratation (`NG0500...`) | HTML serveur ≠ HTML client (données non déterministes, accès au navigateur côté serveur) | Lire le message, vérifier `app.routes.server.ts`, ne pas utiliser `localStorage`/`Date.now()`/`Math.random()` au rendu initial. Voir doc 09. |
| `NullInjectorError: No provider for …` | Service non fourni (`providedIn: 'root'`) ou mauvais import | Vérifier le `@Injectable({ providedIn: 'root' })` ou les `providers` de `app.config.ts`. |
| Erreur de test `Cannot find module 'vitest'` | Dépendances non installées | `npm install` puis `npm test`. |
| Build échoue sur les budgets | Bundle trop gros | Lazy loading des routes, `@defer`, ne pas importer toute une lib. Voir `angular.json`. |

> **Réflexe en cas d'erreur** : lire **tout** le message (fichier, ligne, code `NGxxxx`), le rechercher sur [angular.dev/errors](https://angular.dev/errors) s'il commence par `NG`, puis seulement demander de l'aide. La méthode complète est dans [12 — Autonomie & IA](./12-methode-autonomie-humaine-ia.md).

---

## 10. Checklist de fin d'installation

- [ ] `node -v` affiche une version ≥ 22.
- [ ] `npm install` se termine sans erreur.
- [ ] `npm start` ouvre l'application sur `http://localhost:4200`.
- [ ] Modifier `src/app/app.html` (ajouter un texte) déclenche un rechargement automatique.
- [ ] `npm test` lance Vitest (les tests par défaut passent encore sur le placeholder).
- [ ] `npm run build` génère `dist/learn-angular/browser` et `dist/learn-angular/server`.
- [ ] `npm run serve:ssr:learn-angular` répond sur `http://localhost:4000`.
- [ ] VS Code recommande l'extension Angular Language Service à l'ouverture du dossier.
- [ ] `npx ng g component features/test --dry-run` affiche un plan sans créer de fichier (puis ne rien créer).

## 🧪 À faire

1. Lancez `npx ng version` et notez les versions dans votre journal.
2. Ouvrez `src/app/app.ts` et `src/app/app.html` : repérez `signal`, `@for`, `RouterOutlet`.
3. Générez en `--dry-run` un composant `shared/ui/badge`, un service `core/theme/theme-service` et un guard `core/auth/guards/guest`. Observez les noms de fichiers et de classes. **Ne créez rien pour l'instant.**
4. Créez votre première entrée de journal à partir de `docs/journal/TEMPLATE-JOURNEE.md`.

## 📚 Sources

- [angular.dev — Installation](https://angular.dev/installation)
- [angular.dev — Angular CLI](https://angular.dev/tools/cli)
- [angular.dev — Style guide](https://angular.dev/style-guide)
- [Vitest](https://vitest.dev/guide/)
- [Prettier](https://prettier.io/docs/)

➡️ Suivant : [03 — Architecture & arborescence](./03-architecture-arborescence.md)
