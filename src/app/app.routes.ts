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
    ],
  },
];
