# Étape 2 — Identité et états : InitialsPipe, Avatar, Skeleton, EmptyState

> **Objectif** — Savoir créer un pipe pur, l'utiliser dans un composant d'avatar accessible, afficher un squelette de chargement décoratif et un état vide explicatif avec action projetée.

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commit** : `50a9c97` — `feat(ui): add avatar, skeleton and empty state`
- **Prérequis** : [Étape 1 — Card, Alert, Badge](./01-composants-base.md), [05 — Composants & templates](../05-composants-pages-templates.md)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Rendez-vous sur `http://localhost:4200/design-system` (sections « Badges et avatars » et « Chargement et états vides »).

---

## 1. `InitialsPipe` — « Camille Martin » → « CM »

### 1.1 Fichier et déclaration

Fichier : [`src/app/shared/pipes/initials-pipe.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/pipes/initials-pipe.ts) · Tests : [`initials-pipe.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/pipes/initials-pipe.spec.ts).

```ts
@Pipe({
  // FR : Nom du pipe utilisé dans les templates Angular. | EN: Pipe name used inside Angular templates.
  name: 'initials',
})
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

### 1.2 Comportement (règles à retenir)

| Entrée | Sortie | Pourquoi |
| --- | --- | --- |
| `'Camille Martin'` | `'CM'` | Deux premiers mots, première lettre en majuscule. |
| `'Yanis'` | `'Y'` | Un seul mot → une seule initiale. |
| `'  jean   luc  picard '` | `'JL'` | Espaces multiples et superflus gérés, limité aux deux premiers mots. |
| `''`, `'   '`, `null`, `undefined` | `'?'` | Repli lisible pour un avatar sans nom exploitable. |

- **Pipe pur** : `pure: true` est la valeur par défaut. Angular ne recalcule la transformation que lorsque l'entrée change (chaîne immuable), ce qui est parfait ici.
- **Nom court** : `name: 'initials'` → usage `{{ name() | initials }}`.
- **Standalone** : un pipe déclaré avec `@Pipe` est standalone par défaut en Angular 22 ; il s'importe directement dans `imports: [InitialsPipe]` du composant consommateur (`Avatar`).

### 1.3 Tests (4)

- deux initiales pour un nom complet ;
- une initiale pour un prénom seul ;
- deux premiers mots seulement + suppression des espaces ;
- `'?'` pour une valeur vide ou absente.

---

## 2. `Avatar` — initiales ou image, avec libellé accessible

### 2.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`avatar.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/avatar/avatar.ts) | Type `AvatarSize`, dictionnaire `SIZE_CLASSES`, composant `Avatar` (hôte `inline-flex`). |
| [`avatar.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/avatar/avatar.html) | Conteneur avec rôle `img` (ou masqué si décoratif), image **ou** initiales. |
| [`avatar.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/avatar/avatar.spec.ts) | 3 tests : rôle `img` + initiales, avatar décoratif masqué, image à la taille demandée. |

### 2.2 API

| Entrée | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `name` | `input.required<string>()` | — | Nom complet : sert au calcul des initiales et au libellé accessible. |
| `imageSrc` | `input<string \| undefined>(undefined)` | `undefined` | URL d'une image ; si absente, les initiales sont affichées. |
| `size` | `input<AvatarSize>` (`'sm' \| 'md' \| 'lg'`) | `'md'` | `sm` 32 px (`size-8`), `md` 40 px (`size-10`), `lg` 48 px (`size-12`). |
| `decorative` | `input<boolean>` | `false` | Masque l'avatar aux technologies d'assistance quand le nom est déjà écrit à côté. |

### 2.3 Comment il est construit

```html
<span
  [class]="classes()"
  [attr.role]="decorative() ? null : 'img'"
  [attr.aria-label]="decorative() ? null : name()"
  [attr.aria-hidden]="decorative() ? 'true' : null"
>
  @if (imageSrc()) {
    <img [src]="imageSrc()" alt="" class="size-full object-cover" />
  } @else {
    <span aria-hidden="true">{{ name() | initials }}</span>
  }
</span>
```

Points clés :

1. **Le conteneur porte le sens.** Non décoratif, il reçoit `role="img"` et `aria-label="Camille Martin"`. L'image interne a donc `alt=""` et les initiales sont `aria-hidden="true"` : le nom n'est annoncé **qu'une fois**, pas « C M » puis « Camille Martin ».
2. **Décoratif = silencieux.** Dans `DashboardLayout`, l'avatar est posé juste à côté du nom écrit : `[decorative]="true"` ajoute `aria-hidden="true"` et retire `role`/`aria-label`. C'est le cas typique où dupliquer l'information ferait du bruit pour un lecteur d'écran.
3. **Classes par taille** : `size-8 text-xs` / `size-10 text-sm` / `size-12 text-base`, plus le socle `rounded-full bg-brand-100 text-brand-800 dark:bg-brand-950 dark:text-brand-200`.
4. **Surcharge de classes** : l'hôte est `inline-flex` et le composant accepte des classes supplémentaires posées par l'appelant si besoin (l'hôte reste stylé par `classes()` sur l'élément interne).

### 2.4 Usages

```html
<!-- Avatar informatif : annoncé comme une image nommée -->
<app-avatar name="Camille Martin" size="lg" />

<!-- Avatar décoratif : le nom est déjà à côté -->
<app-avatar name="Camille Martin" size="sm" [decorative]="true" />

<!-- Avec image -->
<app-avatar name="Camille Martin" imageSrc="/photos/camille.jpg" size="md" />
```

### 2.5 Tests (3)

- initiales + rôle `img` + `aria-label` ;
- avatar décoratif sans `role` ni `aria-label`, avec `aria-hidden="true"` ;
- image rendue (`<img>`) avec `alt=""` et la taille demandée.

---

## 3. `Skeleton` — le bloc de chargement décoratif

### 3.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`skeleton.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/skeleton/skeleton.ts) | Composant sans entrée : toute l'apparence est portée par l'hôte. |
| [`skeleton.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/skeleton/skeleton.html) | Vide (un simple commentaire) : l'hôte suffit. |
| [`skeleton.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/skeleton/skeleton.spec.ts) | 2 tests : bloc animé masqué aux lecteurs d'écran, aucun contenu textuel. |

### 3.2 Le composant

```ts
@Component({
  selector: 'app-skeleton',
  templateUrl: './skeleton.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block animate-pulse rounded-control bg-surface-muted motion-reduce:animate-none',
    '[attr.aria-hidden]': "'true'",
  },
})
export class Skeleton {}
```

### 3.3 Pourquoi cette conception ?

- **Aucune entrée** : l'appelant choisit les dimensions et la forme via des classes sur l'élément hôte :
  ```html
  <app-skeleton class="h-4 w-1/2" />
  <app-skeleton class="size-12 rounded-full" />
  ```
  Comme l'hôte porte `block`, les classes de largeur/hauteur de l'appelant s'appliquent directement. `rounded-full` posée par l'appelant écrase `rounded-control` (même spécificité, ordre des feuilles Tailwind).
- **`animate-pulse` + `motion-reduce:animate-none`** : l'animation est désactivée si l'utilisateur a demandé de réduire les mouvements (`prefers-reduced-motion`).
- **`aria-hidden="true"`** : le squelette est décoratif. L'annonce de chargement doit être portée par un autre élément accessible (par exemple un `Spinner` avec `role="status"` ou un texte `sr-only` « Chargement… »), pas par une collection de blocs muets.
- **Sans contenu** : un squelette ne doit jamais contenir de texte, sinon les lecteurs d'écran ou le copier-coller récupéreraient du faux contenu.

### 3.4 Tests (2)

- le bloc porte la classe `animate-pulse` (et l'attribut `aria-hidden="true"`) ;
- le composant n'expose aucun texte.

---

## 4. `EmptyState` — l'état vide qui explique et propose

### 4.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`empty-state.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/empty-state/empty-state.ts) | Composant `EmptyState` (hôte `block`). |
| [`empty-state.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/empty-state/empty-state.html) | Conteneur centré en pointillés : icône optionnelle, titre, description, zone d'action projetée. |
| [`empty-state.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/empty-state/empty-state.spec.ts) | 3 tests : titre + description + icône, action projetée, icône omise sans tracé. |

### 4.2 API

| Entrée | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `title` | `input.required<string>()` | — | Titre principal de l'état vide. |
| `description` | `input<string>` | `''` | Phrase d'explication sous le titre. |
| `iconPath` | `input<string>` | `''` | Tracé SVG (`viewBox 24 × 24`) d'une icône décorative, affichée seulement si fournie. |
| Contenu | `<ng-content />` | — | Action optionnelle (bouton ou lien), placée dans une zone qui se masque si vide (`empty:hidden`). |

### 4.3 Comment il est construit

```html
<div class="flex flex-col items-center justify-center rounded-card border border-dashed border-border-strong bg-surface-raised px-6 py-10 text-center">
  @if (iconPath()) {
    <span class="flex size-12 items-center justify-center rounded-full bg-surface-muted text-text-muted" aria-hidden="true">
      <svg class="size-6" ... aria-hidden="true"><path [attr.d]="iconPath()" /></svg>
    </span>
  }
  <p class="text-base font-semibold text-text-strong" [class.mt-4]="iconPath()">{{ title() }}</p>
  @if (description()) {
    <p class="mt-1 max-w-sm text-sm text-text-body">{{ description() }}</p>
  }
  <div class="mt-5 empty:hidden">
    <ng-content />
  </div>
</div>
```

- Le titre est un `<p>` et non un heading : un état vide vit à l'intérieur d'une page qui possède déjà son `h1`/`h2`. C'est à l'appelant de fournir un titre de section au-dessus si nécessaire.
- La bordure **en pointillés** (`border-dashed`) signale visuellement un conteneur sans contenu.
- La marge haute du titre n'est ajoutée que si l'icône est présente (`[class.mt-4]="iconPath()"`), et la zone d'action disparaît si rien n'est projeté (`empty:hidden`).
- L'icône et sa pastille sont `aria-hidden="true"` : le texte porte le message.

### 4.4 Usages

```html
<app-empty-state
  title="Aucune activité pour le moment"
  description="Vos prochaines leçons et vos progrès apparaîtront ici dès que vous aurez commencé un module."
  [iconPath]="emptyStateIconPath"
>
  <a routerLink="/" fragment="parcours" class="...">Découvrir le parcours</a>
</app-empty-state>
```

Sans action :

```html
<app-empty-state title="Aucun résultat" description="Modifiez vos filtres pour élargir la recherche." />
```

### 4.5 Tests (3)

- titre, description et icône décorative rendus ;
- action projetée présente ;
- icône absente quand `iconPath` n'est pas fourni.

---

## 5. Vérifier et s'entraîner

```bash
# Tests de l'étape
npm test -- --watch=false

# Build
npm run build
```

Dans le navigateur : `/design-system` → « Badges et avatars » (avatars `sm`/`md`/`lg`, prénom seul, repli décoratif) et « Chargement et états vides » (compositions de squelettes + état vide avec lien d'action).

### Exercices

1. Ajouter un cas de test à `InitialsPipe` pour `'  jean   luc  picard '` et vérifier qu'il retourne `'JL'`.
2. Pourquoi `Avatar` met-il `aria-hidden="true"` sur les initiales internes ? Que se passerait-il sans cela ?
3. Créer une variante « compacte » d'`EmptyState` (padding réduit) sans casser l'API existante. Comment procéder avec Tailwind et les classes de l'hôte ?
4. Expliquer pourquoi `Skeleton` n'a pas d'entrée `width`/`height`.

---

## 📚 Sources

- [angular.dev — Pipes](https://angular.dev/guide/templates/pipes)
- [angular.dev — `@Pipe` / `PipeTransform`](https://angular.dev/api/core/Pipe)
- [angular.dev — `input.required`](https://angular.dev/api/core/input)
- [angular.dev — `host` metadata](https://angular.dev/guide/components/host-elements)
- [MDN — `role="img"`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/img_role)
- [MDN — `prefers-reduced-motion`](https://developer.mozilla.org/en-US/docs/Web/CSS/@media/prefers-reduced-motion)
- Code source : [`initials-pipe.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/pipes/initials-pipe.ts) · [`avatar`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/avatar) · [`skeleton`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/skeleton) · [`empty-state`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/empty-state)

⬅️ Précédent : [Étape 1 — Card, Alert, Badge](./01-composants-base.md) · ➡️ Suivant : [Étape 3 — Formulaires, progression et statistiques](./03-formulaires-progression-statistiques.md)
