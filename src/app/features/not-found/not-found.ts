// FR : Importe OnPush et Component depuis Angular. | EN: Imports OnPush and Component from Angular.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe la directive RouterLink pour les liens de sortie de la page 404. | EN: Imports the RouterLink directive for the 404 page exit links.
import { RouterLink } from '@angular/router';

// FR : Déclare la page 404 autonome, affichée pour toute URL inconnue. | EN: Declares the standalone 404 page, displayed for any unknown URL.
@Component({
  // FR : Balise HTML personnalisée de la page 404. | EN: Custom HTML tag of the 404 page.
  selector: 'app-not-found',
  // FR : Directives importées par ce composant standalone. | EN: Directives imported by this standalone component.
  imports: [RouterLink],
  // FR : Template HTML de la page 404. | EN: 404 page HTML template.
  templateUrl: './not-found.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper toute la hauteur de la page. | EN: The host is a block to occupy the full page height.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe de la page 404, sans état : tout le contenu est statique. | EN: 404 page class, stateless: all content is static.
export class NotFound {} // FR : Fin de la classe NotFound. | EN: End of the NotFound class.
