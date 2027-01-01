// FR : Importe OnPush et Component pour créer un composant hôte de test. | EN: Imports OnPush and Component to create a test host component.
import { ChangeDetectionStrategy, Component } from '@angular/core';
// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Badge à tester. | EN: Imports the Badge component under test.
import { Badge } from './badge';

// FR : Composant hôte qui projette un libellé dans Badge. | EN: Host component projecting a label into Badge.
@Component({
  // FR : Directives importées par cet hôte de test. | EN: Directives imported by this test host.
  imports: [Badge],
  // FR : Template de test avec un badge de succès et son point décoratif. | EN: Test template with a success badge and its decorative dot.
  template: `
    <!-- FR : Badge de test avec variante succès, point et texte projeté. | EN: Test badge with success variant, dot and projected text. -->
    <app-badge variant="success" [dot]="true">Terminé</app-badge>
  `,
  // FR : Active OnPush pour rester cohérent avec l'application. | EN: Enables OnPush to stay consistent with the application.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration de l'hôte. | EN: End of the host configuration.
class BadgeHost {} // FR : Aucun membre nécessaire pour ce test de projection. | EN: No members needed for this projection test.

// FR : Groupe de tests du composant Badge. | EN: Test suite for the Badge component.
describe('Badge', () => {
  // FR : Référence à l'enveloppe de test de l'hôte. | EN: Reference to the host test fixture.
  let fixture: ComponentFixture<BadgeHost>;

  // FR : Prépare un hôte neuf avant chaque test. | EN: Prepares a fresh host before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec l'hôte standalone. | EN: Configures the testing module with the standalone host.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant hôte qui importe Badge. | EN: Declares the host component that imports Badge.
      imports: [BadgeHost],
    }).compileComponents(); // FR : Compile le template de l'hôte. | EN: Compiles the host template.
    // FR : Crée une instance de l'hôte. | EN: Creates an instance of the host.
    fixture = TestBed.createComponent(BadgeHost);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie la variante succès et l'affichage du point décoratif. | EN: Checks the success variant and the display of the decorative dot.
  it('should apply the success variant and render a decorative dot', () => {
    // FR : Récupère l'élément visuel interne du badge. | EN: Gets the inner visual element of the badge.
    const badge = fixture.nativeElement.querySelector('app-badge span') as HTMLElement;
    // FR : La variante succès applique les classes vertes. | EN: The success variant applies the green classes.
    expect(badge.classList.contains('bg-emerald-100')).toBe(true);
    // FR : Le point décoratif doit être présent et masqué aux lecteurs d'écran. | EN: The decorative dot must be present and hidden from screen readers.
    expect(badge.querySelector('span[aria-hidden="true"]')).toBeTruthy();
  });

  // FR : Vérifie que le libellé projeté est bien affiché. | EN: Checks that the projected label is actually displayed.
  it('should project its label', () => {
    // FR : Récupère le texte affiché dans le badge. | EN: Gets the text displayed in the badge.
    const text = fixture.nativeElement.querySelector('app-badge')?.textContent ?? '';
    // FR : Le libellé projeté doit être présent. | EN: The projected label must be present.
    expect(text).toContain('Terminé');
  });

  // FR : Vérifie le rendu neutre par défaut sans point décoratif. | EN: Checks the default neutral render without a decorative dot.
  it('should render the neutral variant without a dot by default', async () => {
    // FR : Crée directement le composant Badge pour tester ses valeurs par défaut. | EN: Creates the Badge component directly to test its default values.
    const badgeFixture = TestBed.createComponent(Badge);
    // FR : Attend le rendu initial. | EN: Waits for the initial render.
    await badgeFixture.whenStable();
    // FR : Récupère l'élément visuel interne du badge. | EN: Gets the inner visual element of the badge.
    const badge = badgeFixture.nativeElement.querySelector('span') as HTMLElement;
    // FR : La variante neutre applique le fond secondaire. | EN: The neutral variant applies the muted background.
    expect(badge.classList.contains('bg-surface-muted')).toBe(true);
    // FR : Aucun point décoratif ne doit être rendu par défaut. | EN: No decorative dot must be rendered by default.
    expect(badge.querySelector('[aria-hidden="true"]')).toBeNull();
  });
});
