// FR : Importe OnPush, Component et input depuis Angular. | EN: Imports OnPush, Component and input from Angular.
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// FR : Déclare le composant EmptyState, écran vide explicatif avec action optionnelle projetée. | EN: Declares the EmptyState component, explanatory empty state with optional projected action.
@Component({
  // FR : Balise HTML personnalisée de l'état vide. | EN: Custom HTML tag of the empty state.
  selector: 'app-empty-state',
  // FR : Template HTML de l'état vide. | EN: Empty state HTML template.
  templateUrl: './empty-state.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper la largeur de son conteneur. | EN: The host is a block to occupy its container width.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant EmptyState. | EN: EmptyState component class.
export class EmptyState {
  // FR : Titre principal de l'état vide, obligatoire. | EN: Main title of the empty state, required.
  readonly title = input.required<string>();
  // FR : Phrase d'explication optionnelle sous le titre. | EN: Optional explanatory sentence under the title.
  readonly description = input('');
  // FR : Tracé SVG optionnel d'une icône décorative (viewBox 24 × 24). | EN: Optional SVG path of a decorative icon (24 × 24 viewBox).
  readonly iconPath = input('');
} // FR : Fin de la classe EmptyState. | EN: End of the EmptyState class.
