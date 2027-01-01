// FR : Importe OnPush, Component, computed, input, model et signal depuis Angular. | EN: Imports OnPush, Component, computed, input, model and signal from Angular.
import { ChangeDetectionStrategy, Component, computed, input, model, signal } from '@angular/core';
// FR : Importe le champ de formulaire que ce composant enveloppe. | EN: Imports the form field this component wraps.
import { InputField } from '../input-field/input-field';

// FR : Tracés SVG de l'œil ouvert et de l'œil barré (viewBox 24 × 24). | EN: SVG paths of the open eye and the crossed-out eye (24 × 24 viewBox).
const EYE_PATHS = {
  // FR : Œil ouvert affiché quand le mot de passe est visible (clic pour masquer). | EN: Open eye shown when the password is visible (click to hide).
  shown: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zM12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  // FR : Œil barré affiché quand le mot de passe est masqué (clic pour afficher). | EN: Crossed-out eye shown when the password is hidden (click to show).
  hidden: 'M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10 10 0 0 1 12 4c6.5 0 10 8 10 8a17 17 0 0 1-3.2 4.4M6.6 6.6A17 17 0 0 0 2 12s3.5 8 10 8a9.7 9.7 0 0 0 5.4-1.6',
} as const;

// FR : Déclare le composant PasswordInput, champ mot de passe avec bascule d'affichage accessible. | EN: Declares the PasswordInput component, password field with accessible visibility toggle.
@Component({
  // FR : Balise HTML personnalisée du champ mot de passe. | EN: Custom HTML tag of the password field.
  selector: 'app-password-input',
  // FR : Composants importés par ce composant standalone. | EN: Components imported by this standalone component.
  imports: [InputField],
  // FR : Template HTML du champ mot de passe. | EN: Password field HTML template.
  templateUrl: './password-input.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper la largeur du formulaire. | EN: The host is a block to occupy the form width.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant PasswordInput. | EN: PasswordInput component class.
export class PasswordInput {
  // FR : Valeur saisie, liée dans les deux sens avec le parent via un signal modèle. | EN: Entered value, two-way bound to the parent through a model signal.
  readonly value = model<string>('');
  // FR : Identifiant HTML du champ, requis pour relier le label et l'input. | EN: HTML id of the field, required to link the label and the input.
  readonly id = input.required<string>();
  // FR : Libellé visible du champ, requis. | EN: Visible label of the field, required.
  readonly label = input.required<string>();
  // FR : Texte indicatif affiché quand le champ est vide. | EN: Placeholder text shown when the field is empty.
  readonly placeholder = input('');
  // FR : Indication d'autocomplétion adaptée au contexte (current-password ou new-password). | EN: Autocomplete hint suited to the context (current-password or new-password).
  readonly autocomplete = input('current-password');
  // FR : Texte d'aide affiché sous le champ. | EN: Helper text shown under the field.
  readonly hint = input('');
  // FR : Message d'erreur affiché sous le champ. | EN: Error message shown under the field.
  readonly error = input('');
  // FR : Marque le champ comme obligatoire. | EN: Marks the field as required.
  readonly required = input(false);
  // FR : Désactive la saisie et le bouton de bascule. | EN: Disables entry and the toggle button.
  readonly disabled = input(false);
  // FR : Rend le champ en lecture seule. | EN: Makes the field read-only.
  readonly readOnly = input(false);
  // FR : État interne d'affichage en clair du mot de passe. | EN: Internal state of plain-text password display.
  protected readonly visible = signal(false);
  // FR : Type HTML de l'input selon l'état d'affichage. | EN: HTML type of the input according to the display state.
  protected readonly inputType = computed(() => (this.visible() ? 'text' : 'password'));
  // FR : Libellé accessible du bouton œil, décrivant l'action à venir. | EN: Accessible label of the eye button, describing the upcoming action.
  protected readonly toggleLabel = computed(() =>
    // FR : Propose de masquer quand le mot de passe est visible, sinon de l'afficher. | EN: Offers to hide when the password is visible, otherwise to show it.
    this.visible() ? 'Masquer le mot de passe' : 'Afficher le mot de passe',
  );
  // FR : Tracé SVG du bouton œil en fonction de l'état d'affichage. | EN: SVG path of the eye button according to the display state.
  protected readonly eyePath = computed(() => (this.visible() ? EYE_PATHS.shown : EYE_PATHS.hidden));
  // FR : Bascule l'affichage du mot de passe sans déplacer le focus hors du bouton. | EN: Toggles password visibility without moving focus away from the button.
  protected toggleVisibility(): void {
    // FR : Inverse l'état visible en conservant le focus sur le bouton cliqué. | EN: Flips the visible state while keeping focus on the clicked button.
    this.visible.update((visible) => !visible);
  }
} // FR : Fin de la classe PasswordInput. | EN: End of the PasswordInput class.
