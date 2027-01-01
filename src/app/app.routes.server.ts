// FR : Importe les modes de rendu serveur et le type de route serveur. | EN: Imports server render modes and the server route type.
import { RenderMode, ServerRoute } from '@angular/ssr';

// FR : Routes serveur : les pages statiques connues sont pré-rendues au build, le reste est rendu en SSR avec un statut 404. | EN: Server routes: known static pages are prerendered at build time, the rest is SSR-rendered with a 404 status.
export const serverRoutes: ServerRoute[] = [
  // FR : Accueil public pré-rendu au build pour la vitesse et le SEO. | EN: Public home prerendered at build time for speed and SEO.
  {
    // FR : URL racine de l'application. | EN: Root URL of the application.
    path: '',
    // FR : Mode pré-rendu : HTML généré une fois au build. | EN: Prerender mode: HTML generated once at build time.
    renderMode: RenderMode.Prerender,
  },
  // FR : Page provisoire de connexion, encore statique en Phase 2. | EN: Temporary login page, still static in Phase 2.
  {
    // FR : URL de connexion publique. | EN: Public login URL.
    path: 'auth/login',
    // FR : Mode pré-rendu le temps que la page soit statique. | EN: Prerender mode while the page remains static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Page provisoire d'inscription, encore statique en Phase 2. | EN: Temporary sign-up page, still static in Phase 2.
  {
    // FR : URL d'inscription publique. | EN: Public sign-up URL.
    path: 'auth/register',
    // FR : Mode pré-rendu le temps que la page soit statique. | EN: Prerender mode while the page remains static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Galerie publique du design system, entièrement statique. | EN: Public design system gallery, fully static.
  {
    // FR : URL de la galerie des composants. | EN: Component gallery URL.
    path: 'design-system',
    // FR : Mode pré-rendu pour servir la galerie directement en HTML. | EN: Prerender mode to serve the gallery directly as HTML.
    renderMode: RenderMode.Prerender,
  },
  // FR : Aperçu temporaire de AuthLayout en Phase 2. | EN: Temporary AuthLayout preview in Phase 2.
  {
    // FR : URL de prévisualisation du layout d'authentification. | EN: Authentication layout preview URL.
    path: 'design-system/preview/auth',
    // FR : Mode pré-rendu car la page provisoire est statique. | EN: Prerender mode because the temporary page is static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Redirection de l'aperçu du tableau de bord vers sa vue d'ensemble. | EN: Redirect from the dashboard preview to its overview.
  {
    // FR : URL de prévisualisation sans suffixe, redirigée vers overview. | EN: Suffix-less preview URL, redirected to overview.
    path: 'design-system/preview/dashboard',
    // FR : Mode pré-rendu pour traiter la redirection côté serveur sans statut 404. | EN: Prerender mode to handle the redirect server-side without a 404 status.
    renderMode: RenderMode.Prerender,
  },
  // FR : Aperçu temporaire de la vue d'ensemble du tableau de bord. | EN: Temporary dashboard overview preview.
  {
    // FR : URL de l'aperçu Vue d'ensemble. | EN: Overview preview URL.
    path: 'design-system/preview/dashboard/overview',
    // FR : Mode pré-rendu car la page provisoire est statique. | EN: Prerender mode because the temporary page is static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Aperçu temporaire de la page Profil du tableau de bord. | EN: Temporary dashboard Profile page preview.
  {
    // FR : URL de l'aperçu Profil. | EN: Profile preview URL.
    path: 'design-system/preview/dashboard/profile',
    // FR : Mode pré-rendu car la page provisoire est statique. | EN: Prerender mode because the temporary page is static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Aperçu temporaire de la page Paramètres du tableau de bord. | EN: Temporary dashboard Settings page preview.
  {
    // FR : URL de l'aperçu Paramètres. | EN: Settings preview URL.
    path: 'design-system/preview/dashboard/settings',
    // FR : Mode pré-rendu car la page provisoire est statique. | EN: Prerender mode because the temporary page is static.
    renderMode: RenderMode.Prerender,
  },
  // FR : Toute URL inconnue est rendue côté serveur avec la page 404 et le statut HTTP 404. | EN: Any unknown URL is server-rendered with the 404 page and HTTP status 404.
  {
    // FR : Double étoile : capture toutes les URL non pré-rendues ci-dessus. | EN: Double star: catches every URL not prerendered above.
    path: '**',
    // FR : Mode serveur : Angular rend le composant NotFound à la demande. | EN: Server mode: Angular renders the NotFound component on demand.
    renderMode: RenderMode.Server,
    // FR : Statut HTTP 404 pour que les robots et navigateurs comprennent l'absence de page. | EN: HTTP 404 status so crawlers and browsers understand the missing page.
    status: 404,
  },
];
