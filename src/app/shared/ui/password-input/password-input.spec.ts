// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant PasswordInput à tester. | EN: Imports the PasswordInput component under test.
import { PasswordInput } from './password-input';

// FR : Groupe de tests du composant PasswordInput. | EN: Test suite for the PasswordInput component.
describe('PasswordInput', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: PasswordInput;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<PasswordInput>;

  // FR : Prépare un champ mot de passe neuf avant chaque test. | EN: Prepares a fresh password field before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant PasswordInput. | EN: Declares the PasswordInput component.
      imports: [PasswordInput],
    }).compileComponents(); // FR : Compile le template du composant. | EN: Compiles the component template.
    // FR : Crée une instance du composant. | EN: Creates an instance of the component.
    fixture = TestBed.createComponent(PasswordInput);
    // FR : Récupère la classe TypeScript du composant. | EN: Gets the TypeScript class of the component.
    component = fixture.componentInstance;
    // FR : Fournit l'identifiant requis. | EN: Provides the required id.
    fixture.componentRef.setInput('id', 'password');
    // FR : Fournit le libellé requis. | EN: Provides the required label.
    fixture.componentRef.setInput('label', 'Mot de passe');
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie le rendu masqué par défaut et le bouton œil accessible. | EN: Checks the masked render by default and the accessible eye button.
  it('should render a password input with an accessible toggle button', () => {
    // FR : Récupère l'input natif rendu par InputField. | EN: Gets the native input rendered by InputField.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Récupère le bouton œil. | EN: Gets the eye button.
    const toggle = fixture.nativeElement.querySelector('button[fieldAction]') as HTMLButtonElement;
    // FR : Le champ doit être masqué par défaut. | EN: The field must be masked by default.
    expect(input.type).toBe('password');
    // FR : Le bouton œil doit être un vrai bouton non soumis. | EN: The eye button must be a real non-submitting button.
    expect(toggle.type).toBe('button');
    // FR : Le libellé accessible décrit l'action d'affichage. | EN: The accessible label describes the show action.
    expect(toggle.getAttribute('aria-label')).toBe('Afficher le mot de passe');
    // FR : aria-pressed reflète l'état non pressé. | EN: aria-pressed reflects the unpressed state.
    expect(toggle.getAttribute('aria-pressed')).toBe('false');
  });

  // FR : Vérifie que la bascule change le type, le libellé et conserve le focus. | EN: Checks that the toggle changes type and label while keeping focus.
  it('should toggle visibility and keep focus on the button', async () => {
    // FR : Récupère l'input natif. | EN: Gets the native input.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Récupère le bouton œil. | EN: Gets the eye button.
    const toggle = fixture.nativeElement.querySelector('button[fieldAction]') as HTMLButtonElement;
    // FR : Donne le focus au bouton œil comme le ferait un clavier. | EN: Focuses the eye button as a keyboard would.
    toggle.focus();
    // FR : Clique sur le bouton œil. | EN: Clicks the eye button.
    toggle.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Le champ passe en texte visible. | EN: The field switches to visible text.
    expect(input.type).toBe('text');
    // FR : Le libellé accessible propose maintenant de masquer. | EN: The accessible label now offers to hide.
    expect(toggle.getAttribute('aria-label')).toBe('Masquer le mot de passe');
    // FR : aria-pressed passe à true. | EN: aria-pressed switches to true.
    expect(toggle.getAttribute('aria-pressed')).toBe('true');
    // FR : Le focus reste sur le bouton œil après la bascule. | EN: Focus stays on the eye button after toggling.
    expect(document.activeElement).toBe(toggle);
    // FR : Un second clic remasque le mot de passe. | EN: A second click masks the password again.
    toggle.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Le champ redevient de type password. | EN: The field becomes type password again.
    expect(input.type).toBe('password');
  });

  // FR : Vérifie la saisie du modèle et la propagation de l'erreur. | EN: Checks model typing and error propagation.
  it('should update its model and forward the error state', async () => {
    // FR : Fournit un message d'erreur. | EN: Provides an error message.
    fixture.componentRef.setInput('error', 'Mot de passe trop court');
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère l'input natif. | EN: Gets the native input.
    const input = fixture.nativeElement.querySelector('input') as HTMLInputElement;
    // FR : Simule la saisie d'un mot de passe. | EN: Simulates typing a password.
    input.value = 'motdepasse1';
    // FR : Déclenche l'événement input natif. | EN: Dispatches the native input event.
    input.dispatchEvent(new Event('input'));
    // FR : Attend la propagation vers le modèle. | EN: Waits for propagation to the model.
    await fixture.whenStable();
    // FR : La valeur du modèle doit refléter la saisie. | EN: The model value must reflect the typed text.
    expect(component.value()).toBe('motdepasse1');
    // FR : L'état d'erreur est relayé à l'input. | EN: The error state is forwarded to the input.
    expect(input.getAttribute('aria-invalid')).toBe('true');
    // FR : Le message d'erreur est rendu avec le rôle alert. | EN: The error message is rendered with the alert role.
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Mot de passe trop court');
  });
});
