// FR : Importe OnPush, Component et input depuis Angular. | EN: Imports OnPush, Component and input from Angular.
import { ChangeDetectionStrategy, Component, input } from '@angular/core';
// FR : Importe la directive RouterLink pour revenir à l'accueil. | EN: Imports the RouterLink directive to return home.
import { RouterLink } from '@angular/router';

// FR : Déclare une page provisoire pour les routes d'authentification de la Phase 1. | EN: Declares a temporary page for Phase 1 authentication routes.
@Component({
  // FR : Balise HTML personnalisée de la page provisoire. | EN: Custom HTML tag of the temporary page.
  selector: 'app-coming-soon',
  // FR : Directives importées par ce composant standalone. | EN: Directives imported by this standalone component.
  imports: [RouterLink],
  // FR : Template HTML de la page provisoire. | EN: HTML template of the temporary page.
  templateUrl: './coming-soon.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe de la page provisoire, alimentée par les données de route. | EN: Temporary page class, fed by route data.
export class ComingSoon {
  // FR : Titre de la page, lié à la donnée de route pageTitle. | EN: Page title, bound to the pageTitle route data.
  readonly pageTitle = input.required<string>();
  // FR : Phase de livraison affichée, liée à la donnée de route phase. | EN: Delivery phase displayed, bound to the phase route data.
  readonly phase = input.required<string>();
} // FR : Fin de la classe ComingSoon. | EN: End of the ComingSoon class.
