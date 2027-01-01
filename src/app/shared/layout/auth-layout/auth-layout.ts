// FR : Importe OnPush et Component depuis Angular. | EN: Imports OnPush and Component from Angular.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les directives de navigation et d'affichage des routes enfants. | EN: Imports navigation directives and child route rendering.
import { RouterLink, RouterOutlet } from '@angular/router';

// FR : Déclare le layout d'authentification : panneau de marque à gauche, formulaire routé à droite. | EN: Declares the authentication layout: brand panel on the left, routed form on the right.
@Component({
  // FR : Balise HTML personnalisée du layout d'authentification. | EN: Custom HTML tag of the authentication layout.
  selector: 'app-auth-layout',
  // FR : Directives importées par ce composant standalone. | EN: Directives imported by this standalone component.
  imports: [RouterLink, RouterOutlet],
  // FR : Template HTML du layout. | EN: Layout HTML template.
  templateUrl: './auth-layout.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper toute la page. | EN: The host is a block to occupy the whole page.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du layout d'authentification. | EN: Authentication layout class.
export class AuthLayout {
  // FR : Points clés affichés dans le panneau de marque sur grand écran. | EN: Key points displayed in the brand panel on large screens.
  protected readonly benefits: readonly string[] = [
    // FR : Première accroche : le parcours guidé en huit phases. | EN: First highlight: the guided eight-phase path.
    '8 phases guidées, du premier composant au déploiement',
    // FR : Deuxième accroche : le projet fil rouge avec données fictives. | EN: Second highlight: the flagship project with fictional data.
    'Un projet fil rouge complet avec des données de démonstration',
    // FR : Troisième accroche : la qualité pédagogique du code. | EN: Third highlight: the pedagogical quality of the code.
    'Un code commenté, testé et accessible, publié sous licence MIT',
  ];
} // FR : Fin de la classe AuthLayout. | EN: End of the AuthLayout class.
