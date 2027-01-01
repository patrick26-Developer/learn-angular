// FR : Importe OnPush, Component et signal pour créer un composant hôte de test. | EN: Imports OnPush, Component and signal to create a test host component.
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant InputField à tester. | EN: Imports the InputField component under test.
import { InputField } from './input-field';

// FR : Composant hôte qui projette une action à droite du champ. | EN: Host component projecting an action on the right of the field.
@Component({
  // FR : Directives importées par cet hôte de test. | EN: Directives imported by this test host.
  imports: [InputField],
  // FR : Template de test avec un champ complet et un bouton d'action projeté. | EN: Test template with a complete field and a projected action button.
  template: `
    <!-- FR : Champ de test avec label, aide, erreur, type et action projetée. | EN: Test field with label, hint, error, type and projected action. -->
    <app-input-field id="email" label="Adresse e-mail" type="email" autocomplete="email" hint="Format attendu : vous@exemple.fr" error="Adresse invalide" [required]="true" [(value)]="email">
      <!-- FR : Bouton d'action projeté dans le slot fieldAction. | EN: Action button projected into the fieldAction slot. -->
      <button fieldAction type="button">Effacer</button>
    </app-input-field>
  `,
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de l'hôte. | EN: End of the host configuration.
class InputFieldHost {
  // FR : Signal de la valeur liée en deux sens avec le champ. | EN: Signal of the value two-way bound with the field.
  readonly email = signal('');
} // FR : Fin de la classe hôte. | EN: End of the host class.

// FR : Groupe de tests du composant InputField. | EN: Test suite for the InputField component.
describe('InputField', () => {
  // FR : Référence à l'enveloppe de test de l'hôte. | EN: Reference to the host test fixture.
  let fixture: ComponentFixture<InputFieldHost>;

  // FR : Prépare un hôte neuf avant chaque test. | EN: Prepares a fresh host before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec l'hôte standalone. | EN: Configures the testing module with the standalone host.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant hôte qui importe InputField. | EN: Declares the host component that imports InputField.
      imports: [InputFieldHost],
    }).compileComponents(); // FR : Compile le template de l'hôte. | EN: Compiles the host template.
    // FR : Crée une instance de l'hôte. | EN: Creates an instance of the host.
    fixture = TestBed.createComponent(InputFieldHost);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie le label relié à l'input, ses attributs et l'action projetée. | EN: Checks the label linked to the input, its attributes and the projected action.
  it('should link the label to the input and expose native attributes', () => {
    // FR : Récupère le label et l'input natifs. | EN: Gets the native label and input.
    const label = fixture.nativeElement.querySelector('label') as HTMLLabelElement;
    // FR : Récupère l'input natif du champ. | EN: Gets the native input of the field.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Le label et l'input doivent exister. | EN: The label and the input must exist.
    expect(label).toBeTruthy();
    // FR : L'input natif doit exister. | EN: The native input must exist.
    expect(input).toBeTruthy();
    // FR : L'attribut for du label doit cibler l'id de l'input. | EN: The label for attribute must target the input id.
    expect(label.htmlFor).toBe('email');
    // FR : L'input doit porter le même id. | EN: The input must carry the same id.
    expect(input.id).toBe('email');
    // FR : Le type email doit être appliqué. | EN: The email type must be applied.
    expect(input.type).toBe('email');
    // FR : L'autocomplétion email doit être transmise. | EN: The email autocomplete must be forwarded.
    expect(input.getAttribute('autocomplete')).toBe('email');
    // FR : Le champ obligatoire expose l'attribut required natif. | EN: The required field exposes the native required attribute.
    expect(input.required).toBe(true);
    // FR : Le bouton d'action projeté doit être rendu dans le champ. | EN: The projected action button must be rendered inside the field.
    expect(fixture.nativeElement.querySelector('app-input-field button[fieldAction]')).toBeTruthy();
  });

  // FR : Vérifie la description accessible et l'état d'erreur. | EN: Checks the accessible description and the error state.
  it('should describe the field with hint and error and flag it invalid', () => {
    // FR : Récupère l'input natif du champ. | EN: Gets the native input of the field.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : aria-describedby doit citer l'aide puis l'erreur. | EN: aria-describedby must reference the hint then the error.
    expect(input.getAttribute('aria-describedby')).toBe('email-hint email-error');
    // FR : aria-invalid doit signaler une erreur. | EN: aria-invalid must flag an error.
    expect(input.getAttribute('aria-invalid')).toBe('true');
    // FR : Le message d'erreur doit être annoncé avec le rôle alert. | EN: The error message must be announced with the alert role.
    expect(fixture.nativeElement.querySelector('#email-error[role="alert"]')?.textContent).toContain('Adresse invalide');
  });

  // FR : Vérifie la mise à jour du modèle quand l'utilisateur saisit du texte. | EN: Checks the model update when the user types text.
  it('should emit the typed value through its model', async () => {
    // FR : Récupère l'input natif du champ. | EN: Gets the native input of the field.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Simule la saisie d'une adresse e-mail. | EN: Simulates typing an email address.
    input.value = 'camille@exemple.fr';
    // FR : Déclenche l'événement input natif. | EN: Dispatches the native input event.
    input.dispatchEvent(new Event('input'));
    // FR : Attend la propagation vers le signal hôte. | EN: Waits for propagation to the host signal.
    await fixture.whenStable();
    // FR : La valeur de l'hôte doit refléter la saisie. | EN: The host value must reflect the typed text.
    expect(fixture.componentInstance.email()).toBe('camille@exemple.fr');
  });

  // FR : Vérifie l'absence d'erreur, d'aide et de aria-invalid sur un champ simple. | EN: Checks the absence of error, hint and aria-invalid on a plain field.
  it('should omit error, hint and aria-invalid by default', async () => {
    // FR : Crée directement le composant pour tester ses valeurs par défaut. | EN: Creates the component directly to test its default values.
    const fieldFixture = TestBed.createComponent(InputField);
    // FR : Fournit les entrées requises. | EN: Provides the required inputs.
    fieldFixture.componentRef.setInput('id', 'name');
    // FR : Fournit le libellé requis. | EN: Provides the required label.
    fieldFixture.componentRef.setInput('label', 'Nom');
    // FR : Attend le rendu. | EN: Waits for the render.
    await fieldFixture.whenStable();
    // FR : Récupère l'input natif. | EN: Gets the native input.
    const input = fieldFixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Sans aide ni erreur, aria-describedby doit être absent. | EN: Without hint or error, aria-describedby must be absent.
    expect(input.getAttribute('aria-describedby')).toBeNull();
    // FR : Sans erreur, aria-invalid doit être absent. | EN: Without error, aria-invalid must be absent.
    expect(input.getAttribute('aria-invalid')).toBeNull();
    // FR : Aucun message d'erreur ne doit être rendu. | EN: No error message must be rendered.
    expect(fieldFixture.nativeElement.querySelector('[role="alert"]')).toBeNull();
  });
});
