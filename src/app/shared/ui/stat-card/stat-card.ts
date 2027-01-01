// FR : Importe OnPush, Component et input depuis Angular. | EN: Imports OnPush, Component and input from Angular.
import { ChangeDetectionStrategy, Component, input } from '@angular/core';

// FR : Déclare le composant StatCard, carte de statistique du tableau de bord. | EN: Declares the StatCard component, dashboard statistic card.
@Component({
  // FR : Balise HTML personnalisée de la carte statistique. | EN: Custom HTML tag of the statistic card.
  selector: 'app-stat-card',
  // FR : Template HTML de la carte statistique. | EN: Statistic card HTML template.
  templateUrl: './stat-card.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour s'étirer dans les grilles de statistiques. | EN: The host is a block to stretch inside statistic grids.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant StatCard. | EN: StatCard component class.
export class StatCard {
  // FR : Libellé de la statistique (ce que la valeur mesure), obligatoire. | EN: Statistic label (what the value measures), required.
  readonly label = input.required<string>();
  // FR : Valeur principale affichée en grand, texte ou nombre, obligatoire. | EN: Main value displayed large, text or number, required.
  readonly value = input.required<string | number>();
  // FR : Précision optionnelle sous la valeur (période, unité, variation). | EN: Optional detail under the value (period, unit, change).
  readonly detail = input('');
  // FR : Tracé SVG optionnel d'une icône décorative (viewBox 24 × 24). | EN: Optional SVG path of a decorative icon (24 × 24 viewBox).
  readonly iconPath = input('');
} // FR : Fin de la classe StatCard. | EN: End of the StatCard class.
