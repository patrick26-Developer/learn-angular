// FR : Importe OnPush, Component, computed et input depuis Angular. | EN: Imports OnPush, Component, computed and input from Angular.
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
// FR : Importe le spinner affiché pendant l'état de chargement. | EN: Imports the spinner shown during the loading state.
import { Spinner } from '../spinner/spinner';

// FR : Variantes visuelles disponibles pour le bouton. | EN: Visual variants available for the button.
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
// FR : Tailles disponibles pour le bouton. | EN: Sizes available for the button.
export type ButtonSize = 'sm' | 'md' | 'lg';
// FR : Types HTML natifs autorisés pour le bouton. | EN: Native HTML types allowed for the button.
export type ButtonType = 'button' | 'submit' | 'reset';

// FR : Classes communes à toutes les variantes et tailles. | EN: Classes shared by all variants and sizes.
const BASE_CLASSES =
  'inline-flex items-center justify-center gap-2 rounded-control font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-60 motion-reduce:transition-none';

// FR : Dictionnaire des classes complètes par variante (détectables par Tailwind). | EN: Dictionary of complete classes per variant (detectable by Tailwind).
const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // FR : Action principale : fond violet de marque, texte blanc. | EN: Primary action: brand purple background, white text.
  primary: 'bg-primary text-white hover:bg-primary-hover active:bg-primary-active',
  // FR : Action secondaire : bordure marquée et fond surélevé. | EN: Secondary action: strong border and raised background.
  secondary: 'border border-border-strong bg-surface-raised text-text-strong hover:bg-surface-muted active:bg-surface-muted',
  // FR : Action discrète : fond transparent et survol léger. | EN: Subtle action: transparent background and light hover.
  ghost: 'bg-transparent text-text-body hover:bg-surface-muted hover:text-text-strong active:bg-surface-muted',
  // FR : Action dangereuse : fond rouge accessible, texte blanc. | EN: Danger action: accessible red background, white text.
  danger: 'bg-danger text-white hover:bg-danger-hover active:bg-danger-active',
};

// FR : Dictionnaire des classes complètes par taille. | EN: Dictionary of complete classes per size.
const SIZE_CLASSES: Record<ButtonSize, string> = {
  // FR : Petite taille : 36 px de haut, cible tactile confortable. | EN: Small size: 36 px high, comfortable touch target.
  sm: 'h-9 px-3 text-sm',
  // FR : Taille moyenne : 44 px de haut, cible tactile recommandée. | EN: Medium size: 44 px high, recommended touch target.
  md: 'h-11 px-4 text-sm',
  // FR : Grande taille : 48 px de haut, texte plus grand. | EN: Large size: 48 px high, larger text.
  lg: 'h-12 px-5 text-base',
};

// FR : Déclare le composant Button, brique réutilisable du design system. | EN: Declares the Button component, reusable design system brick.
@Component({
  // FR : Balise HTML personnalisée du bouton. | EN: Custom HTML tag of the button.
  selector: 'app-button',
  // FR : Composants et directives importés par ce composant standalone. | EN: Components and directives imported by this standalone component.
  imports: [Spinner],
  // FR : Template HTML du bouton. | EN: Button HTML template.
  templateUrl: './button.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Attributs et classes appliqués à l'élément hôte app-button. | EN: Attributes and classes applied to the app-button host element.
  host: {
    // FR : L'hôte est une boîte flex en ligne pour épouser le bouton. | EN: The host is an inline flex box to wrap the button tightly.
    class: 'inline-flex',
    // FR : L'hôte occupe toute la largeur quand fullWidth est actif. | EN: The host spans full width when fullWidth is enabled.
    '[class.w-full]': 'fullWidth()',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant Button. | EN: Button component class.
export class Button {
  // FR : Variante visuelle du bouton, primaire par défaut. | EN: Button visual variant, primary by default.
  readonly variant = input<ButtonVariant>('primary');
  // FR : Taille du bouton, moyenne par défaut. | EN: Button size, medium by default.
  readonly size = input<ButtonSize>('md');
  // FR : Affiche le spinner et désactive le bouton pendant l'envoi. | EN: Shows the spinner and disables the button while submitting.
  readonly loading = input(false);
  // FR : Désactive explicitement le bouton. | EN: Explicitly disables the button.
  readonly disabled = input(false);
  // FR : Étire le bouton sur toute la largeur disponible. | EN: Stretches the button to the full available width.
  readonly fullWidth = input(false);
  // FR : Type HTML natif du bouton, button par défaut pour éviter les soumissions involontaires. | EN: Native HTML button type, button by default to avoid accidental submissions.
  readonly type = input<ButtonType>('button');
  // FR : Bouton désactivé si demandé ou pendant le chargement. | EN: Button disabled when requested or while loading.
  protected readonly isDisabled = computed(() => this.disabled() || this.loading());
  // FR : Assemble les classes finales du bouton selon variante, taille et largeur. | EN: Assembles the final button classes according to variant, size and width.
  protected readonly classes = computed(() => {
    // FR : Part du socle de classes communes. | EN: Starts from the shared base classes.
    const classes = [BASE_CLASSES, VARIANT_CLASSES[this.variant()], SIZE_CLASSES[this.size()]];
    // FR : Ajoute la classe pleine largeur si demandée. | EN: Adds the full-width class if requested.
    if (this.fullWidth()) {
      // FR : Classe de largeur complète du bouton. | EN: Full-width class of the button.
      classes.push('w-full');
    }
    // FR : Joint toutes les classes en une chaîne pour la liaison [class]. | EN: Joins all classes into one string for the [class] binding.
    return classes.join(' ');
  });
} // FR : Fin de la classe Button. | EN: End of the Button class.
