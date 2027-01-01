// FR : Importe OnPush, Component, computed et input depuis Angular. | EN: Imports OnPush, Component, computed and input from Angular.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
// FR : Importe le pipe qui calcule les initiales du nom affiché. | EN: Imports the pipe computing the initials of the displayed name.
import { InitialsPipe } from '../../pipes/initials-pipe';

// FR : Tailles disponibles pour l'avatar. | EN: Sizes available for the avatar.
export type AvatarSize = 'sm' | 'md' | 'lg';

// FR : Classes complètes par taille de l'avatar. | EN: Complete classes per avatar size.
const SIZE_CLASSES: Record<AvatarSize, string> = {
  // FR : Petit avatar de 32 px pour les barres compactes. | EN: Small 32 px avatar for compact bars.
  sm: 'size-8 text-xs',
  // FR : Avatar moyen de 40 px, taille par défaut. | EN: Medium 40 px avatar, default size.
  md: 'size-10 text-sm',
  // FR : Grand avatar de 48 px pour les cartes de profil. | EN: Large 48 px avatar for profile cards.
  lg: 'size-12 text-base',
};

// FR : Déclare le composant Avatar : initiales de repli ou image, avec libellé accessible. | EN: Declares the Avatar component: fallback initials or image, with accessible label.
@Component({
  // FR : Balise HTML personnalisée de l'avatar. | EN: Custom HTML tag of the avatar.
  selector: 'app-avatar',
  // FR : Pipe utilisé pour transformer le nom en initiales. | EN: Pipe used to transform the name into initials.
  imports: [InitialsPipe],
  // FR : Template HTML de l'avatar. | EN: Avatar HTML template.
  templateUrl: './avatar.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est en ligne pour s'aligner avec les textes adjacents. | EN: The host is inline to align with adjacent text.
    class: 'inline-flex',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Avatar. | EN: Avatar component class.
export class Avatar {
  // FR : Nom complet utilisé pour les initiales et le libellé accessible. | EN: Full name used for initials and the accessible label.
  readonly name = input.required<string>();
  // FR : URL optionnelle d'une image de profil ; sinon les initiales sont affichées. | EN: Optional profile image URL; otherwise initials are displayed.
  readonly imageSrc = input<string | undefined>(undefined);
  // FR : Taille de l'avatar, moyenne par défaut. | EN: Avatar size, medium by default.
  readonly size = input<AvatarSize>('md');
  // FR : Marque l'avatar comme décoratif quand le nom est déjà affiché à côté. | EN: Marks the avatar as decorative when the name is already displayed nearby.
  readonly decorative = input(false);
  // FR : Classes complètes de l'avatar selon sa taille. | EN: Complete avatar classes according to its size.
  protected readonly classes = computed(() => {
    // FR : Socle commun de forme et de couleurs de repli. | EN: Shared shape and fallback color base.
    const base = 'inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-brand-100 font-semibold text-brand-800 dark:bg-brand-950 dark:text-brand-200';
    // FR : Ajoute les dimensions et la taille de texte choisies. | EN: Adds the chosen dimensions and text size.
    return `${base} ${SIZE_CLASSES[this.size()]}`;
  });
} // FR : Fin de la classe Avatar. | EN: End of the Avatar class.
