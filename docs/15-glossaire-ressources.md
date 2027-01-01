# 15 — Glossaire & ressources

> 🎯 **Objectif** — Un dictionnaire de poche FR/EN pour ne plus jamais être bloqué par un terme, et une liste de sources fiables (officielles d'abord) pour continuer à apprendre et faire sa veille sans se perdre.

---

## 1. Glossaire Angular & web

Les termes sont classés par thème. **EN** = terme anglais que vous rencontrerez dans le code et la documentation officielle.

### 1.1 Framework & concepts généraux

| Terme | Définition courte |
| --- | --- |
| **Angular** (EN) | Plateforme front-end complète de Google : composants, routage, formulaires, HTTP, DI, SSR, tests. Version du projet : **22.x**. |
| **AngularJS** (EN) | Ancien framework (2010, v1.x), abandonné, sans rapport technique avec Angular 2+. |
| **Framework** (EN) | Ensemble structuré de bibliothèques et conventions qui guide l'architecture d'une application. |
| **SPA** (Single Page Application) | Application dont la page ne se recharge pas : le routeur échange les vues côté navigateur. |
| **CSR / SSR / SSG** | Client-Side Rendering / Server-Side Rendering / Static Site Generation (prerender). Voir doc 09. |
| **Hydratation** (hydration) | Réutilisation du HTML rendu côté serveur par Angular dans le navigateur sans reconstruire le DOM. |
| **Zone.js / zoneless** | Ancien mécanisme de détection de changements par « zones ». **Zoneless** = Angular 22 sans zone.js, notifié par les signals et événements. |
| **Change detection** (détection de changements) | Mécanisme qui met à jour le DOM quand l'état change. `OnPush` est la stratégie par défaut en v22. |
| **Standalone** | Composant/directive/pipe autonome, qui déclare lui-même ses `imports`. Défaut depuis Angular 19 ; plus de `NgModule` pour les nouveaux projets. |
| **NgModule** (EN) | Ancien module Angular (`@NgModule`, `declarations`, `imports`). Mode legacy, non utilisé dans ce projet. |
| **CLI** (Angular CLI) | Outil en ligne de commande `ng` : générer, servir, tester, construire, migrer. |
| **Builder** (EN) | Implémentation d'une cible CLI (`@angular/build:application`, `@angular/build:dev-server`, `@angular/build:unit-test`). |
| **Schématique / schematic** (EN) | Générateur de code de la CLI (`ng generate`). |
| **Scaffold** (EN) | Squelette de projet généré initialement. |

### 1.2 Composants, templates, DI

| Terme | Définition courte |
| --- | --- |
| **Composant** (component) | Classe TypeScript décorée `@Component` avec un template HTML, des styles, un sélecteur. |
| **Template** (EN) | HTML enrichi d'Angular : interpolations, bindings, control flow. |
| **Binding** (EN) | Liaison entre template et classe : `{{ expr }}`, `[prop]`, `(event)`, `[(ngModel)]`-style. |
| **Input / Output / Model** | Entrée (`input()`), sortie (`output()`), liaison bidirectionnelle (`model()`). |
| **Control flow** (flux de contrôle) | Syntaxe `@if`, `@for`, `@switch`, `@empty`, `@defer`, `@let`. |
| **Pipe** (EN) | Transformation de valeur dans un template (`{{ date \| date:'longDate' }}`), pure par défaut. |
| **Directive** (EN) | Comportement attaché à un élément existant (sans template). |
| **Projection de contenu / slot** | Injection de contenu par le parent via `<ng-content>`, avec `select` pour les slots nommés. |
| **Cycle de vie / lifecycle hook** | Méthodes (`ngOnInit`, `ngAfterViewInit`…) ou API (`afterNextRender`, `DestroyRef`) appelées à des étapes de vie du composant. |
| **Query** (`viewChild`, `contentChild`) | Accès par signal à un élément/enfant de la vue ou au contenu projeté. |
| **Injection de dépendances (DI)** (dependency injection) | Mécanisme par lequel Angular fournit les instances (services, tokens) demandées avec `inject()`. |
| **Service** (EN) | Classe `@Injectable` fournissant état ou logique partagée. |
| **Provider** (EN) | Déclaration de ce que la DI doit fournir : `providedIn: 'root'`, `useClass`, `useValue`, `useFactory`. |
| **InjectionToken** | Clé d'injection explicite pour une valeur/interface (ex. `AUTH_API`). |
| **`providedIn: 'root'`** | Rend le service singleton pour toute l'application. |
| **Host element** (élément hôte) | Élément DOM qui porte le sélecteur du composant (`<app-button>`). |
| **Encapsulation de styles** | Isolation des styles d'un composant (les styles de `button.css` ne fuient pas). |

### 1.3 Réactivité & asynchrone

| Terme | Définition courte |
| --- | --- |
| **Signal** | Boîte à valeur réactive : `const count = signal(0)` ; lecture `count()`, écriture `.set()`/`.update()`. |
| **`computed`** | Signal dérivé mémoïsé, recalculé seulement si une dépendance change. |
| **`effect`** | Effet de bord réactif (synchroniser DOM/stockage). À utiliser rarement. |
| **`linkedSignal`** | Signal dérivé réinitialisable quand une source change, mais modifiable par l'utilisateur. |
| **`resource`** | Chargement asynchrone réactif avec signaux `value`, `isLoading`, `error`, `reload()`. |
| **`httpResource`** | Variante de `resource` liée à `HttpClient`. |
| **`toSignal` / `toObservable`** | Interopérabilité entre Observables RxJS et signals. |
| **RxJS** | Bibliothèque de programmation réactive par Observables (`Observable`, `Subject`, `switchMap`…). |
| **Observable** | Flux de valeurs multiples dans le temps. |
| **Abonnement / subscription** | Consommation d'un Observable (`subscribe`), à nettoyer (`takeUntilDestroyed`, `toSignal`). |
| **Subject** | Observable à la fois émetteur et consommateur. |
| **Promise** | Valeur asynchrone unique (`async`/`await`). |
| **`async` / `await`** | Sucre syntaxique pour manipuler des Promises. |
| **`await fixture.whenStable()`** | Attente de stabilisation d'un composant en test (zoneless). |

### 1.4 Routage

| Terme | Définition courte |
| --- | --- |
| **Routeur** (router) | Service Angular qui associe une URL à un composant et gère la navigation. |
| **Route** (EN) | Objet `{ path, component/loadComponent, children, canActivate, title… }`. |
| **`Routes`** | Tableau de routes. |
| **Routage par configuration** | Les routes sont déclarées dans `*.routes.ts`, pas déduites des dossiers. |
| **`RouterOutlet`** | Directive `<router-outlet />` où Angular insère le composant de la route active. |
| **Route enfant / nested route** | Route déclarée dans `children` (ou via `loadChildren`), affichée dans l'outlet du parent. |
| **`routerLink`** | Directive de lien interne sans rechargement de page. |
| **`RouterLinkActive`** | Ajoute une classe quand le lien correspond à la route active. |
| **`ActivatedRoute`** | Service décrivant la route active (paramètres, query params, data). |
| **Query param** | Paramètre d'URL après `?` (`?returnUrl=…`, `?token=…`). |
| **Route param** | Segment d'URL variable (`/items/:id`). |
| **Lazy loading** | Chargement à la demande du code d'une route (`loadComponent`, `loadChildren`). |
| **Guard** (EN) | Fonction qui autorise/refuse/redirige une navigation (`CanActivateFn`, `canMatch`, `canDeactivate`). |
| **`UrlTree`** | Représentation d'une URL retournée par un guard pour rediriger (`router.createUrlTree`). |
| **Resolver** (EN) | Fonction qui précharge des données avant l'activation d'une route. |
| **Wildcard** (route `**`) | Route attrape-tout, toujours en dernier, typiquement vers la 404. |
| **`returnUrl`** | Paramètre mémorisant la page demandée avant redirection vers le login. |
| **Open redirect** | Vulnérabilité de redirection vers un site externe via un paramètre non validé. |
| **Titre de route (`title`)** | Titre d'onglet défini dans la route, mis à jour automatiquement. |

### 1.5 Formulaires

| Terme | Définition courte |
| --- | --- |
| **Signal Forms** | Bibliothèque de formulaires v22 basée sur les signals (`@angular/forms/signals`). |
| **Modèle de formulaire** (form model) | Signal contenant les valeurs des champs. |
| **Schéma de validation** (schema) | Fonction décrivant les règles (`required`, `email`, `validate`…). |
| **`FormField`** | Directive `[formField]` qui lie un contrôle (natif ou maison) à un champ du formulaire. |
| **`FormRoot`** | Directive de formulaire qui gère `novalidate`, `submit` et la soumission. |
| **`FormValueControl`** | Interface pour créer un contrôle personnalisé (ex. `InputField`, `OtpInput`) compatible Signal Forms. |
| **`submit()`** | Fonction qui marque les champs touchés, valide, exécute l'action et gère les erreurs. |
| **État de champ** (field state) | Signaux `value`, `touched`, `dirty`, `valid`, `invalid`, `errors`, `pending`, `disabled`… |
| **`touched`** | L'utilisateur a interagi puis quitté le champ. |
| **Validation croisée** | Règle comparant plusieurs champs (ex. confirmation du mot de passe). |
| **Reactive Forms** | Ancienne approche par `FormGroup`/`FormControl` (toujours supportée). |
| **Template-driven forms** | Approche par `ngModel` (legacy, non utilisée ici). |
| **`novalidate`** | Attribut HTML empêchant la validation native du navigateur ; posé par `FormRoot`. |

### 1.6 Auth, données, sécurité

| Terme | Définition courte |
| --- | --- |
| **Authentification** | Vérifier l'identité (connexion). |
| **Autorisation** | Vérifier les droits (rôle, permission). |
| **Session** | État représentant l'utilisateur connecté (ici fictif, dans `localStorage`). |
| **OTP** (One-Time Password) | Code à usage unique (ici 6 chiffres, 5 min, 3 essais). |
| **Jeton / token** (EN) | Chaîne aléatoire identifiant une session ou une action (reset). |
| **Jeton de réinitialisation** | Jeton à usage unique permettant de changer le mot de passe. |
| **Mock** (EN) | Simulation du comportement d'une API réelle, ici dans le navigateur. |
| **Seed** (EN) | Données de départ fictives. |
| **Compte de démonstration** | Compte public permettant de tester sans inscription (`demo@atelier-angular.dev`). |
| **`localStorage`** | Stockage clé/valeur persistant du navigateur (non disponible en SSR). |
| **`Injection platform`** (`PLATFORM_ID`, `isPlatformBrowser`) | Détection du navigateur vs serveur pour le code SSR-safe. |
| **Énumération de comptes** | Fuite d'information permettant de savoir si un e-mail existe ; on y répond par des messages génériques. |
| **Hachage** (hashing) | Transformation irréversible d'un mot de passe (argon2id/bcrypt) — jamais en clair en production. |
| **XSS** (Cross-Site Scripting) | Injection de script malveillant via du contenu non échappé. |
| **CSRF** (Cross-Site Request Forgery) | Requête non désirée déclenchée depuis un autre site. |
| **CORS** (Cross-Origin Resource Sharing) | Politique d'accès aux ressources entre origines. |
| **Rate limiting** | Limitation du nombre de tentatives (anti force brute). |
| **Cookie `HttpOnly`** | Cookie inaccessible au JavaScript, recommandé pour les sessions réelles. |

### 1.7 UI/UX, CSS, performance, qualité, open source

| Terme | Définition courte |
| --- | --- |
| **UI / UX** | Interface visuelle / expérience globale de l'utilisateur. |
| **Design system** | Ensemble cohérent de tokens et composants réutilisables. |
| **Design tokens** | Variables de design (couleurs, espacements, rayons, ombres) partagées. |
| **Sémantique (token)** | Token par rôle (`surface`, `text-muted`) plutôt que par valeur (`white`, `slate-700`). |
| **Tailwind CSS v4** | Framework CSS utilitaire, configuré « CSS-first » (`@theme`, `@custom-variant`), sans `tailwind.config.js` par défaut. |
| **PostCSS** | Outil de transformation CSS ; branche ici `@tailwindcss/postcss`. |
| **Dark mode** | Thème sombre, ici piloté par la classe `.dark` sur `<html>`. |
| **FOUC** (Flash of Unstyled Content) | Flash de thème incorrect au chargement ; évité par le script anti-FOUC. |
| **Mobile-first** | Concevoir d'abord pour mobile (375 px) puis enrichir aux breakpoints. |
| **Breakpoint** | Largeur seuil d'une media query Tailwind (`sm`, `md`, `lg`, `xl`, `2xl`). |
| **WCAG 2.2 AA** | Norme d'accessibilité web (niveau AA visé par le projet). |
| **a11y** | Abréviation de « accessibility » (a + 11 lettres + y). |
| **ARIA** | Attributs d'accessibilité (`role`, `aria-label`, `aria-expanded`…) quand HTML sémantique ne suffit pas. |
| **Landmark** | Région sémantique (`header`, `nav`, `main`, `footer`). |
| **Focus visible** | Indication visuelle de l'élément ayant le focus clavier. |
| **Live region** (`aria-live`) | Zone dont les changements sont annoncés par le lecteur d'écran. |
| **Contraste** | Rapport de luminance texte/fond (4,5:1 minimum). |
| **`prefers-reduced-motion`** | Préférence utilisateur de réduction des animations. |
| **LCP** (Largest Contentful Paint) | Métrique de vitesse du plus grand élément visible (< 2,5 s visé). |
| **CLS** (Cumulative Layout Shift) | Métrique de stabilité visuelle (< 0,1 visé). |
| **INP** (Interaction to Next Paint) | Métrique de réactivité aux interactions (< 200 ms visé). |
| **Core Web Vitals** | LCP, CLS, INP. |
| **Snapshot / test unitaire** | Test isolé d'une unité de code (Vitest). |
| **Vitest** | Runner de tests unitaires par défaut d'Angular depuis la v21. |
| **JSDOM** | Environnement DOM simulé pour exécuter les tests dans Node. |
| **Test de fumée** (smoke test) | Vérification rapide que l'application démarre et que les parcours de base fonctionnent. |
| **Couverture** (coverage) | Pourcentage de code exécuté par les tests (indicateur, pas objectif en soi). |
| **E2E** (End-to-End) | Test complet de l'application (navigateur réel, Playwright/Cypress). |
| **Lint** (linter) | Outil d'analyse statique de code (ESLint ici non configuré par défaut). |
| **CI / CD** | Intégration continue / déploiement continu (GitHub Actions). |
| **PR** (Pull Request) | Proposition de fusion d'une branche dans une autre, relue et testée. |
| **Issue** | Ticket décrivant bug, idée ou tâche. |
| **Conventional Commits** | Convention de messages de commit (`feat(auth): …`). |
| **SemVer** (Semantic Versioning) | Numérotation `MAJEUR.MINEUR.PATCH`. |
| **MIT** | Licence open source permissive (utiliser, modifier, redistribuer, sans garantie). |
| **Open source** | Code source public et librement réutilisable selon sa licence. |
| **Branche** (Git) | Ligne de développement indépendante. |
| **Merge / rebase / squash** | Stratégies d'intégration Git (squash = un commit par PR). |
| **Tag / release** | Marqueur de version (`v0.1.0`) et publication associée sur GitHub. |
| **Dependabot** | Bot GitHub proposant des mises à jour de dépendances. |
| **MIT-licensed / Apache-2.0 / BSD** | Licences permissives courantes ; vérifier la compatibilité avant de copier du code. |

---

## 2. Ressources officielles et fiables

### 2.1 Angular (à mettre en favoris)

| Ressource | URL | Usage |
| --- | --- | --- |
| Documentation officielle v22 | <https://angular.dev> | Guide, API, tutoriels, best practices |
| Tutoriel officiel *Learn Angular* | <https://angular.dev/tutorials/learn-angular> | Pratique guidée en ligne |
| Style guide | <https://angular.dev/style-guide> | Conventions de nommage et de structure |
| Error Encyclopedia | <https://angular.dev/errors> | Explication de chaque code `NGxxxx` |
| Roadmap | <https://angular.dev/roadmap> | Ce qui arrive, ce qui est stable |
| Événement Angular v22 | <https://angular.dev/events/v22> | Nouveautés v22 |
| Blog officiel | <https://blog.angular.dev> | Annonces, articles de fond |
| Angular Aria | <https://angular.dev/guide/aria/overview> | Patterns accessibles headless |
| Angular Material / CDK | <https://material.angular.dev> | Composants UI et primitives CDK |
| Documentation en français (communauté) | <https://docs.angulardevs.fr/> | Traduction communautaire — vérifier la version, `angular.dev` reste la référence |
| Dépôt Angular | <https://github.com/angular/angular> | Code source, issues, releases |
| Chaîne YouTube officielle | <https://www.youtube.com/@Angular> | Conférences, démos |

### 2.2 Écosystème du projet

| Outil | URL | Usage |
| --- | --- | --- |
| Tailwind CSS v4 | <https://tailwindcss.com/docs> | Documentation, thème, dark mode, upgrade |
| Vitest | <https://vitest.dev/guide/> | Écrire et lancer des tests |
| TypeScript Handbook | <https://www.typescriptlang.org/docs/handbook/intro.html> | Types, génériques, narrowing, tsconfig |
| RxJS | <https://rxjs.dev/guide/overview> | Observables, opérateurs |
| Prettier | <https://prettier.io/docs/> | Formatage |
| Angular CLI | <https://angular.dev/tools/cli> | Commandes, génération, build |

### 2.3 Web, accessibilité, sécurité, performance

| Ressource | URL | Usage |
| --- | --- | --- |
| MDN Web Docs (FR) | <https://developer.mozilla.org/fr/> | HTML, CSS, JS, ARIA, Web APIs |
| web.dev | <https://web.dev> | Performance, Core Web Vitals, accessibilité |
| WCAG 2.2 (W3C) | <https://www.w3.org/TR/WCAG22/> | Norme de référence accessibilité |
| WAI-ARIA APG | <https://www.w3.org/WAI/ARIA/apg/> | Patterns ARIA (dialogues, tabs, menus) |
| OWASP Cheat Sheets | <https://cheatsheetseries.owasp.org/> | Sécurité applicative (auth, stockage, XSS…) |
| Can I use | <https://caniuse.com/> | Compatibilité navigateurs |
| Stack Overflow Developer Survey 2025 | <https://survey.stackoverflow.co/2025/technology> | Tendances d'usage des technologies |
| State of JS | <https://stateofjs.com/> | Enquêtes écosystème JS (à lire avec recul) |

### 2.4 Git, GitHub, open source

| Ressource | URL |
| --- | --- |
| GitHub Docs | <https://docs.github.com> |
| GitHub Actions | <https://docs.github.com/en/actions> |
| Open Source Guides | <https://opensource.guide/> |
| Conventional Commits | <https://www.conventionalcommits.org/fr/v1.0.0/> |
| Semantic Versioning | <https://semver.org/lang/fr/> |
| Choose a License | <https://choosealicense.com/> |
| Pro Git (FR) | <https://git-scm.com/book/fr/v2> |

### 2.5 Communautés (avec parcimonie)

- **Stack Overflow** — tag `angular` : pour des questions précises avec un repro minimal.
- **GitHub Issues / Discussions d'Angular** : bugs du framework.
- **Discord Angular** (lien sur `angular.dev/community`) : entraide.
- **ng-conf, ng-devh** : conférences (vidéos en ligne).
- **Google Developer Experts Angular** : blogs et contenus de qualité (à vérifier par la date).

---

## 3. Évaluer une ressource en 30 secondes

Avant de suivre un tutoriel, un article ou une vidéo :

| Question | Signal positif | Signal d'alerte |
| --- | --- | --- |
| **Date / version ?** | 2025–2027, mentionne Angular 19–22, standalone, signals | 2018–2022, « Angular 8 », `NgModule` partout |
| **Syntaxe ?** | `@if`, `@for`, `inject()`, `input()`, `signal()`, Signal Forms | `*ngIf`, `constructor(private …)`, `BehaviorSubject` partout, `zone.js` |
| **Source ?** | Auteur identifié, code testé, lien vers la doc officielle | Contenu généré sans vérification, API inventée |
| **Code complet ?** | Imports cohérents, commandes CLI reproductibles | Snippets incomplets, dépendances mystère |
| **Contexte ?** | Explique le pourquoi et les limites | « Meilleure pratique » sans justification |
| **Sécurité ?** | Rappelle les limites du mock | Conseils douteux (mot de passe en clair, `innerHTML`) |

> 🧠 **Règle** : la doc officielle **prime toujours**. Un article ou une vidéo sert à comprendre autrement, jamais à remplacer la référence de version.

---

## 4. Erreurs Angular : où chercher

1. Repérer le code `NGxxxx` dans le message (console/terminal).
2. Ouvrir <https://angular.dev/errors/NGxxxx> (ou utiliser la recherche de `angular.dev`).
3. Lire la cause, les exemples, les corrections.
4. Si l'erreur n'est pas Angular (TypeScript, Vitest, build), lire le message complet, isoler un repro minimal, consulter la doc de l'outil concerné.
5. Noter l'erreur + la cause + la solution dans le journal (tableau prévu dans le modèle).

Codes fréquents : `NG0201` (pas de provider), `NG04002` (route introuvable), `NG0500` (erreur d'hydratation), `NG0100` (expression modifiée pendant la vérification), `NG8001`/`NG8002` (élément/entrée inconnus dans un template — import manquant ou nom erroné).

---

## 5. Plan de veille (15 min par mois)

1. **Lire la roadmap** (<https://angular.dev/roadmap>) : statuts *production ready*, *developer preview*, *experimental*.
2. **Parcourir le blog officiel** (`blog.angular.dev`) : nouveautés de version, guides de migration.
3. **Survoler le guide de mise à jour** (`angular.dev/update`) : ne jamais lancer `ng update` sans lire les notes.
4. **Vérifier les versions installées** : `npx ng version`, `npm outdated` (ne pas mettre à jour en pleine phase de développement, sauf correction de sécurité).
5. **Mettre à jour cette documentation** si une API ou une version change (les docs font partie du code).

---

## 6. Journal des versions du projet

| Date | Version | Changement majeur | Doc impactée |
| --- | --- | --- | --- |
| 2027-01-01 | 0.0.0 → doc complète | Scaffold Angular 22.3.2, docs initiales | Toutes |

À compléter à chaque mise à jour de dépendance ou nouvelle phase terminée.

---

## 7. Pour aller plus loin

- **Refaire le projet en variante** : changer le thème, ajouter une page, remplacer Tailwind par Angular Material sur une page, implémenter `HttpAuthApi` avec un backend Express local.
- **Contribuer à l'open source** : commencer par des labels `good first issue` sur des dépôts Angular/français.
- **Approfondir** : Angular Aria & CDK, `httpResource`, animations, PWA, i18n, tester avec Playwright, performance avancée (NgOptimizedImage, budgets, prefetch).
- **Enseigner** : écrire un article ou présenter le projet à votre communauté — la meilleure preuve de maîtrise.

---

## 🧪 À faire

1. Choisissez 5 termes du glossaire que vous ne maîtrisez pas encore et écrivez une définition personnelle dans votre journal.
2. Testez la recherche d'un code d'erreur sur `angular.dev/errors` avec `NG04002`.
3. Prenez un tutoriel Angular que vous avez déjà suivi et appliquez-lui la grille d'évaluation en 30 secondes : est-il encore pertinent pour Angular 22 ?
4. Planifiez votre prochaine veille (15 min dans un mois) dans votre calendrier.

## 📚 Sources

- [angular.dev](https://angular.dev) — documentation officielle Angular v22
- [angular.dev/errors](https://angular.dev/errors) — encyclopédie des erreurs
- [tailwindcss.com/docs](https://tailwindcss.com/docs)
- [vitest.dev](https://vitest.dev/)
- [developer.mozilla.org](https://developer.mozilla.org/fr/)
- [w3.org/TR/WCAG22](https://www.w3.org/TR/WCAG22/)
- [cheatsheetseries.owasp.org](https://cheatsheetseries.owasp.org/)
- [docs.github.com](https://docs.github.com)
- [opensource.guide](https://opensource.guide/)

⬅️ Retour à la carte : [docs/README.md](./README.md)
