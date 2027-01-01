# 05 — Composants, pages et templates

> 🎯 **Objectif** — Savoir créer un composant Angular 22 de zéro, comprendre son anatomie, concevoir son API (`input`, `output`, `model`), écrire des templates modernes (`@if`, `@for`, `@switch`, `@let`, `@defer`), utiliser les signals, les pipes, la projection de contenu, le cycle de vie, et distinguer **page**, **layout** et **composant UI**.

---

## 1. Le vocabulaire : qui fait quoi ?

| Type | Définition | Exemple dans le projet | Dossier |
| --- | --- | --- | --- |
| **Composant UI** (présentationnel) | Brique visuelle réutilisable, sans logique métier. Reçoit des `input()`, émet des `output()`. | `Button`, `InputField`, `Alert`, `Badge`, `Avatar`, `OtpInput` | `shared/ui/<nom>/` |
| **Layout** | Coquille de page avec navigation et `<router-outlet />` pour les pages enfants. | `PublicLayout`, `AuthLayout`, `DashboardLayout` | `shared/layout/<nom>/` |
| **Page** (composant routé, « smart ») | Orchestre une URL : lit les paramètres, appelle les services, assemble les composants UI. | `Home`, `Login`, `Register`, `OtpVerify`, `Overview`, `NotFound` | `features/<domaine>/<page>/` |
| **Directive** | Comportement attaché à un élément existant (sans template). | future `appAutofocus`, `appClickOutside` | `shared/directives/` |
| **Pipe** | Transformation de valeur dans un template. | `InitialsPipe` | `shared/pipes/` |
| **Service** | État partagé et/ou logique métier, injecté via la DI. | `AuthService`, `ThemeService`, `MockAuthApi` | `core/<domaine>/` |

> 🧠 **Règle** : une **page** orchestre, un **composant UI** affiche. Si un composant UI commence à injecter `AuthService` ou `Router`, c'est probablement qu'il devrait être une page, ou recevoir l'information via un `input()` / `output()`.

---

## 2. Anatomie d'un composant Angular 22

Un composant = **une classe TypeScript** décorée par `@Component`, **un template HTML**, **des styles** (souvent du Tailwind directement dans le template), et **un fichier de test**.

```ts
// src/app/shared/ui/button/button.ts (cible Phase 1 — version simplifiée)
import { Component, computed, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-button',
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {
  readonly variant = input<ButtonVariant>('primary');
  readonly size = input<ButtonSize>('md');
  readonly loading = input(false);
  readonly disabled = input(false);

  protected readonly isDisabled = computed(() => this.disabled() || this.loading());

  protected readonly classes = computed(() => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl font-semibold ' +
      'transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 ' +
      'focus-visible:ring-brand-500 focus-visible:ring-offset-2 ' +
      'disabled:cursor-not-allowed disabled:opacity-60';
    const variants: Record<ButtonVariant, string> = {
      primary: 'bg-brand-600 text-white hover:bg-brand-700',
      secondary: 'border border-slate-300 bg-white text-slate-900 hover:bg-slate-50',
      ghost: 'text-slate-700 hover:bg-slate-100',
      danger: 'bg-red-600 text-white hover:bg-red-700',
    };
    const sizes: Record<ButtonSize, string> = {
      sm: 'h-9 px-3 text-sm',
      md: 'h-11 px-4 text-sm',
      lg: 'h-12 px-5 text-base',
    };
    return `${base} ${variants[this.variant()]} ${sizes[this.size()]}`;
  });
}
```

```html
<!-- button.html -->
<button
  type="button"
  [class]="classes()"
  [disabled]="isDisabled()"
  [attr.aria-busy]="loading()"
>
  @if (loading()) {
    <app-spinner class="h-4 w-4" />
  }
  <ng-content />
</button>
```

Points clés :

- `@Component` est un **décorateur** : il attache des métadonnées à la classe.
  - `selector: 'app-button'` → utilisable via `<app-button>`.
  - `templateUrl` / `styleUrl` (singulier depuis Angular 17) → fichiers externes.
  - **`imports`** : depuis Angular 19, un composant est **standalone par défaut** ; il déclare lui-même les composants/pipes/directives de son template (ici il faudrait importer `Spinner`). Pas de `NgModule`.
  - `changeDetection` : **`OnPush` est la stratégie par défaut en Angular 22** (zoneless). Pas besoin de l'écrire, et surtout pas de `Default`.
- La classe expose des **signaux** (`signal`, `computed`) et des **inputs** (`input()`) auxquels le template accède directement.
- `protected` = membres utilisés **uniquement par le template** (bonne pratique du style guide). Les membres publics forment l'API externe.
- `readonly` sur les `input()`, `output()`, `model()`, `viewChild()`… car Angular les initialise.
- **Zéro logique lourde dans le template** : les classes conditionnelles sont calculées dans `computed()`.

### Les 4 fichiers d'un composant

| Fichier | Rôle |
| --- | --- |
| `button.ts` | Classe, métadonnées, état, API (`input`/`output`), logique de présentation. |
| `button.html` | Template (HTML + control flow + bindings + classes Tailwind). |
| `button.css` | Styles spécifiques au composant. **Souvent vide** quand tout est en Tailwind ; on peut supprimer le fichier et la ligne `styleUrl`. |
| `button.spec.ts` | Tests unitaires Vitest. |

---

## 3. Générer un composant avec la CLI

```powershell
# Voir sans créer
npx ng g component shared/ui/button --dry-run

# Créer (les 4 fichiers, classe Button, sélecteur app-button)
npx ng g component shared/ui/button

# Page sans fichier de test initial (à faire seulement si justifié)
npx ng g component features/auth/login --skip-tests
```

Le fichier généré ressemble à ceci :

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-button',
  imports: [],
  templateUrl: './button.html',
  styleUrl: './button.css',
})
export class Button {}
```

À faire juste après la génération :
1. Écrire le template (`button.html`).
2. Supprimer `styleUrl` + `button.css` si aucun style propre n'est nécessaire.
3. Ajouter les imports nécessaires dans `imports: [...]`.
4. Écrire/adapter le test (`button.spec.ts`).
5. **Déclarer la route** si c'est une page (voir doc 04).

> ⚠️ **Piège** : un composant créé avec `ng g component` sans route n'est **jamais affiché**. Une page doit être déclarée dans `*.routes.ts` ; un composant UI doit être importé dans le `imports` du composant parent.

---

## 4. L'API d'un composant : `input`, `output`, `model`

### 4.1 Entrées : `input()` / `input.required()`

```ts
import { Component, input } from '@angular/core';

@Component({ /* … */ })
export class Avatar {
  readonly initials = input.required<string>();  // obligatoire
  readonly size = input<'sm' | 'md' | 'lg'>('md'); // valeur par défaut
  readonly label = input('');                    // optionnel
}
```

```html
<app-avatar initials="CM" size="lg" label="Camille Martin" />
```

- `input.required<T>()` : le compilateur (et les templates) imposent que le parent fournisse la valeur.
- La valeur se lit **en appelant le signal** : `this.size()`.
- Les inputs sont en lecture seule côté enfant : `this.size.set()` n'existe pas.
- Un `input()` peut avoir une transformation : `input(0, { transform: numberAttribute })` (utile pour les attributs HTML qui arrivent en chaîne). À utiliser avec parcimonie.
- Noms d'inputs : sans préfixe `is`/`on` (**`loading`**, pas `isLoading`), en camelCase.

### 4.2 Sorties : `output()`

```ts
import { Component, output } from '@angular/core';

@Component({
  selector: 'app-otp-input',
  template: `<!-- … -->`,
})
export class OtpInput {
  readonly completed = output<string>();
  readonly codeChange = output<string>();

  protected onCodeFilled(code: string): void {
    this.completed.emit(code);
  }
}
```

```html
<app-otp-input (completed)="verify($event)" (codeChange)="onCodeChange($event)" />
```

- Le nom de l'output décrit **ce qui s'est passé** (`completed`, `saved`, `closed`), sans préfixe `on`.
- `$event` contient la valeur émise.
- Pour un `Button`, inutile de créer un output `clicked` : le clic natif du `<button>` interne **remonte** jusqu'à `<app-button (click)="save()">`. En revanche, pour un composant qui encapsule plusieurs éléments (`OtpInput`, `Modal`), un output explicite est plus clair.

### 4.3 Liaison bidirectionnelle : `model()`

```ts
import { Component, model } from '@angular/core';

@Component({
  selector: 'app-search-input',
  template: `
    <input
      type="search"
      [value]="value()"
      (input)="value.set($any($event.target).value)"
    />
  `,
})
export class SearchInput {
  readonly value = model(''); // input + output "valueChange" automatiquement
}
```

```html
<app-search-input [(value)]="query" />
```

`model()` crée une entrée `value` et une sortie `valueChange` : la syntaxe « banane dans la boîte » `[(value)]` fonctionne. Utilisé pour les champs de formulaire personnalisés (`OtpInput`, `PasswordInput` si besoin).

### 4.4 Bonnes pratiques d'API

- Peu d'inputs, bien nommés, typés strictement (unions littérales plutôt que `string`).
- Un composant = une responsabilité. Si un composant a 15 inputs, découpez-le.
- Les variantes (`variant`, `size`) se modélisent par des **unions** (`'primary' | 'secondary' | …`), pas par des booléens multiples (`isPrimary`, `isLarge`…).
- Les composants UI ne connaissent **pas** les services métier : ils reçoivent tout par inputs.

---

## 5. Signals : le cœur de la réactivité Angular moderne

### 5.1 Les trois primitives de base

```ts
import { Component, computed, signal } from '@angular/core';

@Component({ /* … */ })
export class Counter {
  protected readonly count = signal(0);                          // état modifiable
  protected readonly double = computed(() => this.count() * 2);  // état dérivé (mémoïsé)
  protected readonly isEven = computed(() => this.count() % 2 === 0);
}
```

| Primitive | Rôle | Lecture | Écriture |
| --- | --- | --- | --- |
| `signal(initial)` | État mutable | `s()` | `s.set(v)`, `s.update(fn)` |
| `computed(fn)` | Valeur dérivée, recalculée seulement si ses dépendances changent | `c()` | Interdit (dérivé) |
| `effect(fn)` | Effet de bord réactif (rare, à utiliser avec parcimonie) | — | — |

`linkedSignal` (valeur dérivée **réinitialisable**), `resource()` / `httpResource()` (chargement asynchrone) et `toSignal()` (interop RxJS) sont détaillés dans [08 — Services & données](./08-services-etat-donnees-mock.md).

### 5.2 Comment Angular met à jour l'écran (zoneless)

- Ce projet n'utilise **pas `zone.js`** (zoneless par défaut depuis Angular 21). Angular ne « surveille » plus tous les événements asynchrones.
- Angular re-rend une portion de template quand :
  - un **signal lu par ce template** change ;
  - un **événement** (`(click)`, `(input)`…) lié dans le template se produit ;
  - un **input** du composant change ;
  - un `markForCheck()` est appelé (rare, cas avancés).
- Conséquence pratique : **mettez votre état dans des signals**. Une simple propriété de classe modifiée dans un `setTimeout` ou après un `await` ne rafraîchira pas l'écran toute seule. Les événements et les `await` déclenchés depuis le template via `(click)` fonctionnent car Angular notifie après le handler ; pour tout flux asynchrone externe (WebSocket, timer, callback), passez par un signal.

```ts
// ✅ met à jour l'écran
protected readonly message = signal('Chargement…');
async load(): Promise<void> {
  const data = await this.api.fetch();
  this.message.set(data.text);
}

// ❌ ne mettra pas à jour l'écran tout seul en zoneless
protected message2 = 'Chargement…';
setTimeout(() => { this.message2 = 'Terminé'; }, 1000);
```

### 5.3 `effect()` : quand (ne pas) l'utiliser

- ✅ Synchroniser un état externe : titre du document, `localStorage`, `document.documentElement.classList`.
- ❌ Calculer une valeur dérivée → utiliser `computed()`.
- ❌ Réagir à un clic → mettre le code dans le handler `(click)`.
- En général, on préfère **les méthodes explicites** aux effets implicites (plus faciles à tester et à raisonner). Le `ThemeService` utilisera un `effect` pour appliquer la classe `.dark` — c'est un cas légitime.

### 5.4 Requêtes de vue : `viewChild`, `contentChild`

```ts
import { Component, ElementRef, viewChild } from '@angular/core';

@Component({ /* … */ })
export class SearchBox {
  protected readonly input = viewChild.required<ElementRef<HTMLInputElement>>('input');

  focus(): void {
    this.input().nativeElement.focus();
  }
}
```

```html
<input #input type="search" />
```

Les queries par signal remplacent `@ViewChild`/`@ContentChild`. Elles sont préférables aux accès DOM manuels (`document.querySelector`), qui ne sont pas SSR-safe.

---

## 6. Le langage des templates

### 6.1 Les bindings

| Syntaxe | Nom | Exemple |
| --- | --- | --- |
| `{{ expression }}` | Interpolation | `{{ user().firstName }}` |
| `[property]="expr"` | Liaison de propriété DOM | `[disabled]="loading()"`, `[value]="query()"` |
| `[attr.aria-label]="expr"` | Attribut HTML (quand il n'y a pas de propriété) | `[attr.aria-label]="'Fermer ' + label()"` |
| `[class.actif]="expr"` / `[class]="{…}"` | Classe CSS | `[class.ring-2]="isActive()"` |
| `[style.color]="expr"` / `[style]="…"` | Style inline (rare avec Tailwind) | `[style.max-width.px]="largeur()"` |
| `(click)="handler()"` | Écoute d'événement | `(click)="submit()"`, `(keydown.escape)="close()"` |
| `#ref` | Variable de template | `<input #email /> {{ email.value }}` |
| `@let nom = expr;` | Variable locale réutilisable | `@let user = currentUser();` |

> Le style guide Angular recommande `[class]` et `[style]` plutôt que `ngClass`/`ngStyle` (plus lisibles et plus rapides).

### 6.2 Control flow : `@if`, `@for`, `@switch`

```html
@if (user(); as u) {
  <p>Bonjour {{ u.firstName }} 👋</p>
} @else if (loading()) {
  <app-spinner />
} @else {
  <p>Veuillez vous connecter.</p>
}

<ul>
  @for (module of modules(); track module.id) {
    <li>{{ module.title }} — {{ module.progress }} %</li>
  } @empty {
    <li>Aucun module pour le moment.</li>
  }
</ul>

@switch (status()) {
  @case ('loading') { <app-spinner /> }
  @case ('error') { <app-alert variant="error">Une erreur est survenue.</app-alert> }
  @case ('success') { <app-alert variant="success">Enregistré.</app-alert> }
  @default { <p>Prêt.</p> }
}
```

- `@for` **exige** `track` : une expression stable et unique par élément (`item.id`, pas `$index` sauf liste statique). Sans `track`, Angular ne compile pas.
- `@empty` s'affiche si la liste est vide.
- `@if (expr; as alias)` crée une variable locale pratique.
- **Oubliez `*ngIf`, `*ngFor`, `*ngSwitch`** : ce sont les anciennes syntaxes structurelles (toujours supportées pour du code existant, mais plus utilisées dans les nouveaux projets).

### 6.3 `@let`

```html
@let total = modules().length;
@let done = completedCount();
<p>{{ done }} / {{ total }} modules terminés</p>
```

Utile pour éviter de recalculer/appeler plusieurs fois la même expression. En cas de calcul complexe, préférez tout de même un `computed()` dans la classe.

### 6.4 `@defer` : charger un bloc à la demande

```html
@defer (on viewport; prefetch on idle) {
  <app-activity-chart />
} @placeholder (minimum 200ms) {
  <div class="h-64 animate-pulse rounded-2xl bg-slate-100 dark:bg-slate-800"></div>
} @loading (minimum 150ms) {
  <app-spinner />
} @error {
  <app-alert variant="error">Le graphique n'a pas pu être chargé.</app-alert>
}
```

Déclencheurs : `on idle`, `on viewport`, `on interaction`, `on hover`, `on timer(2s)`, `when condition()`. Voir [04 — Routage & `@defer`](./04-routage-navigation.md#53-defer--différer-une-partie-dun-template).

### 6.5 Bonnes pratiques de template

- **HTML sémantique** : `<button>` pour une action, `<a routerLink>` pour une navigation, `<nav>`, `<main>`, `<header>`, `<section>`, `<label>`.
- **Pas de logique complexe** : `{{ computeSomething(a, b, c) }}` → `computed()`. Les appels de fonction dans le template s'exécutent à chaque vérification.
- **Pas de `any`** dans les templates : `$any($event.target).value` est toléré dans un handler d'événement simple, mais préférez un `Event` typé ou `[(ngModel)]`/Signal Forms.
- **Accessibilité** : `aria-*`, `role`, focus, `alt` sur les images, libellés associés.
- **Tailwind** : classes lisibles, pas de chaînes construites dynamiquement (`bg-${color}-500` ne sera pas détecté par Tailwind) — utilisez des dictionnaires de classes complètes dans le TS.

---

## 7. Les pipes

Un **pipe** transforme une valeur dans le template : `{{ valeur | monPipe:arg }}`.

**Pipes intégrés utiles** : `date`, `currency`, `decimal`, `percent`, `uppercase`, `lowercase`, `titlecase`, `json` (debug), `slice`, `keyvalue`. Pour les dates/devises, précisez la locale (`date:'longDate':'fr-FR'`).

**Créer un pipe** :

```powershell
npx ng g pipe shared/pipes/initials
```

```ts
// src/app/shared/pipes/initials-pipe.ts (cible)
import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'initials' })
export class InitialsPipe implements PipeTransform {
  transform(fullName: string | null | undefined): string {
    if (!fullName?.trim()) {
      return '?';
    }
    return fullName
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? '')
      .join('');
  }
}
```

```ts
import { InitialsPipe } from '../../shared/pipes/initials-pipe';

@Component({
  imports: [InitialsPipe],
  // …
})
export class Avatar { /* … */ }
```

```html
<span>{{ fullName() | initials }}</span>
```

- Un pipe **pur** (par défaut) n'est recalculé que si son entrée change.
- Les pipes sont **standalone** par défaut : importez-les dans le `imports` du composant qui les utilise.
- Évitez les pipes pour de la logique métier complexe : un `computed()` est souvent plus lisible et testable.

---

## 8. Projection de contenu et élément hôte

### 8.1 `<ng-content>` : le composant comme « boîte »

```html
<!-- card.html -->
<article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
  <header class="mb-4">
    <ng-content select="[cardTitle]" />
  </header>
  <ng-content />
</article>
```

```html
<app-card>
  <h2 cardTitle class="text-lg font-semibold">Progression</h2>
  <p>3 modules sur 8 terminés.</p>
</app-card>
```

- `<ng-content />` projette le contenu fourni par le parent.
- `select="[cardTitle]"` permet des emplacements nommés.
- La projection est idéale pour `Card`, `Alert`, `Modal`, `EmptyState`.

### 8.2 `:host`, `host: {}` et encapsulation

- Chaque composant a un **élément hôte** (`<app-button>`), stylable avec `:host { display: inline-block; }` dans `button.css`.
- Le style guide recommande les bindings `host` dans le décorateur pour les attributs/classes de l'hôte :

```ts
@Component({
  selector: 'app-button',
  host: {
    '[attr.aria-busy]': 'loading()',
    '[class.is-loading]': 'loading()',
  },
  // …
})
export class Button { /* … */ }
```

- Angular utilise l'**encapsulation de styles** par défaut : les styles de `button.css` ne fuient pas dans les autres composants. Les classes **Tailwind globales** (`src/styles.css`) s'appliquent partout, y compris dans les composants.

---

## 9. Cycle de vie d'un composant

| Méthode / API | Quand | Usage typique |
| --- | --- | --- |
| `constructor()` | Création de l'instance | **Rien** (ou `inject()` dans les champs). Éviter la logique ici. |
| `ngOnInit()` | Après initialisation des inputs | Initialiser une logique (souvent remplacé par `computed`/`resource`). Implémenter `OnInit`. |
| `ngOnChanges()` | Inputs classiques modifiés | **Obsolète** avec les inputs par signal : utilisez `computed()` ou `effect()`. |
| `ngAfterViewInit()` | Vue et `viewChild` prêts | Rare (focus initial, mesure DOM). Préférer `afterNextRender`. |
| `afterNextRender()` / `afterEveryRender()` | Après un rendu (navigateur uniquement) | Accès DOM, librairies tierces, animations. **SSR-safe**. |
| `ngOnDestroy()` / `DestroyRef.onDestroy()` | Destruction | Nettoyage (annuler timers, abonnements manuels). `takeUntilDestroyed()` pour RxJS. |
| `viewChild()` / `contentChild()` | Queries par signal | Accéder à un enfant / contenu projeté. |

**Règle d'or** : la majorité des composants modernes n'ont **besoin d'aucun lifecycle hook**. L'état vient des signals et des inputs ; les effets de bord rares passent par `effect` ou `afterNextRender`.

```ts
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({ /* … */ })
export class Example {
  private readonly destroyRef = inject(DestroyRef);
  // …
}
```

---

## 10. Patterns de composition dans Atelier Angular

### 10.1 De la page au composant UI

```text
Login (page, injecte AuthService, Router)
├── AuthLayout (déjà parent via la route)
├── Card
│   ├── Alert (erreur de connexion)
│   ├── InputField (email)
│   ├── PasswordInput (mot de passe + bouton œil)
│   └── Button (submit, loading)
└── liens : mot de passe oublié, créer un compte, compte démo
```

- `Login` détient l'état du formulaire (Signal Forms), appelle `AuthService.login()`, gère la navigation.
- `InputField`, `PasswordInput`, `Button` ne savent pas ce qu'est l'authentification : ils affichent et émettent.

### 10.2 Les 3 façons de faire communiquer des composants

| Besoin | Mécanisme | Exemple |
| --- | --- | --- |
| Parent → enfant | `input()` | `Button` reçoit `loading` |
| Enfant → parent | `output()` / `model()` | `OtpInput` émet `completed` |
| Composants éloignés (même domaine) | Service partagé (signals) | `AuthService.currentUser()` lu par `DashboardLayout` et `Overview` |
| Pages ↔ URL | Router | `/dashboard/profile` |

### 10.3 Bons réflexes de conception d'un composant UI

Avant d'écrire une ligne, répondre sur papier :

1. **Quel est son rôle unique** en une phrase ?
2. **Quels inputs** (données) et **outputs** (événements) ? Noms, types, valeurs par défaut.
3. **Quels états visuels** : default, hover, focus, active, disabled, loading, error, empty ?
4. **Quel comportement responsive** (mobile → desktop) ?
5. **Quelles exigences d'accessibilité** (rôle, contraste, clavier, aria) ?
6. **Quels slots** (`<ng-content>`) pour la flexibilité ?
7. **Comment le tester** en 2 ou 3 assertions ?

---

## 11. Recettes pratiques

### 11.1 Créer une page (ex. `Login`)

```powershell
npx ng g component features/auth/login --skip-tests
# → features/auth/login/login.ts | .html | .css
```

1. **Route** : ajouter `{ path: 'login', title: '…', loadComponent: … }` dans `features/auth/auth.routes.ts`.
2. **Classe** : injecter les services nécessaires, définir l'état (signals, formulaire), les handlers (`submitLogin()`).
3. **Template** : structure sémantique (`<main>`, `<h1>`, `<form>`), composants UI, Tailwind.
4. **États** : chargement, erreur, succès, champs invalides.
5. **Accessibilité** : `<label for>`, `aria-invalid`, message d'erreur lié, focus visible.
6. **Test** : au minimum création + interaction clé ; `npm run build`.
7. **Journal** + commit (`feat(auth): add login page`).

### 11.2 Créer un composant UI (ex. `Badge`)

```powershell
npx ng g component shared/ui/badge --skip-tests
```

1. Définir l'API : `variant = input<'neutral' | 'success' | 'warning' | 'danger' | 'brand'>('neutral')`.
2. Écrire le template : `<span [class]="classes()"><ng-content /></span>`.
3. Calculer les classes dans un `computed()` avec des dictionnaires complets.
4. Ajouter un test simple (création + variante).
5. L'utiliser dans une page via `imports: [Badge]`.

### 11.3 Créer un layout (ex. `AuthLayout`)

```powershell
npx ng g component shared/layout/auth-layout --skip-tests
```

1. Template : grille responsive (`lg:grid-cols-2`) avec panneau de marque à gauche (caché ou condensé sur mobile) et `<router-outlet />` à droite.
2. Contenu de marque : logo texte, accroche, rappel des points clés, lien retour accueil.
3. Vérifier que le `<router-outlet />` est bien présent : sans lui, les pages enfants ne s'affichent pas.
4. Accessibilité : un seul `<h1>` par page (le titre de la page enfant, pas celui du layout), landmarks `<main>`.

### 11.4 Créer une directive (ex. futur `appAutofocus`)

```ts
import { Directive, ElementRef, afterNextRender, inject } from '@angular/core';

@Directive({ selector: '[appAutofocus]' })
export class Autofocus {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    afterNextRender(() => this.host.nativeElement.focus());
  }
}
```

Une directive n'a pas de template : elle modifie le comportement/le style d'un élément existant. Elle se déclare dans le `imports` du composant qui l'utilise.

---

## 12. Tester un composant avec Vitest

```ts
// src/app/shared/ui/button/button.spec.ts (cible)
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Button } from './button';

@Component({
  imports: [Button],
  template: `<app-button [loading]="true">Enregistrer</app-button>`,
})
class ButtonHost {}

describe('Button', () => {
  it('désactive le bouton pendant le chargement', async () => {
    const fixture = TestBed.createComponent(ButtonHost);
    await fixture.whenStable();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.textContent).toContain('Enregistrer');
  });
});
```

- `await fixture.whenStable()` attend la stabilisation (zoneless) — préférez-le à `fixture.detectChanges()`.
- `fixture.componentRef.setInput('variant', 'danger')` pour tester un input directement.
- Pour un composant projeté, créez un **composant hôte** de test comme ci-dessus.
- Les tests sont détaillés dans [14 — Conventions & tests](./14-conventions-qualite-accessibilite-tests.md).

---

## 13. Pièges classiques

| Piège | Explication | Correctif |
| --- | --- | --- |
| Oublier `imports: [X]` | Le template ne reconnaît pas `<app-x>` ou le pipe | Importer le composant/pipe/directive dans `imports` |
| Modifier une propriété simple après un `setTimeout` | En zoneless, pas de re-rendu | Utiliser un `signal` |
| `@for` sans `track` | Erreur de compilation | `track item.id` |
| Appeler une méthode dans le template | Recalcul à chaque cycle, difficile à tester | `computed()` |
| `styleUrl` + fichier CSS supprimé | Erreur de build | Retirer `styleUrl` si le CSS est supprimé |
| `styleUrls` (pluriel) | Ancienne syntaxe | `styleUrl` (singulier) |
| `standalone: true` explicite | Inutile depuis v19 (défaut) | Ne pas l'écrire |
| Logique métier dans un composant UI | Non réutilisable, difficile à tester | Remonter dans la page ou un service |
| Utiliser `document.querySelector` | Pas SSR-safe, fragile | `viewChild()` / `ElementRef` |
| Inputs trop nombreux / booléens en cascade | API illisible | Variantes typées, découpage |
| Styles CSS qui ne s'appliquent pas | Encapsulation ou spécificité | Vérifier DevTools, préférer Tailwind, `:host` |
| Modifier un input (`this.loading.set(...)`) | Les inputs sont en lecture seule | Émettre un `output()` au parent |

---

## 🧪 À faire (Phase 1 → 2)

1. Générez en `--dry-run` le composant `shared/ui/button` et observez les 4 fichiers.
2. Rédigez sur papier l'API du `Button` : inputs, types, variantes, tailles, états.
3. Rédigez l'API de `InputField` (label, type, placeholder, hint, error, autocomplete, required…) et de `Alert` (variant, role).
4. Écrivez un exemple de `@for` sur les modules avec `track module.id` et `@empty`.
5. Expliquez en 3 phrases pourquoi une méthode appelée dans le template est moins efficace qu'un `computed()`.

## 📚 Sources

- [angular.dev — Components](https://angular.dev/guide/components)
- [angular.dev — Accepting data with input properties](https://angular.dev/guide/components/inputs)
- [angular.dev — Custom events with outputs](https://angular.dev/guide/components/outputs)
- [angular.dev — Control flow](https://angular.dev/guide/templates/control-flow)
- [angular.dev — Signals](https://angular.dev/guide/signals)
- [angular.dev — Deferred loading](https://angular.dev/guide/templates/defer)
- [angular.dev — Component lifecycle](https://angular.dev/guide/components/lifecycle)
- [angular.dev — Pipes](https://angular.dev/guide/pipes)
- [angular.dev — Testing components](https://angular.dev/guide/testing/components-basics)
- [angular.dev — Style guide](https://angular.dev/style-guide)

➡️ Suivant : [06 — Tailwind, design system, UI/UX](./06-tailwind-design-system-ui-ux.md)
