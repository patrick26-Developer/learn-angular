// FR : Importe OnPush, Component, computed, input et output depuis Angular. | EN: Imports OnPush, Component, computed, input and output from Angular.
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

// FR : Variantes visuelles et sémantiques disponibles pour l'alerte. | EN: Visual and semantic variants available for the alert.
export type AlertVariant = 'info' | 'success' | 'warning' | 'error';

// FR : Classes complètes par variante, pensées pour le thème clair et le thème sombre. | EN: Complete classes per variant, designed for both light and dark themes.
const VARIANT_CLASSES: Record<AlertVariant, string> = {
  // FR : Information neutre : bleu ciel lisible dans les deux thèmes. | EN: Neutral information: sky blue readable in both themes.
  info: 'border-sky-200 bg-sky-50 text-sky-900 dark:border-sky-800 dark:bg-sky-950/40 dark:text-sky-100',
  // FR : Confirmation : vert émeraude lisible dans les deux thèmes. | EN: Confirmation: emerald green readable in both themes.
  success: 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100',
  // FR : Avertissement : ambre lisible dans les deux thèmes. | EN: Warning: amber readable in both themes.
  warning: 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100',
  // FR : Erreur : rouge lisible dans les deux thèmes. | EN: Error: red readable in both themes.
  error: 'border-red-200 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/40 dark:text-red-100',
};

// FR : Tracés SVG décoratifs associés à chaque variante (viewBox 24 × 24). | EN: Decorative SVG paths associated with each variant (24 × 24 viewBox).
const ICON_PATHS: Record<AlertVariant, string> = {
  // FR : Icône d'information : cercle et lettre i. | EN: Information icon: circle and letter i.
  info: 'M12 16v-4M12 8h.01M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
  // FR : Icône de succès : cercle avec coche. | EN: Success icon: circle with a check mark.
  success: 'M22 11.1V12a10 10 0 1 1-5.9-9.1M22 4 12 14l-3-3',
  // FR : Icône d'avertissement : triangle avec point d'exclamation. | EN: Warning icon: triangle with an exclamation mark.
  warning: 'M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',
  // FR : Icône d'erreur : cercle avec croix. | EN: Error icon: circle with a cross.
  error: 'M15 9l-6 6M9 9l6 6M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z',
};

// FR : Déclare le composant Alert, message contextuel accessible et éventuellement fermable. | EN: Declares the Alert component, accessible contextual message that can optionally be dismissed.
@Component({
  // FR : Balise HTML personnalisée de l'alerte. | EN: Custom HTML tag of the alert.
  selector: 'app-alert',
  // FR : Template HTML de l'alerte. | EN: Alert HTML template.
  templateUrl: './alert.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper la largeur disponible. | EN: The host is a block to occupy the available width.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Alert. | EN: Alert component class.
export class Alert {
  // FR : Variante de l'alerte, information par défaut. | EN: Alert variant, information by default.
  readonly variant = input<AlertVariant>('info');
  // FR : Titre optionnel affiché en gras au-dessus du message. | EN: Optional title shown in bold above the message.
  readonly title = input('');
  // FR : Affiche un bouton de fermeture quand l'appelant le demande. | EN: Shows a close button when requested by the caller.
  readonly dismissible = input(false);
  // FR : Événement émis quand l'utilisateur ferme l'alerte. | EN: Event emitted when the user dismisses the alert.
  readonly dismissed = output<void>();
  // FR : Rôle ARIA : alert pour les erreurs urgentes, status pour les autres. | EN: ARIA role: alert for urgent errors, status for the others.
  protected readonly role = computed(() => (this.variant() === 'error' ? 'alert' : 'status'));
  // FR : Classes complètes du conteneur selon la variante. | EN: Complete container classes according to the variant.
  protected readonly classes = computed(() => {
    // FR : Socle commun de mise en page de l'alerte. | EN: Shared layout base of the alert.
    const base = 'flex items-start gap-3 rounded-card border p-4 text-sm';
    // FR : Assemble le socle et les couleurs de la variante. | EN: Combines the base and the variant colors.
    return `${base} ${VARIANT_CLASSES[this.variant()]}`;
  });
  // FR : Tracé SVG de l'icône décorative de la variante courante. | EN: SVG path of the decorative icon for the current variant.
  protected readonly iconPath = computed(() => ICON_PATHS[this.variant()]);
  // FR : Ferme l'alerte en émettant l'événement dismissed vers l'appelant. | EN: Dismisses the alert by emitting the dismissed event to the caller.
  protected onDismiss(): void {
    // FR : Prévient le composant parent que l'utilisateur veut masquer l'alerte. | EN: Notifies the parent component that the user wants to hide the alert.
    this.dismissed.emit();
  }
} // FR : Fin de la classe Alert. | EN: End of the Alert class.
