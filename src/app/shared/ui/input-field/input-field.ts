// FR : Importe OnPush, Component, computed, input et model depuis Angular. | EN: Imports OnPush, Component, computed, input and model from Angular.
import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';

// FR : Déclare le composant InputField, champ de formulaire présentationnel avec label, aide et erreur. | EN: Declares the InputField component, presentational form field with label, hint and error.
@Component({
  // FR : Balise HTML personnalisée du champ. | EN: Custom HTML tag of the field.
  selector: 'app-input-field',
  // FR : Template HTML du champ. | EN: Field HTML template.
  templateUrl: './input-field.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
  // FR : Métadonnées appliquées à l'élément hôte. | EN: Metadata applied to the host element.
  host: {
    // FR : L'hôte est un bloc pour occuper la largeur du formulaire. | EN: The host is a block to occupy the form width.
    class: 'block',
  },
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe du composant InputField. | EN: InputField component class.
export class InputField {
  // FR : Valeur saisie, liée dans les deux sens avec le parent via un signal modèle. | EN: Entered value, two-way bound to the parent through a model signal.
  readonly value = model<string>('');
  // FR : Identifiant HTML du champ, requis pour relier le label et l'input. | EN: HTML id of the field, required to link the label and the input.
  readonly id = input.required<string>();
  // FR : Libellé visible du champ, requis. | EN: Visible label of the field, required.
  readonly label = input.required<string>();
  // FR : Type HTML natif de l'input (text, email, password…). | EN: Native HTML input type (text, email, password...).
  readonly type = input('text');
  // FR : Texte indicatif affiché quand le champ est vide. | EN: Placeholder text shown when the field is empty.
  readonly placeholder = input('');
  // FR : Indication d'autocomplétion destinée aux navigateurs et gestionnaires de mots de passe. | EN: Autocomplete hint for browsers and password managers.
  readonly autocomplete = input('');
  // FR : Texte d'aide affiché sous le champ. | EN: Helper text shown under the field.
  readonly hint = input('');
  // FR : Message d'erreur affiché sous le champ ; sa présence passe le champ en état erreur. | EN: Error message shown under the field; its presence switches the field to the error state.
  readonly error = input('');
  // FR : Marque le champ comme obligatoire (attribut natif et astérisque visuel). | EN: Marks the field as required (native attribute and visual asterisk).
  readonly required = input(false);
  // FR : Désactive la saisie. | EN: Disables entry.
  readonly disabled = input(false);
  // FR : Rend le champ en lecture seule. | EN: Makes the field read-only.
  readonly readOnly = input(false);
  // FR : Identifiant du texte d'aide, référencé par aria-describedby. | EN: Helper text id, referenced by aria-describedby.
  protected readonly hintId = computed(() => `${this.id()}-hint`);
  // FR : Identifiant du message d'erreur, référencé par aria-describedby. | EN: Error message id, referenced by aria-describedby.
  protected readonly errorId = computed(() => `${this.id()}-error`);
  // FR : Liste des ids décrivant le champ (aide et erreur), ou null si aucun. | EN: List of ids describing the field (hint and error), or null when none.
  protected readonly describedBy = computed(() => {
    // FR : Accumule les identifiants disponibles pour la description. | EN: Accumulates available identifiers for the description.
    const ids: string[] = [];
    // FR : Ajoute l'aide quand elle est affichée. | EN: Adds the hint when it is displayed.
    if (this.hint()) {
      // FR : Identifiant du paragraphe d'aide. | EN: Identifier of the hint paragraph.
      ids.push(this.hintId());
    }
    // FR : Ajoute l'erreur quand elle est affichée. | EN: Adds the error when it is displayed.
    if (this.error()) {
      // FR : Identifiant du paragraphe d'erreur. | EN: Identifier of the error paragraph.
      ids.push(this.errorId());
    }
    // FR : Retourne null pour qu'Angular retire l'attribut quand la liste est vide. | EN: Returns null so Angular removes the attribute when the list is empty.
    return ids.length > 0 ? ids.join(' ') : null;
  });
  // FR : Classes du conteneur du champ selon les états erreur, désactivé ou normal. | EN: Classes of the field wrapper according to error, disabled or normal states.
  protected readonly wrapperClasses = computed(() => {
    // FR : Socle commun : boîte flex avec bordure et anneau de focus sur le conteneur. | EN: Shared base: flex box with border and focus ring on the wrapper.
    const base =
      'flex items-center gap-2 rounded-control border bg-surface-raised px-3 transition-colors duration-200 focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-surface motion-reduce:transition-none';
    // FR : État erreur : bordure et anneau rouges, contrastés dans les deux thèmes. | EN: Error state: red border and ring, contrasted in both themes.
    if (this.error()) {
      // FR : Retourne les classes d'erreur prioritaires sur l'état désactivé. | EN: Returns error classes taking precedence over the disabled state.
      return `${base} border-red-600 focus-within:border-red-600 focus-within:ring-red-500 dark:border-red-400 dark:focus-within:border-red-400`;
    }
    // FR : État désactivé : bordure discrète et opacité réduite. | EN: Disabled state: subtle border and reduced opacity.
    if (this.disabled()) {
      // FR : Retourne les classes de l'état désactivé. | EN: Returns the disabled state classes.
      return `${base} border-border-subtle bg-surface-muted opacity-60`;
    }
    // FR : État normal : bordure marquée et anneau de focus aux couleurs de la marque. | EN: Normal state: strong border and brand-colored focus ring.
    return `${base} border-border-strong focus-within:border-primary focus-within:ring-brand-500`;
  });
  // FR : Transmet la nouvelle valeur saisie au signal modèle. | EN: Sends the newly typed value to the model signal.
  protected onInput(event: Event): void {
    // FR : Récupère l'élément input natif à l'origine de l'événement. | EN: Gets the native input element that fired the event.
    const target = event.target as HTMLInputElement;
    // FR : Met à jour la valeur liée dans les deux sens. | EN: Updates the two-way bound value.
    this.value.set(target.value);
  }
} // FR : Fin de la classe InputField. | EN: End of the InputField class.
