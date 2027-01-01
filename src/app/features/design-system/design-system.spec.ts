// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le fournisseur de routeur pour les liens RouterLink. | EN: Imports the router provider for RouterLink links.
import { provideRouter } from '@angular/router';
// FR : Importe la galerie DesignSystem à tester. | EN: Imports the DesignSystem gallery under test.
import { DesignSystem } from './design-system';

// FR : Groupe de tests de la galerie DesignSystem. | EN: Test suite for the DesignSystem gallery.
describe('DesignSystem', () => {
  // FR : Référence à l'enveloppe de test de la galerie. | EN: Reference to the gallery test fixture.
  let fixture: ComponentFixture<DesignSystem>;

  // FR : Prépare une galerie neuve avec un routeur vide avant chaque test. | EN: Prepares a fresh gallery with an empty router before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec la galerie et le routeur. | EN: Configures the testing module with the gallery and the router.
    await TestBed.configureTestingModule({
      // FR : Déclare la page standalone à tester. | EN: Declares the standalone page under test.
      imports: [DesignSystem],
      // FR : Fournit un routeur minimal pour les directives RouterLink. | EN: Provides a minimal router for RouterLink directives.
      providers: [provideRouter([])],
    }).compileComponents(); // FR : Compile le template de la galerie. | EN: Compiles the gallery template.
    // FR : Crée une instance de la galerie. | EN: Creates an instance of the gallery.
    fixture = TestBed.createComponent(DesignSystem);
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie le titre unique de la galerie. | EN: Checks the single heading of the gallery.
  it('should render a single h1 for the gallery', () => {
    // FR : Récupère tous les titres h1 de la galerie. | EN: Gets all h1 headings of the gallery.
    const headings = fixture.nativeElement.querySelectorAll('h1') as NodeListOf<HTMLHeadingElement>;
    // FR : La galerie ne contient qu'un seul h1. | EN: The gallery contains only one h1.
    expect(headings).toHaveLength(1);
    // FR : Le titre est celui de la galerie. | EN: The heading is the gallery title.
    expect(headings[0].textContent).toContain('Galerie des composants');
  });

  // FR : Vérifie que tous les composants du kit UI sont présentés. | EN: Checks that every UI kit component is showcased.
  it('should showcase every UI kit component', () => {
    // FR : Récupère l'élément racine de la galerie. | EN: Gets the root element of the gallery.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Les boutons, alertes et badges doivent être présents. | EN: Buttons, alerts and badges must be present.
    expect(element.querySelectorAll('app-button').length).toBeGreaterThan(0);
    // FR : Les alertes des quatre variantes et la fermable doivent être présentes. | EN: Alerts for the four variants and the dismissible one must be present.
    expect(element.querySelectorAll('app-alert').length).toBe(5);
    // FR : Les badges doivent être présents. | EN: Badges must be present.
    expect(element.querySelectorAll('app-badge').length).toBeGreaterThan(0);
    // FR : Les avatars doivent être présents. | EN: Avatars must be present.
    expect(element.querySelectorAll('app-avatar').length).toBeGreaterThan(0);
    // FR : Les cartes statistiques doivent être présentes. | EN: Statistic cards must be present.
    expect(element.querySelectorAll('app-stat-card').length).toBe(4);
    // FR : Les barres de progression doivent être présentes. | EN: Progress bars must be present.
    expect(element.querySelectorAll('app-progress-bar').length).toBe(4);
    // FR : Les champs de formulaire doivent être présents. | EN: Form fields must be present.
    expect(element.querySelectorAll('app-input-field').length).toBeGreaterThan(0);
    // FR : Les champs mot de passe doivent être présents. | EN: Password fields must be present.
    expect(element.querySelectorAll('app-password-input').length).toBe(2);
    // FR : Les squelettes, l'état vide et le spinner doivent être présents. | EN: Skeletons, empty state and spinner must be present.
    expect(element.querySelectorAll('app-skeleton').length).toBeGreaterThan(0);
    // FR : L'état vide doit être présent. | EN: The empty state must be present.
    expect(element.querySelector('app-empty-state')).toBeTruthy();
    // FR : Le spinner doit être présent. | EN: The spinner must be present.
    expect(element.querySelector('app-spinner')).toBeTruthy();
  });

  // FR : Vérifie que l'alerte fermable peut être fermée puis réaffichée. | EN: Checks that the dismissible alert can be closed then shown again.
  it('should let the visitor dismiss then restore the demo alert', async () => {
    // FR : Récupère l'élément racine de la galerie. | EN: Gets the root element of the gallery.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Clique sur le bouton de fermeture de l'alerte. | EN: Clicks the alert close button.
    (element.querySelector('button[aria-label="Fermer l\'alerte"]') as HTMLButtonElement).click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Il ne reste que quatre alertes affichées. | EN: Only four alerts remain displayed.
    expect(element.querySelectorAll('app-alert').length).toBe(4);
    // FR : Le bouton de réaffichage apparaît. | EN: The restore button appears.
    const restoreButton = Array.from(element.querySelectorAll('app-button')).find((button) =>
      button.textContent?.includes('Réafficher l\'alerte fermable'),
    ) as HTMLElement | undefined;
    // FR : Le bouton de réaffichage doit exister. | EN: The restore button must exist.
    expect(restoreButton).toBeTruthy();
    // FR : Clique sur le bouton interne du composant Button pour réafficher l'alerte. | EN: Clicks the inner button of the Button component to show the alert again.
    restoreButton?.querySelector('button')?.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Les cinq alertes sont de nouveau présentes. | EN: All five alerts are present again.
    expect(element.querySelectorAll('app-alert').length).toBe(5);
  });

  // FR : Vérifie que le champ mot de passe interactif bascule en texte visible. | EN: Checks that the interactive password field toggles to visible text.
  it('should toggle the demo password visibility', async () => {
    // FR : Récupère l'input du champ mot de passe de démonstration par son id. | EN: Gets the input of the demo password field through its id.
    const input = fixture.nativeElement.querySelector('input#ds-password') as HTMLInputElement;
    // FR : Récupère le premier bouton œil du champ de démonstration. | EN: Gets the first eye button of the demo field.
    const eyeButton = fixture.nativeElement.querySelector('app-password-input button[fieldAction]') as HTMLButtonElement;
    // FR : Le premier champ mot de passe est masqué par défaut. | EN: The first password field is masked by default.
    expect(input.type).toBe('password');
    // FR : Le bouton œil est un bouton natif avec un libellé accessible. | EN: The eye button is a native button with an accessible label.
    expect(eyeButton.getAttribute('aria-label')).toBe('Afficher le mot de passe');
    // FR : Clique sur le bouton œil. | EN: Clicks the eye button.
    eyeButton.click();
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Le champ passe en texte visible. | EN: The field switches to visible text.
    expect(input.type).toBe('text');
    // FR : Le libellé accessible propose maintenant de masquer. | EN: The accessible label now offers to hide.
    expect(eyeButton.getAttribute('aria-label')).toBe('Masquer le mot de passe');
  });

  // FR : Vérifie la présence des liens vers les aperçus temporaires des layouts. | EN: Checks the links to the temporary layout previews.
  it('should link to the temporary layout previews', () => {
    // FR : Récupère l'élément racine de la galerie. | EN: Gets the root element of the gallery.
    const element = fixture.nativeElement as HTMLElement;
    // FR : Le lien vers l'aperçu AuthLayout doit exister. | EN: The link to the AuthLayout preview must exist.
    expect(element.querySelector('a[href="/design-system/preview/auth"]')).toBeTruthy();
    // FR : Le lien vers l'aperçu DashboardLayout doit exister. | EN: The link to the DashboardLayout preview must exist.
    expect(element.querySelector('a[href="/design-system/preview/dashboard"]')).toBeTruthy();
  });
});
