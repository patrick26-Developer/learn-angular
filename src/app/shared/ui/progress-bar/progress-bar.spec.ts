// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant ProgressBar à tester. | EN: Imports the ProgressBar component under test.
import { ProgressBar } from './progress-bar';

// FR : Groupe de tests du composant ProgressBar. | EN: Test suite for the ProgressBar component.
describe('ProgressBar', () => {
  // FR : Référence à l'enveloppe de test de la barre. | EN: Reference to the bar test fixture.
  let fixture: ComponentFixture<ProgressBar>;

  // FR : Prépare une barre de progression neuve avant chaque test. | EN: Prepares a fresh progress bar before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant ProgressBar. | EN: Declares the ProgressBar component.
      imports: [ProgressBar],
    }).compileComponents(); // FR : Compile le template du composant. | EN: Compiles the component template.
    // FR : Crée une instance du composant. | EN: Creates an instance of the component.
    fixture = TestBed.createComponent(ProgressBar);
    // FR : Fournit la valeur de progression requise. | EN: Provides the required progress value.
    fixture.componentRef.setInput('value', 50);
    // FR : Fournit le libellé requis. | EN: Provides the required label.
    fixture.componentRef.setInput('label', 'Progression du parcours');
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie les attributs ARIA par défaut et la largeur remplie. | EN: Checks the default ARIA attributes and the fill width.
  it('should expose accessible progress attributes and a matching width', () => {
    // FR : Récupère la piste portant le rôle progressbar. | EN: Gets the track carrying the progressbar role.
    const bar = fixture.nativeElement.querySelector('[role="progressbar"]') as HTMLElement;
    // FR : Le rôle progressbar doit être présent. | EN: The progressbar role must be present.
    expect(bar).toBeTruthy();
    // FR : Le libellé accessible reprend le texte fourni. | EN: The accessible label uses the supplied text.
    expect(bar.getAttribute('aria-label')).toBe('Progression du parcours');
    // FR : Le minimum ARIA vaut 0. | EN: The ARIA minimum is 0.
    expect(bar.getAttribute('aria-valuemin')).toBe('0');
    // FR : Le maximum ARIA vaut 100 par défaut. | EN: The ARIA maximum is 100 by default.
    expect(bar.getAttribute('aria-valuemax')).toBe('100');
    // FR : La valeur courante vaut 50. | EN: The current value is 50.
    expect(bar.getAttribute('aria-valuenow')).toBe('50');
    // FR : Le texte vocal donne le pourcentage. | EN: The spoken text gives the percentage.
    expect(bar.getAttribute('aria-valuetext')).toBe('50 %');
    // FR : La barre interne est remplie à 50 %. | EN: The inner bar is filled to 50%.
    const fill = bar.firstElementChild as HTMLElement;
    // FR : La largeur calculée doit correspondre au pourcentage. | EN: The computed width must match the percentage.
    expect(fill.style.width).toBe('50%');
  });

  // FR : Vérifie que les valeurs hors bornes sont plafonnées. | EN: Checks that out-of-range values are clamped.
  it('should clamp values above the maximum and below zero', async () => {
    // FR : Récupère la piste et la barre interne. | EN: Gets the track and the inner bar.
    const bar = fixture.nativeElement.querySelector('[role="progressbar"]') as HTMLElement;
    // FR : Passe une valeur supérieure au maximum. | EN: Sets a value above the maximum.
    fixture.componentRef.setInput('value', 150);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : La valeur ARIA est plafonnée à 100. | EN: The ARIA value is clamped to 100.
    expect(bar.getAttribute('aria-valuenow')).toBe('100');
    // FR : La largeur est plafonnée à 100 %. | EN: The width is clamped to 100%.
    expect((bar.firstElementChild as HTMLElement).style.width).toBe('100%');
    // FR : Passe une valeur négative. | EN: Sets a negative value.
    fixture.componentRef.setInput('value', -10);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : La valeur ARIA est plancherée à 0. | EN: The ARIA value is floored to 0.
    expect(bar.getAttribute('aria-valuenow')).toBe('0');
    // FR : La largeur tombe à 0 %. | EN: The width drops to 0%.
    expect((bar.firstElementChild as HTMLElement).style.width).toBe('0%');
  });

  // FR : Vérifie un maximum personnalisé et le masquage optionnel du pourcentage. | EN: Checks a custom maximum and optional percentage hiding.
  it('should support a custom max and hide the value when requested', async () => {
    // FR : Passe un maximum de 20 et une valeur de 5. | EN: Sets a maximum of 20 and a value of 5.
    fixture.componentRef.setInput('max', 20);
    // FR : Fournit la nouvelle valeur. | EN: Provides the new value.
    fixture.componentRef.setInput('value', 5);
    // FR : Demande le masquage du pourcentage affiché. | EN: Requests hiding the displayed percentage.
    fixture.componentRef.setInput('showValue', false);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère la piste ARIA. | EN: Gets the ARIA track.
    const bar = fixture.nativeElement.querySelector('[role="progressbar"]') as HTMLElement;
    // FR : Le maximum ARIA reflète la valeur personnalisée. | EN: The ARIA maximum reflects the custom value.
    expect(bar.getAttribute('aria-valuemax')).toBe('20');
    // FR : La valeur courante reste 5. | EN: The current value stays 5.
    expect(bar.getAttribute('aria-valuenow')).toBe('5');
    // FR : Le texte vocal exprime 25 %. | EN: The spoken text expresses 25%.
    expect(bar.getAttribute('aria-valuetext')).toBe('25 %');
    // FR : Le pourcentage visible ne doit plus être rendu. | EN: The visible percentage must no longer be rendered.
    expect(fixture.nativeElement.querySelector('span[aria-hidden="true"]')).toBeNull();
  });
});
