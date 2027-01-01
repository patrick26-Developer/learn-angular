// FR : Importe la stratégie OnPush et le décorateur Component. | EN: Imports the OnPush strategy and the Component decorator.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe le composant RouterOutlet qui affiche la route active. | EN: Imports the RouterOutlet component that renders the active route.
import { RouterOutlet } from '@angular/router';

// FR : Déclare le composant racine de l'application. | EN: Declares the root component of the application.
@Component({
  // FR : Balise racine présente dans index.html. | EN: Root tag present in index.html.
  selector: 'app-root',
  // FR : Directives importées par ce composant standalone. | EN: Directives imported by this standalone component.
  imports: [RouterOutlet],
  // FR : Template HTML réduit au seul routeur. | EN: HTML template reduced to the router only.
  templateUrl: './app.html',
  // FR : Active OnPush pour limiter les vérifications inutiles. | EN: Enables OnPush to limit unnecessary checks.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe racine sans état : le routeur choisit le layout et la page. | EN: Root class without state: the router chooses the layout and page.
export class App {} // FR : Aucun membre : le template suffit. | EN: No members: the template is enough.
