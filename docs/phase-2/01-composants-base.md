# Étape 1 — Composants de base : Card, Alert, Badge

> **Objectif** — Comprendre et savoir recréer trois briques d'affichage du kit UI : un conteneur avec projection de contenu (`Card`), un message contextuel à variantes (`Alert`) et une étiquette d'état (`Badge`).

- **Phase** : 2 — Routing avancé, layouts & UI kit
- **Commit** : `720a893` — `feat(ui): add card, alert and badge`
- **Prérequis** : [05 — Composants, pages, templates](../05-composants-pages-templates.md), [06 — Tailwind & design system](../06-tailwind-design-system-ui-ux.md)
- **Retour** : [Sommaire de la Phase 2](./README.md)

---

## 0. Cloner et lancer pour suivre le guide

```bash
git clone https://github.com/patrick26-Developer/learn-angular.git
cd learn-angular
npm install
npm start
```

Ouvrez ensuite `http://localhost:4200/design-system` : vous verrez les trois composants en vrai, en thème clair et sombre.

---

## 1. Les règles communes à tous les composants du kit

Avant de lire le code, retenez ces cinq conventions appliquées à chaque composant de `shared/ui/` :

| Règle | Application concrète |
| --- | --- |
| **Standalone + `OnPush`** | Chaque composant est autonome et déclare explicitement `changeDetection: ChangeDetectionStrategy.OnPush`. |
| **Sans suffixe** | La classe s'appelle `Card` (pas `CardComponent`), le fichier `card.ts` (décision D-006). |
| **Un dossier par composant** | `shared/ui/card/card.ts`, `card.html`, `card.spec.ts`. **Pas de fichier CSS** : tout le style vient des classes Tailwind. |
| **Classes Tailwind littérales** | Les variantes vivent dans des dictionnaires TypeScript (`Record<Variant, string>`) avec des chaînes **complètes**, pour que le scanner Tailwind les détecte au build. Jamais de classe construite dynamiquement (`bg-${color}-500`). |
| **Commentaires bilingues FR/EN** | Chaque ligne de code porte un commentaire `// FR: … \| EN: …` (ou `<!-- FR: … \| EN: … -->` en HTML), décision D-012. |
| **Tokens sémantiques** | On utilise les tokens de `src/styles.css` : `bg-surface`, `bg-surface-raised`, `text-text-strong`, `border-border-subtle`, `rounded-card`, `shadow-card`… et toujours leur pendant `dark:`. |

Fichier de référence : [`src/app/shared/ui/card/card.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/card/card.ts).

---

## 2. `Card` — le conteneur avec projection

### 2.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`card.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/card/card.ts) | Déclare `Card` (`selector: 'app-card'`, hôte `block`). Aucun état, aucune entrée. |
| [`card.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/card/card.html) | Trois zones de projection : titre, actions, corps. |
| [`card.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/card/card.spec.ts) | 2 tests : titre projeté comme vrai heading, actions + contenu libre. |

### 2.2 Comment il est construit

```html
<!-- card.html — version simplifiée, commentaires retirés -->
<div class="rounded-card border border-border-subtle bg-surface-raised shadow-card">
  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle px-5 py-4 empty:hidden">
    <ng-content select="[cardTitle]" />
    <ng-content select="[cardActions]" />
  </div>
  <div class="px-5 py-5 empty:hidden">
    <ng-content />
  </div>
</div>
```

Trois idées à comprendre :

1. **`<ng-content select="[cardTitle]" />`** : tout élément marqué de l'attribut `cardTitle` est projeté dans l'en-tête. L'appelant projette un **vrai titre HTML** (`h2`, `h3`…) pour la sémantique et le référencement — la carte n'impose pas la balise.
2. **`empty:hidden`** : si aucun titre ni aucune action n'est projeté, l'en-tête est masqué (et sa bordure avec lui). Même astuce pour le corps s'il est vide. C'est une variante Tailwind v4 qui cible `:empty`, donc **sans une ligne de logique TypeScript**.
3. **Aucune entrée** : la carte est un pur conteneur de mise en page. La variante `Card {}` minimale est volontaire.

### 2.3 Utilisation

```html
<app-card>
  <h2 cardTitle id="ds-boutons" class="text-base font-semibold text-text-strong">Boutons et chargement</h2>
  <app-button variant="secondary" cardActions>Réinitialiser</app-button>
  <p class="text-sm text-text-body">Contenu libre de la carte.</p>
</app-card>
```

Extrait réel de [`design-system.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.html).

### 2.4 Accessibilité

- Ne pas mettre de `<section>` sans titre : chaque `<section aria-labelledby="ds-boutons">` de la galerie pointe vers l'`id` d'un `h2` projeté dans `cardTitle`.
- Ne jamais utiliser `cardTitle` pour un simple texte stylé : un titre doit être un heading réel.
- Les actions projetées doivent être des éléments interactifs natifs (`<button>`, `<a>`), focus visibles inclus.

### 2.5 Tests (`card.spec.ts`)

- `should project a title as a real heading` : vérifie qu'un `<h2>` projeté dans `[cardTitle]` est bien rendu dans l'en-tête.
- `should project actions and free content` : vérifie que les actions et le corps libre sont rendus.

---

## 3. `Alert` — le message contextuel

### 3.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`alert.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/alert/alert.ts) | Types `AlertVariant`, dictionnaires `VARIANT_CLASSES` et `ICON_PATHS`, composant `Alert`. |
| [`alert.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/alert/alert.html) | Conteneur coloré, icône décorative, titre optionnel, contenu projeté, bouton de fermeture optionnel. |
| [`alert.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/alert/alert.spec.ts) | 4 tests : rôle `alert` pour `error`, titre + contenu, émission `dismissed`, rôle `status` + classes pour les autres variantes. |

### 3.2 API

| Entrée / sortie | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `variant` | `input<AlertVariant>` (`'info' \| 'success' \| 'warning' \| 'error'`) | `'info'` | Choix des couleurs, de l'icône et du rôle ARIA. |
| `title` | `input<string>` | `''` | Titre en gras au-dessus du message (optionnel). |
| `dismissible` | `input<boolean>` | `false` | Affiche le bouton de fermeture (croix). |
| `dismissed` | `output<void>` | — | Émis au clic sur la croix. L'alerte **ne se masque pas elle-même**. |
| Contenu | `<ng-content />` | — | Le message, libre (texte, lien, liste…). |

### 3.3 Comment il est construit

```ts
export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

const VARIANT_CLASSES: Record<AlertVariant, string> = {
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100',
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100',
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100',
  error: 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100',
};
```

Dans la classe :

- `role = computed(() => this.variant() === 'error' ? 'alert' : 'status')` : une **erreur** est urgente et doit être annoncée immédiatement (`role="alert"`), les autres messages sont informatifs (`role="status"`, annonce polie).
- `classes = computed(...)` : concatène un socle commun (`flex items-start gap-3 rounded-card border p-4 text-sm`) et la variante.
- `iconPath = computed(...)` : associe un tracé SVG décoratif à chaque variante, rendu avec `aria-hidden="true"`.
- Le bouton de fermeture est un `<button type="button">` avec `aria-label="Fermer l'alerte"`, une cible de 32 px (`size-8`) et un anneau de focus visible.

```html
<app-alert variant="error" title="Erreur">Adresse e-mail ou mot de passe incorrect.</app-alert>
<app-alert variant="success" title="Succès">Votre progression a bien été enregistrée.</app-alert>
```

### 3.4 L'alerte fermable : un état piloté par le parent

`Alert` est un composant **présentationnel** : il signale l'intention de fermer, mais c'est le parent qui décide de retirer l'alerte du DOM. C'est ce que fait la galerie avec un signal :

```ts
protected readonly alertVisible = signal(true);

protected hideAlert(): void {
  this.alertVisible.set(false);
}

protected showAlert(): void {
  this.alertVisible.set(true);
}
```

```html
@if (alertVisible()) {
  <app-alert variant="info" title="Alerte fermable" [dismissible]="true" (dismissed)="hideAlert()">
    Cliquez sur la croix pour fermer cette alerte de démonstration.
  </app-alert>
} @else {
  <app-button variant="secondary" size="sm" (click)="showAlert()">Réafficher l'alerte fermable</app-button>
}
```

Extrait réel de [`design-system.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.ts) et [`design-system.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/features/design-system/design-system.html).

> 💡 **Pourquoi ne pas masquer l'alerte à l'intérieur du composant ?** Le parent garde la main sur le cycle de vie (par exemple réafficher l'alerte après une nouvelle erreur) et le composant reste sans état interne, donc trivial à tester.

### 3.5 États et accessibilité à connaître

| État / variante | Indice visuel | Accessibilité |
| --- | --- | --- |
| `info` | Bleu ciel | `role="status"`, icône décorative |
| `success` | Vert émeraude | `role="status"`, icône décorative |
| `warning` | Ambre | `role="status"`, icône décorative |
| `error` | Rouge | `role="alert"`, icône décorative |
| Fermable | Croix à droite | `aria-label="Fermer l'alerte"`, focus visible, `type="button"` |
| Sombre | `dark:bg-*-950/40`, `dark:text-*-100` | Contraste vérifié dans les deux thèmes |

Règles : ne jamais transmettre une information par la couleur seule (le titre et le texte portent le sens), ne pas mettre de contenu interactif complexe dans une alerte `role="alert"` sans réflexion.

---

## 4. `Badge` — l'étiquette d'état

### 4.1 Fichiers

| Fichier | Rôle |
| --- | --- |
| [`badge.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/badge/badge.ts) | Type `BadgeVariant`, dictionnaire `VARIANT_CLASSES`, composant `Badge` (hôte `inline-flex`). |
| [`badge.html`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/badge/badge.html) | Pastille `<span>` + point décoratif optionnel + texte projeté. |
| [`badge.spec.ts`](https://github.com/patrick26-Developer/learn-angular/blob/main/src/app/shared/ui/badge/badge.spec.ts) | 3 tests : variante `success` + point décoratif, projection du libellé, variante `neutral` sans point par défaut. |

### 4.2 API

| Entrée | Type | Défaut | Rôle |
| --- | --- | --- | --- |
| `variant` | `input<BadgeVariant>` (`'neutral' \| 'success' \| 'warning' \| 'danger' \| 'brand'`) | `'neutral'` | Couleurs du badge (texte + fond), lisibles en clair et sombre. |
| `dot` | `input<boolean>` | `false` | Affiche un point coloré décoratif (`aria-hidden="true"`) devant le texte. |
| Contenu | `<ng-content />` | — | Libellé textuel du badge. |

### 4.3 Utilisation et bonnes pratiques

```html
<app-badge variant="neutral">Brouillon</app-badge>
<app-badge variant="success" [dot]="true">Terminé</app-badge>
<app-badge variant="brand">Apprenante démo</app-badge>
```

- Le badge est rendu dans un `<span>` en `inline-flex` : il s'insère dans une ligne de texte ou une ligne flex.
- Le point est **purement décoratif** : le texte doit toujours décrire l'état (« Terminé », « En attente »…). On ne code jamais l'information par la couleur ou la présence du point seule.
- En thème sombre, les variantes utilisent `dark:bg-*-900/60 dark:text-*-50` (ou `brand-950`/`brand-200`) pour garder un contraste lisible.

---

## 5. Vérifier et s'entraîner

```bash
# Les tests des trois composants + le reste du projet
npm test -- --watch=false

# Build de production
npm run build
```

Puis dans le navigateur (`npm start`) :

- `/design-system` → sections « Alertes », « Badges et avatars », « Boutons et chargement ».
- Cliquez sur la croix de l'alerte fermable, puis sur « Réafficher l'alerte fermable ».
- Basculez le thème système (ou ajoutez la classe `dark` sur `<html>` dans les DevTools) pour contrôler les contrastes.

### Exercices

1. Écrire de mémoire le test qui vérifie que `Alert` utilise `role="alert"` pour `error` et `role="status"` pour `success`.
2. Ajouter une variante `neutral` à `Alert` (classe + icône) et vérifier que le build détecte bien les classes Tailwind.
3. Expliquer pourquoi `empty:hidden` masque l'en-tête d'une `Card` sans code TypeScript.
4. Modifier `Card` pour projeter un pied de page `[cardFooter]` ; écrire le test correspondant.

---

## 📚 Sources

- [angular.dev — Content projection](https://angular.dev/guide/components/content-projection)
- [angular.dev — Component inputs](https://angular.dev/guide/components/inputs)
- [angular.dev — `computed`](https://angular.dev/api/core/computed)
- [Tailwind CSS — Dark mode](https://tailwindcss.com/docs/dark-mode)
- [MDN — ARIA `alert` role](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles/alert_role)
- [WAI-ARIA — `status` role](https://www.w3.org/TR/wai-aria-1.2/#status)
- Code source : [`shared/ui/card`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/card) · [`alert`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/alert) · [`badge`](https://github.com/patrick26-Developer/learn-angular/tree/main/src/app/shared/ui/badge)

➡️ Suivant : [Étape 2 — InitialsPipe, Avatar, Skeleton, EmptyState](./02-identite-et-etats.md)
