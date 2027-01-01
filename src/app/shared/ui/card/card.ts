// FR : Importe OnPush et Component depuis Angular. | EN: Imports OnPush and Component from Angular.
import { ChangeDetectionStrategy, Component } from '@angular/core';

// FR : Déclare le composant Card, conteneur de contenu avec en-tête et actions projetés. | EN: Declares the Card component, content container with projected header and actions.
@Component({
  // FR : Balise HTML personnalisée de la carte. | EN: Custom HTML tag of the card.
  selector: 'app-card',
  // FR : Template HTML de la carte. | EN: Card HTML template.
  templateUrl: './card.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour se comporter correctement dans les grilles et les flux. | EN: The host is a block to behave correctly inside grids and flows.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Card, sans état : tout le contenu est projeté. | EN: Card component class, stateless: all content is projected.
export class Card {} // FR : Fin de la classe Card. | EN: End of the Card class.
