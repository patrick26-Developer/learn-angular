// FR : Importe le type Routes du routeur Angular. | EN: Imports the Routes type from the Angular router.
import { Routes } from '@angular/router';

// FR : Table de routage principale de l'application. | EN: Main routing table of the application.
export const routes: Routes = [
  // FR : Branche publique : layout commun puis pages enfants. | EN: Public branch: shared layout then child pages.
  {
    // FR : Préfixe vide : correspond à la racine et à toutes les URL publiques. | EN: Empty prefix: matches the root and all public URLs.
    path: '',
    // FR : Charge le layout public à la demande (lazy loading). | EN: Loads the public layout on demand (lazy loading).
    loadComponent: () =>
      import('./shared/layout/public-layout/public-layout').then((m) => m.PublicLayout),
    // FR : Routes enfants affichées dans le router-outlet du layout public. | EN: Child routes rendered inside the public layout router outlet.
    children: [
      // FR : Page d'accueil publique à la racine du site. | EN: Public home page at the site root.
      {
        // FR : Chemin vide pour la racine. | EN: Empty path for the root.
        path: '',
        // FR : Titre de l'onglet pour la page d'accueil. | EN: Browser tab title for the home page.
        title: 'Atelier Angular — Apprendre Angular 22 en construisant',
        // FR : Charge la landing page à la demande. | EN: Loads the landing page on demand.
        loadComponent: () => import('./features/home/home').then((m) => m.Home),
      },
      // FR : Route temporaire de connexion, remplacée par le vrai écran en Phase 3. | EN: Temporary login route, replaced by the real screen in Phase 3.
      {
        // FR : URL de connexion. | EN: Login URL.
        path: 'auth/login',
        // FR : Titre de l'onglet pour la connexion. | EN: Browser tab title for login.
        title: 'Connexion — Atelier Angular',
        // FR : Charge la page provisoire en attendant la Phase 3. | EN: Loads the temporary page while waiting for Phase 3.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques liées aux inputs via withComponentInputBinding. | EN: Static data bound to inputs via withComponentInputBinding.
        data: { pageTitle: 'Connexion', phase: 'Phase 3' },
      },
      // FR : Route temporaire d'inscription, remplacée par le vrai écran en Phase 3. | EN: Temporary sign-up route, replaced by the real screen in Phase 3.
      {
        // FR : URL de création de compte. | EN: Account creation URL.
        path: 'auth/register',
        // FR : Titre de l'onglet pour l'inscription. | EN: Browser tab title for sign-up.
        title: 'Créer un compte — Atelier Angular',
        // FR : Charge la page provisoire en attendant la Phase 3. | EN: Loads the temporary page while waiting for Phase 3.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques liées aux inputs via withComponentInputBinding. | EN: Static data bound to inputs via withComponentInputBinding.
        data: { pageTitle: 'Créer un compte', phase: 'Phase 3' },
      },
      // FR : Galerie publique du design system, accessible depuis le footer. | EN: Public design system gallery, reachable from the footer.
      {
        // FR : URL de la galerie des composants. | EN: Component gallery URL.
        path: 'design-system',
        // FR : Titre de l'onglet pour la galerie. | EN: Browser tab title for the gallery.
        title: 'Design system — Atelier Angular',
        // FR : Charge la galerie à la demande. | EN: Loads the gallery on demand.
        loadComponent: () =>
          import('./features/design-system/design-system').then((m) => m.DesignSystem),
      },
    ],
  },
  // FR : Aperçu temporaire de AuthLayout (Phase 2), à retirer quand les pages d'authentification arriveront en Phase 3. | EN: Temporary AuthLayout preview (Phase 2), to remove when authentication pages arrive in Phase 3.
  {
    // FR : URL de prévisualisation du layout d'authentification. | EN: Authentication layout preview URL.
    path: 'design-system/preview/auth',
    // FR : Titre de l'onglet pour l'aperçu. | EN: Browser tab title for the preview.
    title: 'Aperçu AuthLayout — Atelier Angular',
    // FR : Charge AuthLayout comme coquille de l'aperçu. | EN: Loads AuthLayout as the preview shell.
    loadComponent: () =>
      import('./shared/layout/auth-layout/auth-layout').then((m) => m.AuthLayout),
    // FR : Enfant provisoire rendu dans le router-outlet du layout. | EN: Temporary child rendered inside the layout router outlet.
    children: [
      // FR : Chemin vide pour afficher l'enfant à l'URL exacte de l'aperçu. | EN: Empty path to display the child at the exact preview URL.
      {
        // FR : Chemin vide de l'enfant. | EN: Empty child path.
        path: '',
        // FR : Charge la page provisoire. | EN: Loads the temporary page.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques affichées dans la zone formulaire. | EN: Static data displayed inside the form area.
        data: { pageTitle: 'Aperçu AuthLayout', phase: 'Phase 3' },
      },
    ],
  },
  // FR : Aperçu temporaire de DashboardLayout (Phase 2), à retirer quand le tableau de bord arrivera en Phase 3. | EN: Temporary DashboardLayout preview (Phase 2), to remove when the dashboard arrives in Phase 3.
  {
    // FR : URL de prévisualisation du layout du tableau de bord. | EN: Dashboard layout preview URL.
    path: 'design-system/preview/dashboard',
    // FR : Titre de l'onglet pour l'aperçu. | EN: Browser tab title for the preview.
    title: 'Aperçu DashboardLayout — Atelier Angular',
    // FR : Charge DashboardLayout comme coquille de l'aperçu. | EN: Loads DashboardLayout as the preview shell.
    loadComponent: () =>
      import('./shared/layout/dashboard-layout/dashboard-layout').then((m) => m.DashboardLayout),
    // FR : Enfants provisoires correspondant aux trois destinations de la navigation. | EN: Temporary children matching the three navigation destinations.
    children: [
      // FR : Redirection de l'URL d'aperçu vers la vue d'ensemble. | EN: Redirects the preview URL to the overview.
      {
        // FR : Chemin vide de l'aperçu. | EN: Empty preview path.
        path: '',
        // FR : Correspondance complète requise pour une redirection vide. | EN: Full match required for an empty redirect.
        pathMatch: 'full',
        // FR : Redirige vers l'enfant overview. | EN: Redirects to the overview child.
        redirectTo: 'overview',
      },
      // FR : Aperçu de la destination Vue d'ensemble. | EN: Preview of the Overview destination.
      {
        // FR : Chemin relatif overview. | EN: Relative overview path.
        path: 'overview',
        // FR : Titre de l'onglet pour cet aperçu. | EN: Browser tab title for this preview.
        title: 'Vue d’ensemble — Aperçu — Atelier Angular',
        // FR : Charge la page provisoire. | EN: Loads the temporary page.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques de l'aperçu. | EN: Static preview data.
        data: { pageTitle: 'Vue d’ensemble', phase: 'Phase 3' },
      },
      // FR : Aperçu de la destination Profil. | EN: Preview of the Profile destination.
      {
        // FR : Chemin relatif profile. | EN: Relative profile path.
        path: 'profile',
        // FR : Titre de l'onglet pour cet aperçu. | EN: Browser tab title for this preview.
        title: 'Profil — Aperçu — Atelier Angular',
        // FR : Charge la page provisoire. | EN: Loads the temporary page.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques de l'aperçu. | EN: Static preview data.
        data: { pageTitle: 'Profil', phase: 'Phase 3' },
      },
      // FR : Aperçu de la destination Paramètres. | EN: Preview of the Settings destination.
      {
        // FR : Chemin relatif settings. | EN: Relative settings path.
        path: 'settings',
        // FR : Titre de l'onglet pour cet aperçu. | EN: Browser tab title for this preview.
        title: 'Paramètres — Aperçu — Atelier Angular',
        // FR : Charge la page provisoire. | EN: Loads the temporary page.
        loadComponent: () =>
          import('./features/coming-soon/coming-soon').then((m) => m.ComingSoon),
        // FR : Données statiques de l'aperçu. | EN: Static preview data.
        data: { pageTitle: 'Paramètres', phase: 'Phase 3' },
      },
    ],
  },
  // FR : Route wildcard 404, toujours placée en dernier pour capturer toute URL inconnue. | EN: 404 wildcard route, always placed last to catch any unknown URL.
  {
    // FR : Double étoile : correspond à toute URL non reconnue. | EN: Double star: matches any unrecognized URL.
    path: '**',
    // FR : Titre de l'onglet pour la page introuvable. | EN: Browser tab title for the not found page.
    title: 'Page introuvable — Atelier Angular',
    // FR : Charge la page 404 autonome à la demande. | EN: Loads the standalone 404 page on demand.
    loadComponent: () => import('./features/not-found/not-found').then((m) => m.NotFound),
  },
];
