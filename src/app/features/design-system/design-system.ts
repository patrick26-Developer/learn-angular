// FR : Importe OnPush, Component et signal depuis Angular. | EN: Imports OnPush, Component and signal from Angular.
import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
// FR : Importe la directive RouterLink pour les liens d'aperçu et d'action. | EN: Imports the RouterLink directive for preview and action links.
import { RouterLink } from '@angular/router';
// FR : Importe l'alerte contextuelle du kit UI. | EN: Imports the contextual alert from the UI kit.
import { Alert } from '../../shared/ui/alert/alert';
// FR : Importe l'avatar du kit UI. | EN: Imports the avatar from the UI kit.
import { Avatar } from '../../shared/ui/avatar/avatar';
// FR : Importe le badge d'état du kit UI. | EN: Imports the status badge from the UI kit.
import { Badge } from '../../shared/ui/badge/badge';
// FR : Importe le bouton du kit UI. | EN: Imports the button from the UI kit.
import { Button } from '../../shared/ui/button/button';
// FR : Importe la carte conteneur du kit UI. | EN: Imports the card container from the UI kit.
import { Card } from '../../shared/ui/card/card';
// FR : Importe l'état vide du kit UI. | EN: Imports the empty state from the UI kit.
import { EmptyState } from '../../shared/ui/empty-state/empty-state';
// FR : Importe le champ de formulaire du kit UI. | EN: Imports the form field from the UI kit.
import { InputField } from '../../shared/ui/input-field/input-field';
// FR : Importe le champ mot de passe du kit UI. | EN: Imports the password field from the UI kit.
import { PasswordInput } from '../../shared/ui/password-input/password-input';
// FR : Importe la barre de progression du kit UI. | EN: Imports the progress bar from the UI kit.
import { ProgressBar } from '../../shared/ui/progress-bar/progress-bar';
// FR : Importe le squelette de chargement du kit UI. | EN: Imports the loading skeleton from the UI kit.
import { Skeleton } from '../../shared/ui/skeleton/skeleton';
// FR : Importe le spinner de chargement du kit UI. | EN: Imports the loading spinner from the UI kit.
import { Spinner } from '../../shared/ui/spinner/spinner';
// FR : Importe la carte statistique du kit UI. | EN: Imports the statistic card from the UI kit.
import { StatCard } from '../../shared/ui/stat-card/stat-card';

// FR : Déclare la page DesignSystem, galerie interactive de tous les composants du kit UI. | EN: Declares the DesignSystem page, interactive gallery of all UI kit components.
@Component({
  // FR : Balise HTML personnalisée de la galerie. | EN: Custom HTML tag of the gallery.
  selector: 'app-design-system',
  // FR : Composants et directives importés par cette page standalone. | EN: Components and directives imported by this standalone page.
  imports: [
    RouterLink,
    Alert,
    Avatar,
    Badge,
    Button,
    Card,
    EmptyState,
    InputField,
    PasswordInput,
    ProgressBar,
    Skeleton,
    Spinner,
    StatCard,
  ],
  // FR : Template HTML de la galerie. | EN: Gallery HTML template.
  templateUrl: './design-system.html',
  // FR : Active la détection de changements OnPush. | EN: Enables OnPush change detection.
  changeDetection: ChangeDetectionStrategy.OnPush,
}) // FR : Fin de la configuration du composant. | EN: End of the component configuration.
// FR : Classe de la galerie : uniquement l'état local des démonstrations interactives. | EN: Gallery class: only local state for interactive demos.
export class DesignSystem {
  // FR : Visibilité de l'alerte fermable de démonstration. | EN: Visibility of the dismissible demo alert.
  protected readonly alertVisible = signal(true);
  // FR : Valeur saisie dans le champ mot de passe interactif. | EN: Value typed in the interactive password field.
  protected readonly demoPassword = signal('');
  // FR : Valeur saisie dans le champ e-mail interactif. | EN: Value typed in the interactive email field.
  protected readonly demoEmail = signal('');
  // FR : Tracé SVG de l'icône décorative de l'état vide. | EN: SVG path of the decorative empty state icon.
  protected readonly emptyStateIconPath = 'M4 4h16v16H4zM8 10h8M8 14h5';
  // FR : Tracé SVG de l'icône modules. | EN: SVG path of the modules icon.
  protected readonly modulesIconPath = 'M4 5h16v14H4zM4 9h16M9 9v10';
  // FR : Tracé SVG de l'icône leçons terminées. | EN: SVG path of the completed lessons icon.
  protected readonly lessonsIconPath = 'M5 12l5 5L20 7';
  // FR : Tracé SVG de l'icône temps d'apprentissage. | EN: SVG path of the learning time icon.
  protected readonly minutesIconPath = 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM12 6v6l4 2';
  // FR : Tracé SVG de l'icône de série. | EN: SVG path of the streak icon.
  protected readonly streakIconPath =
    'M12 2c1.5 3-1 4.5-1 7a3 3 0 0 0 6 0c0-1 0-2-.5-3 2.5 1.5 4.5 4.5 4.5 8a9 9 0 0 1-18 0c0-4 3-8 9-12z';

  // FR : Réaffiche l'alerte fermable de démonstration. | EN: Shows the dismissible demo alert again.
  protected showAlert(): void {
    // FR : Passe l'alerte à l'état visible. | EN: Switches the alert to the visible state.
    this.alertVisible.set(true);
  }

  // FR : Masque l'alerte fermable quand l'utilisateur clique sur sa croix. | EN: Hides the dismissible alert when the user clicks its cross.
  protected hideAlert(): void {
    // FR : Passe l'alerte à l'état masqué. | EN: Switches the alert to the hidden state.
    this.alertVisible.set(false);
  }
} // FR : Fin de la classe DesignSystem. | EN: End of the DesignSystem class.
