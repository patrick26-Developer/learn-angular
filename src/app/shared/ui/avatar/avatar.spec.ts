// FR : Importe les utilitaires de test Angular. | EN: Imports Angular testing utilities.
import { ComponentFixture, TestBed } from '@angular/core/testing';
// FR : Importe le composant Avatar à tester. | EN: Imports the Avatar component under test.
import { Avatar } from './avatar';

// FR : Groupe de tests du composant Avatar. | EN: Test suite for the Avatar component.
describe('Avatar', () => {
  // FR : Référence à l'enveloppe de test de l'avatar. | EN: Reference to the avatar test fixture.
  let fixture: ComponentFixture<Avatar>;

  // FR : Prépare un avatar avec un nom avant chaque test. | EN: Prepares an avatar with a name before each test.
  beforeEach(async () => {
    // FR : Configure le module de test avec le composant standalone. | EN: Configures the testing module with the standalone component.
    await TestBed.configureTestingModule({
      // FR : Déclare le composant Avatar. | EN: Declares the Avatar component.
      imports: [Avatar],
    }).compileComponents(); // FR : Compile le template de l'avatar. | EN: Compiles the avatar template.
    // FR : Crée une instance de l'avatar. | EN: Creates an instance of the avatar.
    fixture = TestBed.createComponent(Avatar);
    // FR : Fournit le nom requis pour le calcul des initiales. | EN: Provides the required name for initials computation.
    fixture.componentRef.setInput('name', 'Camille Martin');
    // FR : Attend le rendu initial en mode zoneless. | EN: Waits for the initial render in zoneless mode.
    await fixture.whenStable();
  });

  // FR : Vérifie les initiales et le libellé accessible par défaut. | EN: Checks initials and the default accessible label.
  it('should render initials with an accessible image role', () => {
    // FR : Récupère le conteneur visuel de l'avatar. | EN: Gets the visual container of the avatar.
    const avatar = fixture.nativeElement.querySelector('span[role="img"]') as HTMLElement;
    // FR : Le rôle img doit être présent pour les lecteurs d'écran. | EN: The img role must be present for screen readers.
    expect(avatar).toBeTruthy();
    // FR : Le libellé accessible doit reprendre le nom complet. | EN: The accessible label must use the full name.
    expect(avatar.getAttribute('aria-label')).toBe('Camille Martin');
    // FR : Les initiales doivent être CM. | EN: The initials must be CM.
    expect(avatar.textContent?.trim()).toBe('CM');
  });

  // FR : Vérifie qu'un avatar décoratif est masqué aux technologies d'assistance. | EN: Checks that a decorative avatar is hidden from assistive technologies.
  it('should hide a decorative avatar from assistive technologies', async () => {
    // FR : Active le mode décoratif. | EN: Enables the decorative mode.
    fixture.componentRef.setInput('decorative', true);
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère le conteneur visuel de l'avatar. | EN: Gets the visual container of the avatar.
    const avatar = fixture.nativeElement.querySelector('span') as HTMLElement;
    // FR : aria-hidden doit être défini à true. | EN: aria-hidden must be set to true.
    expect(avatar.getAttribute('aria-hidden')).toBe('true');
    // FR : Le rôle img ne doit plus être exposé. | EN: The img role must no longer be exposed.
    expect(avatar.getAttribute('role')).toBeNull();
  });

  // FR : Vérifie le rendu d'une image et la classe de taille demandée. | EN: Checks image rendering and the requested size class.
  it('should render an image with the requested size', async () => {
    // FR : Fournit une URL d'image et choisit la grande taille. | EN: Provides an image URL and chooses the large size.
    fixture.componentRef.setInput('imageSrc', 'https://example.test/avatar.png');
    // FR : Choisit la taille lg. | EN: Chooses the lg size.
    fixture.componentRef.setInput('size', 'lg');
    // FR : Attend la mise à jour du rendu. | EN: Waits for the render update.
    await fixture.whenStable();
    // FR : Récupère l'image affichée. | EN: Gets the displayed image.
    const image = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    // FR : L'image doit exister et rester décorative (alt vide). | EN: The image must exist and remain decorative (empty alt).
    expect(image).toBeTruthy();
    // FR : Le libellé est porté par le conteneur, l'image a donc un alt vide. | EN: The label is carried by the container, so the image has an empty alt.
    expect(image.getAttribute('alt')).toBe('');
    // FR : La grande taille applique la classe size-12. | EN: The large size applies the size-12 class.
    expect((fixture.nativeElement.querySelector('span') as HTMLElement).classList.contains('size-12')).toBe(true);
  });
});
