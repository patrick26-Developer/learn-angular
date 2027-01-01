// FR : Importe OnPush, Component, computed et input depuis Angular. | EN: Imports OnPush, Component, computed and input from Angular.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';

// FR : Déclare le composant ProgressBar, barre de progression accessible et bornée. | EN: Declares the ProgressBar component, accessible and bounded progress bar.
@Component({
  // FR : Balise HTML personnalisée de la barre de progression. | EN: Custom HTML tag of the progress bar.
  selector: 'app-progress-bar',
  // FR : Template HTML de la barre de progression. | EN: Progress bar HTML template.
  templateUrl: './progress-bar.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper la largeur de son conteneur. | EN: The host is a block to occupy its container width.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant ProgressBar. | EN: ProgressBar component class.
export class ProgressBar {
  // FR : Valeur courante de progression, obligatoire. | EN: Current progress value, required.
  readonly value = input.required<number>();
  // FR : Valeur maximale de progression, 100 par défaut. | EN: Maximum progress value, 100 by default.
  readonly max = input(100);
  // FR : Libellé décrivant l'objectif de la barre, obligatoire pour l'accessibilité. | EN: Label describing the bar goal, required for accessibility.
  readonly label = input.required<string>();
  // FR : Affiche le pourcentage à droite du libellé. | EN: Shows the percentage on the right of the label.
  readonly showValue = input(true);
  // FR : Valeur bornée entre 0 et le maximum pour éviter toute progression incohérente. | EN: Value clamped between 0 and the maximum to avoid inconsistent progress.
  protected readonly clampedValue = computed(() => {
    // FR : Lit le maximum courant de la barre. | EN: Reads the current maximum of the bar.
    const max = this.max();
    // FR : Un maximum nul ou négatif neutralise la progression. | EN: A zero or negative maximum neutralizes progress.
    if (max <= 0) {
      // FR : Retourne zéro pour une plage invalide. | EN: Returns zero for an invalid range.
      return 0;
    }
    // FR : Borne la valeur entre 0 et le maximum. | EN: Clamps the value between 0 and the maximum.
    return Math.min(max, Math.max(0, this.value()));
  });
  // FR : Pourcentage de remplissage entre 0 et 100. | EN: Fill percentage between 0 and 100.
  protected readonly percent = computed(() => {
    // FR : Lit le maximum courant de la barre. | EN: Reads the current maximum of the bar.
    const max = this.max();
    // FR : Un maximum nul ou négatif donne un remplissage vide. | EN: A zero or negative maximum gives an empty fill.
    if (max <= 0) {
      // FR : Retourne zéro pourcent. | EN: Returns zero percent.
      return 0;
    }
    // FR : Calcule le ratio de la valeur bornée sur le maximum. | EN: Computes the ratio of the clamped value over the maximum.
    return (this.clampedValue() / max) * 100;
  });
  // FR : Pourcentage arrondi affiché à l'utilisateur et lu par les lecteurs d'écran. | EN: Rounded percentage displayed to the user and read by screen readers.
  protected readonly roundedPercent = computed(() => Math.round(this.percent()));
  // FR : Texte vocal décrivant la progression en pourcentage. | EN: Spoken text describing progress as a percentage.
  protected readonly valueText = computed(() => `${this.roundedPercent()} %`);
} // FR : Fin de la classe ProgressBar. | EN: End of the ProgressBar class.
