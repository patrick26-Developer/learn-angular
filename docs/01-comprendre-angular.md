# 01 — Comprendre Angular : utilité, marché, comparaison, modèle mental

> 🎯 **Objectif** — À la fin de ce guide, vous saurez expliquer ce qu'est Angular, pourquoi il existe, où il est demandé sur le marché, ce qui le distingue des autres frameworks, et comment ses concepts s'assemblent dans votre tête avant d'écrire la première ligne de code.

---

## 1. Qu'est-ce qu'Angular ?

**Angular** est une **plateforme de développement d'applications web** créée et maintenue par Google, écrite en **TypeScript**, publiée sous licence libre MIT. Ce n'est pas seulement une bibliothèque d'interface : c'est un **cadre complet et opinionné** qui fournit, dans un seul écosystème cohérent :

- un **modèle de composants** (classe TypeScript + template HTML + styles) ;
- un **système de réactivité** moderne fondé sur les **signals** ;
- un **routeur** complet (URL, lazy loading, guards, resolvers) ;
- des **formulaires** typés (Signal Forms, Reactive Forms) ;
- un **client HTTP** (`HttpClient`, `httpResource`, intercepteurs) ;
- un système d'**injection de dépendances** (DI) natif ;
- un **outil en ligne de commande** (Angular CLI) qui génère, compile, teste et optimise ;
- le **rendu serveur et hybride** (SSR, prerender, hydration) avec `@angular/ssr` ;
- des **outils de test** (Vitest par défaut depuis la v21) et de débogage (Angular DevTools).

> **Définition de travail** : Angular est un *framework applicatif front-end complet* : il impose une structure, fournit les briques indispensables et laisse peu de décisions « hors cadre ». C'est à la fois sa force (cohérence, maintenabilité à grande échelle) et ce qui impressionne au début.

### Ce qu'Angular n'est pas

- Ce n'est **pas AngularJS** (framework de 2010, abandonné, syntaxe `ng-app` / `$scope`). Les deux n'ont plus rien à voir. Attention aux vieux articles qui disent « AngularJS » pour parler d'Angular.
- Ce n'est **pas une simple bibliothèque de composants UI** (ce rôle est tenu par Angular Material, Angular CDK, Angular Aria, ou un design system Tailwind maison).
- Ce n'est **pas obligatoirement basé sur les NgModules** : depuis la v15/v16, les **composants standalone** sont la norme ; un nouveau projet Angular 22 n'a aucun `NgModule`.
- Ce n'est **pas un framework « file-based routing »** comme Next.js ou Nuxt : le routage est **configuré explicitement** dans des fichiers `Routes` (voir [04 — Routage](./04-routage-navigation.md)).

---

## 2. Petite histoire, et pourquoi beaucoup de tutoriels sont trompeurs

| Période | Jalon | Ce que ça change pour vous |
| --- | --- | --- |
| 2010 | **AngularJS** (v1) | Ancien framework, à oublier. |
| 2016 | **Angular 2+** (TypeScript, composants, modules, RxJS) | Base moderne ; beaucoup de tutos de cette époque utilisent `NgModule`. |
| 2019–2021 | Ivy, typage strict des formulaires, `standalone` en aperçu | Le typage devient sérieux. |
| 2023 (v16–v17) | **Signals**, control flow `@if`/`@for`, `@defer`, nouveaux builders Vite/esbuild | Tournant majeur : la réactivité fine et des templates plus lisibles. |
| 2024 (v18–v19) | Standalone par défaut, hydratation, HMR, zoneless expérimental | Les `NgModule` deviennent optionnels pour les nouveaux projets. |
| 2025 (v20–v21) | **Zoneless stable et par défaut**, `resource()`, hydratation incrémentale, **Signal Forms** (v21), Vitest, **Angular Aria** | On écrit du Angular moderne sans `zone.js`. |
| 2026 (v22) | **Signal Forms stables**, **Angular Aria stables**, `httpResource`, `OnPush` par défaut, compilateur TypeScript natif en préparation | **C'est la version de ce projet.** |

> ⚠️ **Piège n°1 des débutants** : suivre un tutoriel de 2020 qui utilise `NgModule`, `*ngIf`, `constructor(private http: HttpClient)` et `BehaviorSubject` partout. Ce code fonctionne encore en grande partie, mais ce n'est **pas** ce que nous écrivons en 2027. Réflexe : vérifier la **date** et la **version** d'un contenu, et croiser avec [angular.dev](https://angular.dev).

### Ancien style vs style moderne (Angular 22)

| Sujet | Ancien style (tutos pré-2023) | Style moderne (ce projet) |
| --- | --- | --- |
| Organisation | `NgModule` + `declarations` | Composants **standalone** (par défaut), `imports` dans `@Component` |
| Conditions / boucles | `*ngIf`, `*ngFor`, `*ngSwitch` | `@if`, `@for (…; track …)`, `@switch` |
| État réactif | `BehaviorSubject`, `RxJS` partout | `signal`, `computed`, `linkedSignal`, `resource` |
| Entrées / sorties | `@Input()`, `@Output() EventEmitter` | `input()`, `input.required()`, `output()`, `model()` |
| Injection | Constructeur | Fonction `inject()` |
| Détection de changements | `zone.js` | **Zoneless** (par défaut v21+), `OnPush` par défaut (v22) |
| Formulaires | `FormBuilder`, `ReactiveFormsModule` | **Signal Forms** (`@angular/forms/signals`) |
| Requêtes HTTP | `HttpClient` + RxJS | `HttpClient` / `httpResource` + signals |
| Nommage CLI | `user-profile.component.ts`, `UserProfileComponent` | `user-profile.ts`, `UserProfile` |
| Tests | Karma + Jasmine | **Vitest** |

---

## 3. À quoi sert Angular ? Cas d'usage réels

Angular excelle quand l'application est **grande, structurée, durable et développée par plusieurs équipes** :

- **Applications métier / ERP / CRM / back-offices** : formulaires complexes, permissions, tableaux de bord, dizaines d'écrans.
- **Systèmes d'information d'entreprise** : banques, assurances, santé, énergie, secteur public, télécoms, industrie.
- **Plateformes SaaS** : espaces clients, portails partenaires, outils internes.
- **E-commerce et fintech** riches en interactions (catalogues, tunnels, paiements, KYC).
- **Applications progressives (PWA)** et **sites à forte exigence SEO** grâce au SSR/prerender.
- **Applications temps réel** (flux, notifications, collaboration) grâce à RxJS, signals et WebSockets.

Ce qui rend Angular adapté à ces contextes :

1. **Cadre complet** : router, forms, HTTP, DI, SSR, tests sont fournis et évoluent ensemble.
2. **TypeScript fort** : les erreurs de type sont détectées tôt, les refactorings sont sûrs.
3. **Architecture guidée** : injection de dépendances, services, conventions officielles — un nouveau développeur comprend vite où se trouve quoi.
4. **Performance maîtrisée** : signals à granularité fine, zoneless, lazy loading, `@defer`, hydratation, budgets de bundle.
5. **Longue durée de vie** : engagement de Google, politique de versioning prévisible (majeure tous les ~6 mois), outil de migration `ng update`.
6. **Accessibilité sérieuse** : Angular Aria, CDK, guides a11y officiels.

---

## 4. La demande sur le marché mondial

### 4.1 Ce que disent les chiffres publics

Le **Stack Overflow Developer Survey 2025** (31 771 répondants, dont 24 759 professionnels) classe Angular parmi les technologies web les plus utilisées :

| Technologie web | Tous répondants | Développeurs professionnels |
| --- | --- | --- |
| Node.js | 48,7 % | 49,1 % |
| React | 44,7 % | 46,9 % |
| jQuery | 23,4 % | 24,1 % |
| Next.js | 20,8 % | 21,5 % |
| ASP.NET Core | 19,7 % | 21,3 % |
| Express | 19,9 % | 20,3 % |
| **Angular** | **18,2 %** | **19,8 %** |
| Vue.js | 17,6 % | 18,4 % |
| Svelte | 7,2 % | 6,9 % |

*Source : [Stack Overflow Developer Survey 2025 — Technology](https://survey.stackoverflow.co/2025/technology), section « Web frameworks and technologies ». Le même sondage mesure Tailwind CSS 4 à 21,8 % d'utilisation (technologies émergentes).*

### 4.2 Comment lire ces chiffres honnêtement

- **Angular n'est pas le framework le plus utilisé en volume** : React (et son méta-framework Next.js) domine le web grand public et les startups. Angular est ~7ᵉ des technologies web, juste derrière ASP.NET Core et Express, et légèrement devant Vue.
- **Mais Angular est très fort sur le segment « entreprises »** : les grands groupes, les banques, les assurances, les administrations, les ESN et les éditeurs de logiciels métier ont massivement investi dans Angular (souvent depuis AngularJS puis migré). Ces projets sont **longs, gros, et recrutent des profils Angular régulièrement**.
- **La communauté est active et institutionnelle** : Google maintient le framework, publie une roadmap publique (angular.dev/roadmap), un blog, des conférences (ng-conf, ng-dev), des Google Developer Experts, et un écosystème mature (Angular Material, CDK, NgRx, PrimeNG, spartan/ui, ngx-translate…).
- **Les chiffres varient selon les sources et les pays** : un sondage sur les développeurs (Stack Overflow, State of JS) mesure l'usage déclaré, pas les offres d'emploi ; les job boards mesurent les annonces. Les deux se complètent.

### 4.3 Ce que ça implique pour votre carrière

- **Un profil Angular est un profil « entreprise »** : on vous demandera de la rigueur (typed, tests, architecture, accessibilité, performance, sécurité), pas seulement de savoir aligner des `<div>`.
- **Angular + TypeScript + RxJS + signals + tests + SSR + CI** est une combinaison très employable sur les projets structurés.
- **Les salaires** varient fortement par pays, séniorité et secteur. Ne croyez pas un chiffre unique trouvé sur un blog : consultez localement LinkedIn, Indeed, Glassdoor, les baromètres de votre pays, et regardez la **tendance sur 12 mois**.
- **Le meilleur différenciateur** reste la capacité à **livrer et expliquer** : ce projet open source, avec sa documentation, ses tests et son historique Git, sera une vraie preuve de compétence.

> 💡 **Comment vérifier le marché vous-même (10 minutes)** : recherchez « développeur Angular » + votre ville/pays sur deux job boards, notez le nombre d'offres, les technologies citées à côté (Tailwind ? NgRx ? SSR ?), et les fourchettes de salaire. Refaites l'exercice dans 3 mois. C'est plus fiable que n'importe quel article.

---

## 5. Comparaison honnête : Angular face aux autres

Il n'y a **pas de « meilleur framework » dans l'absolu** : il y a un outil adapté à un contexte, une équipe et un problème.

| Critère | **Angular 22** | **React 19 + écosystème** | **Vue 3 / Nuxt** | **Svelte / SvelteKit** |
| --- | --- | --- | --- | --- |
| Nature | Framework complet, opinionné | Bibliothèque UI + choix d'architecture | Framework progressif + méta-framework | Compilateur + méta-framework |
| Langage | TypeScript first | JS/TS, souvent TS | JS/TS (TS optionnel) | JS/TS (TS optionnel) |
| Routage | Inclus, configuré (`Routes`), lazy, guards | Bibliothèque (React Router) ou Next.js (file-based) | Vue Router / Nuxt (file-based) | SvelteKit (file-based) |
| État | Signals (+ RxJS), services, DI native | Hooks, Context, Zustand/Redux, etc. | `ref`/`reactive`, Pinia | Runes, stores |
| Formulaires | Signal Forms, Reactive Forms, template-driven | Bibliothèques (React Hook Form…) | Formulaires natifs / VeeValidate | Superforms / natifs |
| Injection de dépendances | **Native et centrale** | Pas native (Context/libs) | `provide/inject` | Contexte |
| CLI & outillage | **Angular CLI** très complet | Vite, Next CLI, etc. | Vite, Nuxt CLI | Vite, SvelteKit CLI |
| SSR / rendu hybride | **Inclus** (`@angular/ssr`, prerender, hydration) | Via Next.js / Remix / etc. | Via Nuxt | Via SvelteKit |
| UI / accessibilité | Material, CDK, **Angular Aria** | Très riche (shadcn/ui, MUI, Radix…) | Riche | Riche |
| Courbe d'apprentissage | **La plus élevée** au départ (beaucoup de concepts) | Moyenne (écosystème à choisir) | Douce | Douce |
| Liberté d'architecture | Cadrée | Très libre (parfois trop) | Intermédiaire | Cadrée par SvelteKit |
| Adapté aux… | Grandes apps d'entreprise, équipes nombreuses, longue durée | Tout type de produit, startups, recrutement large | Produits web modernes, équipes mixtes | Projets légers, perfs maximales, DX moderne |

### Ce qui distingue vraiment Angular

1. **« Batteries included »** : pas besoin de choisir un routeur, une lib de formulaires, un système de DI, un runner de tests, une solution SSR. Tout est first-party et testé ensemble.
2. **Injection de dépendances de première classe** : testabilité, découplage, remplacement d'implémentation (mock → HTTP) sans toucher aux composants.
3. **TypeScript de bout en bout**, y compris dans les templates (vérification de types des expressions, des inputs, des formulaires).
4. **Réactivité par signals** : fine, explicite, sans magie de « hooks » avec règles de dépendances cachées.
5. **Structure pour les grandes équipes** : conventions officielles, style guide, CLI qui génère le même squelette pour tout le monde, migrations automatiques (`ng update`).

### Quand choisir quoi ? (règle de pouce)

- **Angular** : application métier complexe, équipe nombreuse, exigences de maintenabilité, sécurité, a11y, SSR, durée de vie > 2 ans, recrutement dans un vivier « entreprise ».
- **React / Next.js** : produit grand public, équipe qui veut maximiser la liberté et le vivier de recrutement, forte composante SEO/marketing.
- **Vue / Nuxt** : équipe qui veut une courbe douce et un cadre progressif, produits web modernes.
- **Svelte / SvelteKit** : priorité à la légèreté, à la performance et au plaisir d'écriture, petit budget/équipe.

> 🧠 **À retenir** : apprendre Angular ne vous enferme pas. Vous apprenez des compétences **transférables et recherchées** : TypeScript strict, réactivité, DI, architecture, routage, SSR, a11y, tests, Git. Si vous maîtrisez Angular, vous apprendrez React ou Vue en quelques semaines — l'inverse est aussi vrai.

---

## 6. Pourquoi apprendre Angular en 2027 ?

1. **Compétence entreprise recherchée** : les projets Angular sont nombreux, souvent critiques, et les profils qui savent *aussi* faire de l'UI/UX, des tests et du SSR sont rares.
2. **Un cadre qui vous force à progresser** : DI, typage, signals, formulaires, SSR — vous apprenez des concepts d'ingénierie, pas juste une syntaxe.
3. **Un écosystème cohérent** : une seule source officielle (angular.dev) pour le guide, l'API, les erreurs, le style et la roadmap.
4. **Un framework modernisé** : signals, zoneless, Signal Forms, Angular Aria, hydratation incrémentale, `httpResource` — Angular 22 n'a plus grand-chose à voir avec les lourdeurs qu'on lui reprochait.
5. **L'accessibilité intégrée** : Angular Aria et CDK fournissent des patterns accessibles (tabs, menus, dialogues) ; c'est un vrai différenciateur pour un profil « senior UI/UX ».
6. **La polyvalence** : SSR, API, formulaires, temps réel, PWA, mobile (Ionic), desktop (Electron) — un seul socle de compétences.
7. **Le marché de l'open source** : un dépôt public bien documenté comme celui-ci démontre votre capacité à écrire, structurer, tester et expliquer.
8. **L'IA ne remplace pas la compréhension** : savoir lire du code Angular, diagnostiquer une erreur et concevoir une architecture est exactement ce qui distingue un développeur d'un simple utilisateur de chatbot.

---

## 7. Le modèle mental : les 7 piliers

Avant de coder, retenez cette carte. Chaque pilier renvoie au guide correspondant.

```mermaid
flowchart TB
    A["Application Angular"] --> B["1. Composant<br/>classe TS + template HTML + styles"]
    A --> C["2. Template<br/>bindings, @if, @for, @defer"]
    A --> D["3. Réactivité<br/>signals, computed, effect"]
    A --> E["4. Injection de dépendances<br/>services, inject()"]
    A --> F["5. Routage<br/>Routes, RouterOutlet, guards"]
    A --> G["6. Formulaires & HTTP<br/>Signal Forms, HttpClient, resource"]
    A --> H["7. Outils & rendu<br/>CLI, build, SSR, tests, Tailwind"]
    B --> D
    B --> C
    F --> B
    E --> G
```

| Pilier | Idée clé | Guide |
| --- | --- | --- |
| 1. Composant | Un composant = une classe TypeScript décorée (`@Component`) avec un template HTML, des styles, et un sélecteur. Une **page** est un composant associé à une route. | [05](./05-composants-pages-templates.md) |
| 2. Template | Le HTML enrichi d'Angular : interpolation `{{ }}`, bindings `[prop]`, `(event)`, `@if`, `@for`, `@switch`, `@let`, `@defer`. | [05](./05-composants-pages-templates.md) |
| 3. Réactivité | Un `signal` est une boîte à valeur qui **notifie** Angular quand elle change. `computed` dérive, `effect` réagit. En zoneless, c'est le cœur de la mise à jour de l'écran. | [05](./05-composants-pages-templates.md), [08](./08-services-etat-donnees-mock.md) |
| 4. Injection de dépendances | Un service (`@Injectable`) est fourni par le système de DI et récupéré avec `inject()` ou dans le constructeur. On remplace facilement une implémentation par une autre (mock → HTTP). | [08](./08-services-etat-donnees-mock.md) |
| 5. Routage | Une URL correspond à une **route** déclarée dans `Routes`. Les routes peuvent être imbriquées, chargées à la demande (lazy) et protégées par des **guards**. | [04](./04-routage-navigation.md) |
| 6. Formulaires & HTTP | Les données du formulaire vivent dans un modèle signal ; les validations dans un schéma. Les échanges réseau passent par `HttpClient` ou `httpResource`. | [07](./07-formulaires-auth-mock.md), [08](./08-services-etat-donnees-mock.md) |
| 7. Outils & rendu | La CLI génère et build ; Tailwind génère le CSS ; le serveur Express + `@angular/ssr` rend le HTML côté serveur et hydrate le navigateur ; Vitest teste. | [02](./02-installation-outils-commandes.md), [06](./06-tailwind-design-system-ui-ux.md), [09](./09-serveur-ssr-configuration.md) |

### Ce que « réactif » veut dire ici (version courte)

```ts
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  template: `
    <p>Compteur : {{ count() }}</p>
    <p>Double : {{ double() }}</p>
    <button type="button" (click)="increment()">+1</button>
  `,
})
export class Counter {
  protected readonly count = signal(0);
  protected readonly double = computed(() => this.count() * 2);

  protected increment(): void {
    this.count.update((value) => value + 1);
  }
}
```

- `count()` **lit** le signal ; `count.set()` / `count.update()` le **modifie**.
- `double` est **recalculé automatiquement** quand `count` change, uniquement quand quelqu'un le lit.
- Quand l'utilisateur clique, Angular sait exactement quelle partie du template doit être mise à jour. **Pas de zone.js, pas de « tout se recharge »**.

---

## 8. Cycle de vie d'une application Angular (vue d'ensemble)

### 8.1 Côté navigateur (CSR)

```mermaid
flowchart LR
    A["index.html"] --> B["main.ts"]
    B --> C["bootstrapApplication(App, appConfig)"]
    C --> D["app.config.ts : providers"]
    D --> E["Router : app.routes.ts"]
    E --> F["Composant de la route"]
    F --> G["App template : router-outlet"]
    G --> H["DOM + Tailwind CSS"]
    I["Signaux / événements"] --> F
```

1. Le navigateur charge `index.html`, qui contient `<app-root></app-root>`.
2. `main.ts` démarre l'application via `bootstrapApplication(App, appConfig)`.
3. `app.config.ts` enregistre les **providers** globaux (routeur, hydratation…).
4. Le routeur lit l'URL et affiche le composant correspondant dans `<router-outlet />` (défini dans le template racine `app.html`).
5. Les interactions mettent à jour des signals ; Angular re-rend les portions concernées.

### 8.2 Côté serveur (SSR / prerender) dans ce dépôt

```mermaid
flowchart LR
    A["Requête HTTP"] --> B["server.ts (Express)"]
    B --> C["AngularNodeAppEngine.handle(req)"]
    C --> D["main.server.ts"]
    D --> E["bootstrapApplication(App, config serveur)"]
    E --> F["app.config.server.ts + app.routes.server.ts"]
    F --> G["HTML rendu côté serveur"]
    G --> H["Navigateur : HTML + hydratation"]
```

- Le serveur Express (`src/server.ts`) sert les fichiers statiques du build (`dist/learn-angular/browser`) puis délègue les autres requêtes à Angular.
- Selon la route, Angular **pré-génère** la page au build (`RenderMode.Prerender`), la **rend à la demande** (`Server`) ou laisse le **navigateur** la rendre (`Client`).
- Le navigateur reçoit du HTML déjà prêt puis **hydrate** l'application : le JavaScript reprend la main sans reconstruire le DOM.
- Tout cela est détaillé dans [09 — Serveur, SSR & configuration](./09-serveur-ssr-configuration.md). Retenez juste : **une app Angular moderne peut être rendue côté serveur, et ce dépôt est configuré pour ça**.

---

## 9. Comment apprendre sans se perdre

Le piège n'est pas la difficulté : c'est le **saupoudrage** (regarder 10 vidéos, copier 3 snippets, ne rien construire). La méthode de ce projet :

1. **Un pilier à la fois, dans l'ordre des phases** : voir [11 — Parcours d'apprentissage](./11-parcours-apprentissage.md).
2. **Toujours construire quelque chose de visible** : chaque phase produit un écran ou une fonctionnalité qui marche.
3. **Expliquer avant de continuer** : si vous ne pouvez pas expliquer un concept à voix haute en 2 minutes, relisez et notez-le dans le journal.
4. **Accepter de casser** : modifier le code exprès pour voir l'erreur, lire le message, comprendre, réparer. C'est ainsi qu'on apprend le debugging.
5. **Documentation officielle d'abord** : `angular.dev` a un guide, un tutoriel interactif, une API, un glossaire d'erreurs (`/errors`), un style guide et une roadmap.
6. **IA en dernier recours encadré** : voir [12 — Méthode & autonomie](./12-methode-autonomie-humaine-ia.md). D'abord 20 minutes seul, puis des indices, jamais du copier-coller aveugle.

---

## 10. Les pièges de débutant (et comment les éviter)

| Piège | Pourquoi c'est tentant | Ce qu'il faut faire |
| --- | --- | --- |
| Suivre un tutoriel obsolète | Beaucoup de contenu 2018–2022 arrive en premier dans les recherches | Vérifier la version (v22), privilégier `angular.dev`, ignorer `NgModule`, `*ngIf`, `zone.js` |
| Mettre toute la logique dans le template | Ça « marche » vite | Déplacer les calculs dans `computed()` ou des méthodes claires dans la classe |
| Utiliser `any` pour faire taire TypeScript | Plus rapide sur le moment | Typer les modèles, lire l'erreur, corriger la vraie cause |
| Accéder à `localStorage` ou `window` au démarrage | Ça marche dans le navigateur | Passer par un service SSR-safe (`isPlatformBrowser`) — voir doc 08 |
| Créer un service fourre-tout `DataService` | Simple au début | Découper par domaine : `AuthService`, `MockDataApi`, `ThemeService` |
| Croire que le dossier = l'URL | Habitude Next.js/Nuxt | Le routage est **configuré** dans `*.routes.ts` (doc 04) |
| Appeler des fonctions dans le template | Ça marche | Utiliser `computed()` (mémoïsé) plutôt qu'un appel de méthode à chaque cycle |
| Ignorer le mobile et l'accessibilité | On code sur desktop | Tester 375 px, clavier, contraste, lecteur d'écran dès le premier écran |
| Copier du code IA sans le comprendre | Ça donne l'impression d'avancer | Protocole IA du doc 12 + journal de transparence |
| Vouloir tout finir avant de montrer | Peur du jugement | Commits petits, PR lisibles, journal, progression visible |

---

## 🧪 À faire (10 minutes, sans coder)

1. Ouvrez [angular.dev](https://angular.dev) et repérez les entrées : *Overview*, *Essentials*, *Tutorials*, *Style Guide*, *Roadmap*.
2. Ouvrez [angular.dev/roadmap](https://angular.dev/roadmap) : repérez les fonctionnalités marquées **production ready** (Signal Forms, Zoneless, Angular Aria, resource…).
3. Écrivez dans votre journal, en 3 phrases et avec vos mots : *« Angular est… »*, *« Il se distingue par… »*, *« Ce qui me semble le plus difficile sera… »*.
4. Regardez la table de correspondance ancien/moderne ci-dessus et cochez les 3 notions que vous ne connaissez pas encore.

## 📚 Sources

- [angular.dev — What is Angular?](https://angular.dev/overview)
- [angular.dev — Roadmap](https://angular.dev/roadmap)
- [angular.dev — Style guide](https://angular.dev/style-guide)
- [Stack Overflow Developer Survey 2025 — Technology](https://survey.stackoverflow.co/2025/technology)
- [Stack Overflow Developer Survey 2025 — Work / salaires](https://survey.stackoverflow.co/2025/work)
- [Tailwind CSS v4](https://tailwindcss.com/docs)

➡️ Suivant : [02 — Installation, outils, commandes](./02-installation-outils-commandes.md)
