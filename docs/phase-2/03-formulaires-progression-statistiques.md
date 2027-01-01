# Étape 3 — Formulaires, progression et statistiques

> **Objectif** — Construire un champ de formulaire accessible (`InputField`), un champ mot de passe avec bascule d'affichage (`PasswordInput`), une barre de progression bornée (`ProgressBar`) et une carte de statistique sémantique (`StatCard`).

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commits** : `b880ed8` — `feat(ui): add input field, password input and progress bar` · `f2e70b3` — `feat(ui): add stat card`
- **Prérequis** : [Étape 1 — Card, Alert, Badge](./01-composants-base.md), [05 — Composants & templates](../05-composants-pages-templates.md), [07 — Formulaires & auth](../07-formulaires-auth-mock.md) (pour la suite en Phase 3)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Ouvrez `http://localhost:4200/design-system` : les sections « Champs de formulaire » et « Statistiques et progression » montrent tous les états décrits ici, en clair et en sombre.

---

## 1. `InputField` — le champ de formulaire présentationnel

### 1.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`input-field.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/input-field/input-field.ts) | Composant `InputField`, signal modèle `value`, signaux calculés `describedBy` et `wrapperClasses`. |
| [`input-field.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/input-field/input-field.html) | Label, boîte stylée avec deux slots, input natif, aide et message d'erreur. |
| [`input-field.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/input-field/input-field.spec.ts) | 4 tests : label + attributs natifs, aide + erreur + `aria-invalid`, émission via `model`, absence d'attributs optionnels par défaut. |

### 1.2 API

| Entrée / sortie | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `value` | `model<string>` | `''` | Valeur saisie, liée dans les deux sens (`[(value)]="email"`). |
| `id` | `input.required<string>()` | — | `id` de l'input, cible du `<label for>` et préfixe des ids d'aide/erreur. |
| `label` | `input.required<string>()` | — | Libellé toujours visible. |
| `type` | `input<string>` | `'text'` | Type HTML natif (`text`, `email`, `password`…). |
| `placeholder` | `input<string>` | `''` | Texte indicatif (retiré du DOM s'il est vide). |
| `autocomplete` | `input<string>` | `''` | Indication d'autocomplétion (`email`, `name`, `current-password`…). |
| `hint` | `input<string>` | `''` | Texte d'aide sous le champ. |
| `error` | `input<string>` | `''` | Message d'erreur ; sa présence bascule le champ en état erreur. |
| `required` | `input<boolean>` | `false` | Attribut natif `required` + astérisque visuel décoratif. |
| `disabled` | `input<boolean>` | `false` | Désactive l'input (`disabled` natif) et applique le style désactivé. |
| `readOnly` | `input<boolean>` | `false` | Lecture seule (nommé `readOnly` pour éviter la confusion avec le mot-clé TypeScript). |
| Contenu | `[fieldPrefix]` | — | Icône ou préfixe projeté à gauche de l'input. |
| Contenu | `[fieldAction]` | — | Action projetée à droite (le bouton œil de `PasswordInput`, par exemple). |

> ⚠️ **D-017 — composant présentationnel pour l'instant** : `value` est un `model<string>()` simple. En Phase 3, `InputField` et `PasswordInput` seront adaptés à Signal Forms (`FormValueControl<string>` ou liaison `[formField]`) pour recevoir l'état `touched`/`invalid` du formulaire. En Phase 2, ce composant ne valide rien : il affiche ce que le parent lui transmet.

### 1.3 Comment il est construit

```ts
export class InputField {
  readonly value = model<string>('');
  readonly id = input.required<string>();
  readonly label = input.required<string>();
  readonly type = input('text');
  readonly placeholder = input('');
  readonly autocomplete = input('');
  readonly hint = input('');
  readonly error = input('');
  readonly required = input(false);
  readonly disabled = input(false);
  readonly readOnly = input(false);

  protected readonly hintId = computed(() => `${this.id()}-hint`);
  protected readonly errorId = computed(() => `${this.id()}-error`);

  protected readonly describedBy = computed(() => {
    const ids: string[] = [];
    if (this.hint()) ids.push(this.hintId());
    if (this.error()) ids.push(this.errorId());
    return ids.length > 0 ? ids.join(' ') : null;
  });

  protected onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value.set(target.value);
  }
}
```

```html
<!-- input-field.html — version simplifiée, commentaires retirés -->
<div>
  <label [for]="id()" class="mb-1.5 block text-sm font-medium text-text-strong">
    {{ label() }}@if (required()) {<span class="text-red-700 dark:text-red-300" aria-hidden="true"> *</span>}
  </label>
  <div [class]="wrapperClasses()">
    <ng-content select="[fieldPrefix]" />
    <input
      [id]="id()"
      [type]="type()"
      [value]="value()"
      [attr.aria-describedby]="describedBy()"
      [attr.aria-invalid]="error() ? 'true' : null"
      [required]="required()"
      [disabled]="disabled()"
      [readOnly]="readOnly()"
      (input)="onInput($event)"
    />
    <ng-content select="[fieldAction]" />
  </div>
  @if (hint()) {
    <p [id]="hintId()">{{ hint() }}</p>
  }
  @if (error()) {
    <p [id]="errorId()" role="alert">
      <svg aria-hidden="true">…</svg>
      <span>{{ error() }}</span>
    </p>
  }
</div>
```

Quatre idées à retenir :

1. **`model<string>()`** crée un signal d'entrée **et** une sortie `valueChange`. Le parent peut donc écrire `[(value)]="demoEmail"` ; l'enfant met à jour sa valeur dans `onInput`, et la nouvelle valeur remonte au parent.
2. **`describedBy` est un `computed`** : il ne liste que les ids des textes réellement affichés. Sans aide ni erreur, il retourne `null` et Angular retire complètement l'attribut `aria-describedby` au lieu d'écrire `aria-describedby=""`.
3. **`wrapperClasses` centralise les trois états visuels** : erreur (bordure et anneau rouges, prioritaires même si le champ est désactivé), désactivé (bordure discrète, fond atténué, opacité réduite) ou normal (bordure marquée, focus aux couleurs de la marque). L'anneau de focus est posé sur le **conteneur** (`focus-within:`) pour englober les slots et l'input.
4. **Le message d'erreur porte `role="alert"`** et une icône décorative : l'erreur est annoncée immédiatement par les lecteurs d'écran et ne repose jamais sur la couleur seule.

### 1.4 États et accessibilité

| État | Indice visuel | Attributs / comportement |
| --- | --- | --- |
| Normal | Bordure `border-border-strong` | `focus-within:ring-2` aux couleurs de la marque |
| Rempli | Valeur affichée dans l'input | `[(value)]` synchronisé avec le parent |
| Focus | Anneau autour de la boîte complète | `focus-within:border-primary focus-within:ring-brand-500` |
| Erreur | Bordure rouge + texte rouge + icône | `aria-invalid="true"`, `aria-describedby` contient l'id de l'erreur, message `role="alert"` |
| Désactivé | Fond `bg-surface-muted`, opacité 60 %, curseur interdit | `disabled` natif, `aria-describedby` conservé |
| Lecture seule | Même apparence que le champ normal | `readonly` natif, focus et copie possibles |
| Obligatoire | Astérisque décoratif | `required` natif ; l'astérisque est `aria-hidden="true"` (le natif suffit) |

Règles d'accessibilité :

- Le **label est toujours visible** et relié à l'input par `for`/`id` ; le placeholder ne remplace jamais le label.
- L'erreur et l'aide sont **reliées par `aria-describedby`** : un lecteur d'écran lit le libellé, le champ, puis l'aide et l'erreur.
- Le focus visible est conservé sur la boîte entière ; on ne supprime jamais l'anneau sans alternative.
- Choisir un `autocomplete` correct (`email`, `given-name`, `family-name`, `current-password`, `new-password`, `one-time-code`) aide les gestionnaires de mots de passe et les utilisateurs mobiles.

### 1.5 Tests (`input-field.spec.ts`)

- `should link the label to the input and expose native attributes` : `for`/`id`, type, placeholder, autocomplete, required.
- `should describe the field with hint and error and flag it invalid` : ids d'aide et d'erreur présents dans `aria-describedby`, `aria-invalid="true"`, message d'erreur en `role="alert"`.
- `should emit the typed value through its model` : simule une saisie et vérifie la valeur remontée via `(valueChange)`.
- `should omit error, hint and aria-invalid by default` : aucun attribut `aria-describedby`/`aria-invalid` ni message d'erreur quand rien n'est fourni.

---

## 2. `PasswordInput` — le champ mot de passe avec bouton œil

### 2.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`password-input.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/password-input/password-input.ts) | Composant `PasswordInput`, état interne `visible`, `inputType`, `toggleLabel`, `eyePath`. |
| [`password-input.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/password-input/password-input.html) | Enveloppe `<app-input-field>` et projette le bouton œil dans `[fieldAction]`. |
| [`password-input.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/password-input/password-input.spec.ts) | 3 tests : rendu initial + bouton accessible, bascule sans perte de focus, mise à jour du modèle et propagation de l'erreur. |

### 2.2 API

`PasswordInput` reprend presque toute l'API d'`InputField` (sans `type`, imposé par l'état de visibilité) et ajoute un comportement interne :

| Entrée / sortie | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `value` | `model<string>` | `''` | Valeur saisie, liée dans les deux sens. |
| `id` | `input.required<string>()` | — | `id` de l'input. |
| `label` | `input.required<string>()` | — | Libellé visible. |
| `placeholder` | `input<string>` | `''` | Texte indicatif. |
| `autocomplete` | `input<string>` | `'current-password'` | `'current-password'` par défaut ; passer `'new-password'` pour inscription et réinitialisation. |
| `hint`, `error` | `input<string>` | `''` | Aide et message d'erreur, transmis tels quels à `InputField`. |
| `required`, `disabled`, `readOnly` | `input<boolean>` | `false` | Transmis à `InputField` ; `disabled` désactive aussi le bouton œil. |

### 2.3 Comment il est construit

```ts
const EYE_PATHS = {
  shown: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  hidden: 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10 10 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.2 4.4M6.6 6.6A17 17 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.4-1.6',
} as const;

export class PasswordInput {
  readonly value = model<string>('');
  // … mêmes entrées que InputField, sans type
  protected readonly visible = signal(false);
  protected readonly inputType = computed(() => (this.visible() ? 'text' : 'password'));
  protected readonly toggleLabel = computed(() =>
    this.visible() ? 'Masquer le mot de passe' : 'Afficher le mot de passe',
  );
  protected readonly eyePath = computed(() => (this.visible() ? EYE_PATHS.shown : EYE_PATHS.hidden));

  protected toggleVisibility(): void {
    this.visible.update((visible) => !visible);
  }
}
```

```html
<!-- password-input.html — version simplifiée -->
<app-input-field
  [id]="id()"
  [label]="label()"
  [type]="inputType()"
  [autocomplete]="autocomplete()"
  [hint]="hint()"
  [error]="error()"
  [required]="required()"
  [disabled]="disabled()"
  [readOnly]="readOnly()"
  [value]="value()"
  (valueChange)="value.set($event)"
>
  <button
    fieldAction
    type="button"
    [disabled]="disabled()"
    [attr.aria-label]="toggleLabel()"
    [attr.aria-pressed]="visible() ? 'true' : 'false'"
    (click)="toggleVisibility()"
  >
    <svg aria-hidden="true"><path [attr.d]="eyePath()" /></svg>
  </button>
</app-input-field>
```

Points clés :

1. **Composition, pas duplication** : `PasswordInput` ne réimplémente ni le label, ni l'aide, ni l'erreur, ni les styles. Il enveloppe `InputField` et lui passe ses entrées ; la liaison `[value]` / `(valueChange)="value.set($event)"` propage la saisie dans les deux sens.
2. **Le bouton est un vrai `<button type="button">`** : il est focalisable, activable avec Entrée/Espace, ne soumet pas le formulaire parent, et reste à sa place quand on clique (le focus ne part pas dans l'input).
3. **`aria-label` décrit l'action à venir** (« Afficher… » quand le mot de passe est masqué, « Masquer… » quand il est visible) ; **`aria-pressed`** expose l'état courant. Le lecteur d'écran annonce donc un bouton bascule compréhensible.
4. **L'icône change avec l'état** : œil barré quand le mot de passe est masqué, œil ouvert quand il est visible. L'icône est `aria-hidden="true"` car le libellé porte déjà l'information.
5. **`autocomplete` par défaut à `current-password`** : adapté à la connexion ; les écrans d'inscription et de réinitialisation passeront explicitement `new-password` en Phase 3.

### 2.4 États et accessibilité

| État | Comportement |
| --- | --- |
| Masqué (défaut) | `type="password"`, œil barré, `aria-label="Afficher le mot de passe"`, `aria-pressed="false"` |
| Visible | `type="text"`, œil ouvert, `aria-label="Masquer le mot de passe"`, `aria-pressed="true"` |
| Focus clavier | Anneau `focus-visible` sur le bouton (`ring-2 ring-brand-500`), focus conservé après clic ou clavier |
| Désactivé | Input et bouton désactivés, curseur interdit et opacité réduite |
| Erreur | Message rouge + `role="alert"` + `aria-invalid` hérités d'`InputField` |

### 2.5 Tests (`password-input.spec.ts`)

- `should render a password input with an accessible toggle button` : `type="password"` par défaut, bouton `type="button"` avec `aria-label="Afficher le mot de passe"` et `aria-pressed="false"`.
- `should toggle visibility and keep focus on the button` : après clic, l'input passe en `type="text"`, le libellé devient « Masquer le mot de passe », `aria-pressed="true"`, et le focus reste sur le bouton.
- `should update its model and forward the error state` : saisie remontée via le modèle, erreur affichée avec `aria-invalid` et `role="alert"`.

---

## 3. `ProgressBar` — la barre de progression bornée

### 3.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`progress-bar.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/progress-bar/progress-bar.ts) | Composant `ProgressBar` et signaux calculés `clampedValue`, `percent`, `roundedPercent`, `valueText`. |
| [`progress-bar.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/progress-bar/progress-bar.html) | Libellé, pourcentage optionnel, piste ARIA et barre interne dont la largeur suit `percent()`. |
| [`progress-bar.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/progress-bar/progress-bar.spec.ts) | 3 tests : attributs ARIA + largeur, bornage des valeurs, maximum personnalisé + masquage du pourcentage. |

### 3.2 API

| Entrée | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `value` | `input.required<number>()` | — | Valeur courante de progression. |
| `max` | `input<number>` | `100` | Valeur maximale ; un `max` ≤ 0 neutralise la barre (0 %). |
| `label` | `input.required<string>()` | — | Libellé décrivant l'objectif, obligatoire pour l'accessibilité. |
| `showValue` | `input<boolean>` | `true` | Affiche le pourcentage arrondi à droite du libellé. |

### 3.3 Comment il est construit

```ts
export class ProgressBar {
  readonly value = input.required<number>();
  readonly max = input(100);
  readonly label = input.required<string>();
  readonly showValue = input(true);

  protected readonly clampedValue = computed(() => {
    const max = this.max();
    if (max <= 0) return 0;
    return Math.min(max, Math.max(0, this.value()));
  });

  protected readonly percent = computed(() => {
    const max = this.max();
    if (max <= 0) return 0;
    return (this.clampedValue() / max) * 100;
  });

  protected readonly roundedPercent = computed(() => Math.round(this.percent()));
  protected readonly valueText = computed(() => `${this.roundedPercent()} %`);
}
```

```html
<!-- progress-bar.html — version simplifiée -->
<div>
  <div class="mb-1.5 flex items-baseline justify-between gap-2">
    <span>{{ label() }}</span>
    @if (showValue()) {
      <span aria-hidden="true">{{ roundedPercent() }} %</span>
    }
  </div>
  <div
    class="h-2 w-full overflow-hidden rounded-full bg-surface-muted"
    role="progressbar"
    [attr.aria-label]="label()"
    aria-valuemin="0"
    [attr.aria-valuemax]="max()"
    [attr.aria-valuenow]="clampedValue()"
    [attr.aria-valuetext]="valueText()"
  >
    <div class="h-full rounded-full bg-linear-to-r from-brand-500 to-brand-400" [style.width.%]="percent()"></div>
  </div>
</div>
```

Pourquoi quatre signaux calculés ?

- **`clampedValue`** borne la valeur entre `0` et `max` : `value="150"` sur `max="100"` devient `100`, `value="-20"` devient `0`. `aria-valuenow` reste ainsi toujours cohérent avec `aria-valuemin`/`aria-valuemax`.
- **`percent`** convertit la valeur bornée en pourcentage de remplissage ; c'est lui qui pilote la largeur de la barre interne (`[style.width.%]`).
- **`roundedPercent`** arrondit pour l'affichage texte (`65 %`, `38 %` pour 3/8).
- **`valueText`** fournit un texte vocal explicite (`aria-valuetext="65 %"`) : les lecteurs d'écran annoncent une progression compréhensible même avec un maximum personnalisé.
- Le pourcentage visible est `aria-hidden="true"` pour éviter une double annonce (le texte et `aria-valuetext`).

### 3.4 Accessibilité et états

| Élément | Règle |
| --- | --- |
| Rôle | `role="progressbar"` sur la piste |
| Nom | `aria-label` obligatoire via l'entrée `label` |
| Valeurs | `aria-valuemin="0"`, `aria-valuemax` = `max`, `aria-valuenow` = valeur bornée, `aria-valuetext` = « n % » |
| Animation | `transition-[width] duration-300` + `motion-reduce:transition-none` |
| Cas limites | `max <= 0` → 0 % ; valeur négative → 0 % ; valeur > max → 100 % |
| Masquage | `[showValue]="false"` masque le texte à droite mais conserve toutes les valeurs ARIA |

### 3.5 Tests (`progress-bar.spec.ts`)

- `should expose accessible progress attributes and a matching width` : `role="progressbar"`, `aria-valuemin/max/now/text`, largeur interne à 65 %.
- `should clamp values above the maximum and below zero` : 150 sur 100 → 100 ; -10 → 0.
- `should support a custom max and hide the value when requested` : `max=8`, `value=3` → 38 % ; `showValue=false` retire le pourcentage visible.

---

## 4. `StatCard` — la carte de statistique

### 4.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`stat-card.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/stat-card/stat-card.ts) | Composant `StatCard` (hôte `block`). |
| [`stat-card.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/stat-card/stat-card.html) | Carte pleine hauteur : liste de description `<dl>`, icône optionnelle, détail optionnel. |
| [`stat-card.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/stat-card/stat-card.spec.ts) | 3 tests : label/valeur/détail, icône décorative, omission des options. |

### 4.2 API

| Entrée | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `label` | `input.required<string>()` | — | Ce que mesure la statistique (« Modules terminés »). |
| `value` | `input.required<string \| number>()` | — | Valeur principale (« 3 / 8 », `24`, « 5 jours »). |
| `detail` | `input<string>` | `''` | Précision optionnelle (« +4 cette semaine », « 7 derniers jours »). |
| `iconPath` | `input<string>` | `''` | Tracé SVG décoratif optionnel (`viewBox 24 × 24`). |

### 4.3 Comment il est construit

```html
<!-- stat-card.html — version simplifiée -->
<div class="h-full rounded-card border border-border-subtle bg-surface-raised p-5 shadow-card">
  <div class="flex items-start justify-between gap-4">
    <dl class="min-w-0">
      <dt class="text-sm font-medium text-text-muted">{{ label() }}</dt>
      <dd class="mt-1 text-2xl font-bold tracking-tight text-text-strong">{{ value() }}</dd>
    </dl>
    @if (iconPath()) {
      <span class="flex size-10 shrink-0 items-center justify-center rounded-control bg-brand-50 text-brand-700 dark:bg-brand-950 dark:text-brand-200" aria-hidden="true">
        <svg aria-hidden="true"><path [attr.d]="iconPath()" /></svg>
      </span>
    }
  </div>
  @if (detail()) {
    <p class="mt-3 text-xs text-text-muted">{{ detail() }}</p>
  }
</div>
```

- **`<dl>` / `<dt>` / `<dd>`** : le couple « intitulé → valeur » est un couple terme/définition sémantique, pas deux `<p>` décoratifs. Les lecteurs d'écran annoncent le lien entre le libellé et la valeur.
- **`h-full`** : dans une grille (`grid gap-4 sm:grid-cols-2 xl:grid-cols-4`), toutes les cartes ont la même hauteur même si le détail est absent.
- **Icône décorative** : la pastille et le SVG sont `aria-hidden="true"` ; le sens est porté par `label`, `value` et `detail`.
- **Détail optionnel** : `@if (detail())` n'affiche le paragraphe que s'il est fourni ; de même pour l'icône.

### 4.4 Tests (`stat-card.spec.ts`)

- `should render label and value in a description list with the detail` : présence de `<dl>`, `<dt>`, `<dd>` et du détail.
- `should render a decorative icon hidden from assistive technologies` : icône rendue avec `aria-hidden="true"`.
- `should omit the icon and detail when they are not provided` : aucun SVG décoratif ni paragraphe de détail sans entrée correspondante.

---

## 5. Vérifier et s'entraîner

```bash
# Tous les tests du projet
npm test -- --watch=false

# Build de production
npm run build
```

Dans le navigateur (`npm start`) :

- `/design-system` → « Statistiques et progression » : 4 `StatCard`, 4 `ProgressBar` (65/100, 3/8, 5/5, 40 sans pourcentage).
- `/design-system` → « Champs de formulaire » : champ e-mail interactif, champ en erreur, champ désactivé, champ obligatoire, deux champs mot de passe.
- Cliquez sur le bouton œil : le type de l'input bascule, le focus reste sur le bouton et `aria-label`/`aria-pressed` changent.
- Testez au clavier (`Tab`, `Entrée`/`Espace`) et basculez le thème sombre pour vérifier les contrastes.

### Exercices

1. Expliquer pourquoi `describedBy` retourne `null` plutôt qu'une chaîne vide. Que se passerait-il dans le DOM avec `""` ?
2. Ajouter à `InputField` un slot `[fieldPrefix]` utilisé dans la galerie (icône décorative) et vérifier que l'anneau de focus englobe toujours l'icône.
3. Écrire un test `PasswordInput` qui vérifie que le bouton œil est désactivé quand `disabled` est vrai.
4. Ajouter à `ProgressBar` un état « indéterminé » (sans `aria-valuenow`) et expliquer la règle ARIA correspondante.
5. Modifier `StatCard` pour afficher une variation colorée (badge) tout en gardant `aria-hidden` sur l'icône ; expliquer pourquoi la couleur seule ne suffit pas.

---

## 📚 Sources

- [angular.dev — Inputs & `model()`](https://angular.dev/guide/components/inputs)
- [angular.dev — `computed`](https://angular.dev/api/core/computed)
- [angular.dev — Attribute directives & host bindings](https://angular.dev/guide/directives/attribute-directives)
- [WAI-ARIA 1.2 — `progressbar` role](https://www.w3.org/TR/wai-aria-1.2/#progressbar)
- [MDN — ARIA `progressbar`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/progressbar_role)
- [MDN — `aria-describedby`](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Attributes/aria-describedby)
- [MDN — `<dl>`](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/dl)
- Code source : [`input-field`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/input-field) · [`password-input`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/password-input) · [`progress-bar`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/progress-bar) · [`stat-card`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/stat-card)

⬅️ Précédent : [Étape 2 — Identité et états](./02-identite-et-etats.md) · ➡️ Suivant : [Étape 4 — AuthLayout](./04-auth-layout.md)
