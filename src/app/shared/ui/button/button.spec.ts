// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Button à tester. | EN: Imports the Button component under test.
import { Button } from './button';

// FR : Groupe de tests du composant Button. | EN: Test suite for the Button component.
describe('Button', () => {
  // FR : Référence au composant créé pour chaque test. | EN: Reference to the component created for each test.
  let component: Button;
  // FR : Référence à l'enveloppe de test du composant. | EN: Reference to the component test fixture.
  let fixture: ComponentFixture<Button>;

  // FR : Prépare un bouton neuf avant chaque test. | EN: Prepares a fresh button before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant Button. | EN: Declares the Button component.
      imports: [Button],
    }).compileComponents(); // FR : Compile le template du composant. | EN: Compiles the component template.
    // FR : Crée une instance du composant. | EN: Creates an instance of the component.
    fixture = TestBed.createComponent(Button);
    // FR : Récupère la classe TypeScript du composant. | EN: Gets the TypeScript class of the component.
    component = fixture.componentInstance;
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie que le composant peut être instancié. | EN: Checks that the component can be instantiated.
  it('should create', () => {
    // FR : Le composant doit exister. | EN: The component must exist.
    expect(component).toBeTruthy();
  });

  // FR : Vérifie le rendu par défaut : bouton natif de type button et variante primaire. | EN: Checks the default render: native button of type button and primary variant.
  it('should render a native button with the primary variant by default', () => {
    // FR : Récupère l'élément bouton natif dans le DOM. | EN: Gets the native button element from the DOM.
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    // FR : Le bouton natif doit exister. | EN: The native button must exist.
    expect(button).toBeTruthy();
    // FR : Le type par défaut doit être button pour éviter une soumission involontaire. | EN: The default type must be button to avoid accidental submission.
    expect(button.type).toBe('button');
    // FR : La variante primaire applique le fond de marque. | EN: The primary variant applies the brand background.
    expect(button.classList.contains('bg-primary')).toBe(true);
  });

  // FR : Vérifie que la variante ghost applique bien ses classes. | EN: Checks that the ghost variant applies its classes.
  it('should apply ghost variant classes', async () => {
    // FR : Change la variante en ghost. | EN: Switches the variant to ghost.
    fixture.componentRef.setInput('variant', 'ghost');
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère le bouton natif après mise à jour. | EN: Gets the native button after the update.
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    // FR : Le fond doit être transparent pour la variante ghost. | EN: The background must be transparent for the ghost variant.
    expect(button.classList.contains('bg-transparent')).toBe(true);
    // FR : La couleur primaire ne doit plus être présente. | EN: The primary background must no longer be present.
    expect(button.classList.contains('bg-primary')).toBe(false);
  });

  // FR : Vérifie l'état de chargement : désactivé, aria-busy et spinner décoratif. | EN: Checks the loading state: disabled, aria-busy and decorative spinner.
  it('should disable the button and show a spinner while loading', async () => {
    // FR : Active l'état de chargement. | EN: Enables the loading state.
    fixture.componentRef.setInput('loading', true);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère le bouton natif. | EN: Gets the native button.
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    // FR : Le bouton doit être désactivé pendant le chargement. | EN: The button must be disabled while loading.
    expect(button.disabled).toBe(true);
    // FR : aria-busy doit annoncer l'état de chargement. | EN: aria-busy must announce the loading state.
    expect(button.getAttribute('aria-busy')).toBe('true');
    // FR : Un spinner doit être rendu dans le bouton. | EN: A spinner must be rendered inside the button.
    const spinner = fixture.nativeElement.querySelector('app-spinner') as HTMLElement;
    // FR : Le spinner doit exister. | EN: The spinner must exist.
    expect(spinner).toBeTruthy();
    // FR : Le spinner est masqué aux lecteurs d'écran car le bouton porte déjà aria-busy. | EN: The spinner is hidden from screen readers because the button already carries aria-busy.
    expect(spinner.getAttribute('aria-hidden')).toBe('true');
  });

  // FR : Vérifie qu'un bouton désactivé n'expose pas aria-busy. | EN: Checks that a disabled button does not expose aria-busy.
  it('should disable the button when disabled is true', async () => {
    // FR : Désactive explicitement le bouton. | EN: Explicitly disables the button.
    fixture.componentRef.setInput('disabled', true);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère le bouton natif. | EN: Gets the native button.
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    // FR : L'attribut disabled natif doit être présent. | EN: The native disabled attribute must be present.
    expect(button.disabled).toBe(true);
    // FR : aria-busy ne doit pas être défini sans chargement. | EN: aria-busy must not be set without loading.
    expect(button.getAttribute('aria-busy')).toBeNull();
  });

  // FR : Vérifie la personnalisation du type et de la pleine largeur. | EN: Checks custom type and full-width behavior.
  it('should support submit type and full width', async () => {
    // FR : Passe le bouton en type submit pour les formulaires. | EN: Switches the button to submit type for forms.
    fixture.componentRef.setInput('type', 'submit');
    // FR : Active la pleine largeur. | EN: Enables full width.
    fixture.componentRef.setInput('fullWidth', true);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère le bouton natif. | EN: Gets the native button.
    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    // FR : Le type natif doit être submit. | EN: The native type must be submit.
    expect(button.type).toBe('submit');
    // FR : Le bouton doit occuper toute la largeur. | EN: The button must span full width.
    expect(button.classList.contains('w-full')).toBe(true);
    // FR : L'élément hôte doit aussi occuper toute la largeur. | EN: The host element must also span full width.
    expect(fixture.nativeElement.classList.contains('w-full')).toBe(true);
  });
});
