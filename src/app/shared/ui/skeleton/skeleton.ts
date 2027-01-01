// FR : Importe OnPush et Component depuis Angular. | EN: Imports OnPush and Component from Angular.
import { ChangeDetectionStrategy, Component } from '@angular/core';

// FR : Déclare le composant Skeleton, bloc décoratif affiché pendant le chargement. | EN: Declares the Skeleton component, decorative block displayed while loading.
@Component({
  // FR : Balise HTML personnalisée du squelette. | EN: Custom HTML tag of the skeleton.
  selector: 'app-skeleton',
  // FR : Template HTML minimal du squelette. | EN: Minimal HTML template of the skeleton.
  templateUrl: './skeleton.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte porte l'apparence du squelette ; l'appelant ajoute ses classes de taille. | EN: The host carries the skeleton appearance; the caller adds its size classes.
    class: 'block animate-pulse rounded-control bg-surface-muted motion-reduce:animate-none',
    // FR : Le squelette est purement décoratif et masqué aux lecteurs d'écran. | EN: The skeleton is purely decorative and hidden from screen readers.
    '[attr.aria-hidden]': "'true'",
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Skeleton, sans entrées : la taille vient des classes de l'hôte. | EN: Skeleton component class, without inputs: sizing comes from host classes.
export class Skeleton {} // FR : Fin de la classe Skeleton. | EN: End of the Skeleton class.
