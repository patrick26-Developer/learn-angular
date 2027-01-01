// FR : Importe OnPush, Component, computed et input depuis Angular. | EN: Imports OnPush, Component, computed and input from Angular.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

// FR : Tailles disponibles pour l'indicateur de chargement. | EN: Sizes available for the loading indicator.
export type SpinnerSize = 'sm' | 'md' | 'lg';

// FR : Classes Tailwind complètes pour chaque taille (jamais de concaténation dynamique). | EN: Complete Tailwind classes for each size (never dynamic concatenation).
const RING_CLASSES: Record<SpinnerSize, string> = {
  // FR : Petit cercle de 16 px pour les boutons et champs. | EN: Small 16 px ring for buttons and fields.
  sm: 'inline-block size-4 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none',
  // FR : Cercle moyen de 24 px, taille par défaut. | EN: Medium 24 px ring, default size.
  md: 'inline-block size-6 animate-spin rounded-full border-2 border-current border-t-transparent motion-reduce:animate-none',
  // FR : Grand cercle de 40 px pour les chargements de page. | EN: Large 40 px ring for page loading states.
  lg: 'inline-block size-10 animate-spin rounded-full border-4 border-current border-t-transparent motion-reduce:animate-none',
};

// FR : Déclare le composant Spinner, indicateur de chargement accessible. | EN: Declares the Spinner component, an accessible loading indicator.
@Component({
  // FR : Balise HTML personnalisée du spinner. | EN: Custom HTML tag of the spinner.
  selector: 'app-spinner',
  // FR : Template HTML associé au composant. | EN: HTML template associated with the component.
  templateUrl: './spinner.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Spinner. | EN: Spinner component class.
export class Spinner {
  // FR : Texte lu par les lecteurs d'écran, personnalisable par l'appelant. | EN: Text read by screen readers, customizable by the caller.
  readonly label = input('Chargement…');
  // FR : Taille du spinner, moyenne par défaut. | EN: Spinner size, medium by default.
  readonly size = input<SpinnerSize>('md');
  // FR : Classes du cercle animé recalculées quand la taille change. | EN: Animated ring classes recomputed when the size changes.
  protected readonly ringClasses = computed(() => RING_CLASSES[this.size()]);
} // FR : Fin de la classe Spinner. | EN: End of the Spinner class.
