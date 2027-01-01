// FR : Importe OnPush, Component, computed et input depuis Angular. | EN: Imports OnPush, Component, computed and input from Angular.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

// FR : Variantes visuelles disponibles pour le badge. | EN: Visual variants available for the badge.
export type BadgeVariant = 'neutral' | 'success' | 'warning' | 'danger' | 'brand';

// FR : Classes complètes par variante, lisibles en thème clair et en thème sombre. | EN: Complete classes per variant, readable in light and dark themes.
const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  // FR : Badge neutre pour un état sans tonalité particulière. | EN: Neutral badge for a state without a particular tone.
  neutral: 'bg-surface-muted text-text-body',
  // FR : Badge de succès pour un module terminé par exemple. | EN: Success badge for a completed module for example.
  success: 'bg-emerald-100 text-emerald-900 dark:bg-emerald-900/60 dark:text-emerald-50',
  // FR : Badge d'avertissement pour une action attendue. | EN: Warning badge for a pending action.
  warning: 'bg-amber-100 text-amber-900 dark:bg-amber-900/60 dark:text-amber-50',
  // FR : Badge de danger pour une erreur ou une limite atteinte. | EN: Danger badge for an error or a reached limit.
  danger: 'bg-red-100 text-red-900 dark:bg-red-900/60 dark:text-red-50',
  // FR : Badge de marque pour mettre en avant un statut produit. | EN: Brand badge to highlight a product status.
  brand: 'bg-brand-50 text-brand-800 dark:bg-brand-950 dark:text-brand-200',
};

// FR : Déclare le composant Badge, étiquette d'état toujours accompagnée de texte. | EN: Declares the Badge component, status label always accompanied by text.
@Component({
  // FR : Balise HTML personnalisée du badge. | EN: Custom HTML tag of the badge.
  selector: 'app-badge',
  // FR : Template HTML du badge. | EN: Badge HTML template.
  templateUrl: './badge.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est en ligne pour s'insérer dans un texte ou une ligne flex. | EN: The host is inline to fit inside text or a flex row.
    class: 'inline-flex',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Badge. | EN: Badge component class.
export class Badge {
  // FR : Variante visuelle du badge, neutre par défaut. | EN: Badge visual variant, neutral by default.
  readonly variant = input<BadgeVariant>('neutral');
  // FR : Affiche un point coloré décoratif devant le texte. | EN: Shows a decorative colored dot before the text.
  readonly dot = input(false);
  // FR : Classes complètes du badge recalculées quand la variante change. | EN: Complete badge classes recomputed when the variant changes.
  protected readonly classes = computed(() => {
    // FR : Socle commun de forme et de typographie du badge. | EN: Shared shape and typography base of the badge.
    const base = 'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold';
    // FR : Assemble le socle et les couleurs de la variante. | EN: Combines the base and the variant colors.
    return `${base} ${VARIANT_CLASSES[this.variant()]}`;
  });
} // FR : Fin de la classe Badge. | EN: End of the Badge class.
