# 08 — Services, état & données mock

> 🎯 **Objectif** — Comprendre l'injection de dépendances (DI) Angular, concevoir des services avec signals, savoir quand utiliser `computed`, `linkedSignal`, `effect`, `resource` et RxJS, structurer une API simulée réaliste et SSR-safe (`localStorage`), modéliser les données du dashboard, et préparer la bascule future vers une vraie API HTTP.

---

## 1. L'injection de dépendances (DI)

### 1.1 L'idée

Un **service** est une classe qui fournit une fonctionnalité partagée : session, thème, accès aux données, notifications. Au lieu de l'instancier avec `new AuthService()`, un composant **demande** à Angular de lui fournir l'instance via `inject(AuthService)`. Angular gère la création, le partage (singleton par défaut avec `providedIn: 'root'`) et le remplacement (tests, mock → HTTP).

```ts
import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  // …
}
```

```ts
import { Component, inject } from '@angular/core';

@Component({ /* … */ })
export class ThemeToggle {
  private readonly theme = inject(ThemeService); // pas de constructor nécessaire
}
```

### 1.2 Pourquoi `inject()` plutôt que le constructeur ?

- Plus lisible, une ligne par dépendance.
- Utilisable dans les champs, les fonctions utilitaires exécutées dans un contexte d'injection, les **guards** et **intercepteurs fonctionnels**.
- Le style guide Angular le recommande pour le code neuf.

> ⚠️ `inject()` ne fonctionne que dans un **contexte d'injection** : constructeur, initialiseur de champ d'un composant/service/directive, factory d'un provider, guard/interceptor fonctionnel, ou `TestBed.runInInjectionContext(...)`. Pas dans une méthode appelée plus tard (`onClick`).

### 1.3 Fournisseurs : les 3 formes à connaître

```ts
// 1. Singleton racine (le cas normal)
@Injectable({ providedIn: 'root' })
export class ToastService {}

// 2. Classe fournie explicitement (ex. remplacer une interface)
providers: [{ provide: AuthApi, useClass: MockAuthApi }]

// 3. Valeur de test / configuration
providers: [{ provide: AuthApi, useValue: fakeAuthApi }]
```

Dans ce projet, `appConfig.providers` (niveau application) et `@Injectable({ providedIn: 'root' })` (niveau service) suffisent. On n'utilise **pas** `providers` dans les composants, sauf pour un cas local précis (et jamais pour un état partagé par accident).

### 1.4 Découplage : l'interface comme contrat

Pour pouvoir remplacer le mock par du HTTP plus tard **sans toucher aux pages**, on définit un **contrat** (`AuthApi`, `DataApi`) et deux implémentations :

```text
AuthService (état de session exposé aux pages, signals)
   └── dépend de AuthApi (contrat abstrait)
          ├── MockAuthApi (localStorage, latence simulée, démo)   ← Phase 4
          └── HttpAuthApi (HttpClient, vraies routes /api/auth)   ← plus tard
```

En TypeScript, une **classe abstraite** sert à la fois de contrat et de **jeton d'injection** (pas besoin d'`InjectionToken`) :

```ts
// src/app/core/auth/auth-api.ts
import { InjectionToken } from '@angular/core';
import { Result } from '../models/auth-error';
import { LoginCredentials, RegisterPayload, Session, OtpChallenge, ResetToken } from '../models/auth';

/** Jeton d'injection + contrat : les pages ne connaissent que AuthApi. */
export const AUTH_API = new InjectionToken<AuthApi>('AuthApi');

export interface AuthApi {
  login(credentials: LoginCredentials): Promise<Result<Session>>;
  register(payload: RegisterPayload): Promise<Result<OtpChallenge>>;
  verifyOtp(email: string, code: string): Promise<Result<Session>>;
  resendOtp(email: string): Promise<Result<OtpChallenge>>;
  requestPasswordReset(email: string): Promise<Result<{ demoLink?: string }>>;
  inspectResetToken(token: string): Promise<Result<ResetToken>>;
  resetPassword(token: string, newPassword: string): Promise<Result<void>>;
}
```

```ts
// src/app/app.config.ts (extrait cible)
import { AUTH_API } from './core/auth/auth-api';
import { MockAuthApi } from './core/mock/mock-auth-api';
import { DATA_API } from './core/data/data-api';
import { MockDataApi } from './core/mock/mock-data-api';

providers: [
  // … existants
  { provide: AUTH_API, useClass: MockAuthApi },
  { provide: DATA_API, useClass: MockDataApi },
],
```

```ts
// Dans AuthService
private readonly api = inject(AUTH_API);
```

- Les modèles de requête (`LoginCredentials`, `RegisterPayload`) vivent dans `core/models/auth.ts` ; les types de retour dans `auth-error.ts`, `session.ts`, `otp.ts`, `reset-token.ts`.
- En test, on fournit un faux `AUTH_API` (`useValue: { login: vi.fn(), … }`).
- Basculer vers une vraie API = créer `HttpAuthApi implements AuthApi` et changer **une ligne** dans `app.config.ts`. Les pages ne changent pas.

> **Alternative tout aussi valable** : une classe abstraite `export abstract class AuthApi { abstract login(...): Promise<…>; }` et `{ provide: AuthApi, useClass: MockAuthApi }`. Le résultat est le même ; on garde ce pattern pour `AUTH_API`/`DATA_API` par cohérence avec les autres tokens (`InjectionToken`) du projet.

---

## 2. État réactif : le kit complet des signals

| Primitive | Rôle | Exemple |
| --- | --- | --- |
| `signal(initial)` | État modifiable | `currentUser = signal<User \| null>(null)` |
| `computed(fn)` | Valeur dérivée mémoïsée, lecture seule | `isAuthenticated = computed(() => this.currentUser() !== null)` |
| `linkedSignal({ source, computation })` | Valeur dérivée **réinitialisable** quand la source change | sélection par défaut = premier élément d'une liste qui change |
| `effect(fn)` | Effet de bord réactif (rare) | appliquer `.dark` sur `<html>`, synchroniser `localStorage` |
| `resource({ request, loader })` | Chargement asynchrone avec états `value/status/error/isLoading` | charger les données mock du dashboard |
| `httpResource(...)` | Variante de `resource` pour `HttpClient` | GET typé vers une API |
| `toSignal(obs$)` / `toObservable(sig)` | Interop RxJS ↔ signals | consommer un Observable existant |
| `untracked(fn)` | Lire des signals sans créer de dépendance | éviter une boucle dans un `effect` |

### 2.1 `signal` et `computed` : l'essentiel

```ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(AUTH_API);
  private readonly storage = inject(StorageService);

  private readonly session = signal<Session | null>(this.storage.read<Session>('session'));

  readonly currentUser = computed(() => this.session()?.user ?? null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);
  readonly isAdmin = computed(() => this.currentUser()?.role === 'admin');

  async login(credentials: LoginCredentials): Promise<Result<Session>> {
    const result = await this.api.login(credentials);
    if (result.ok) {
      this.session.set(result.value);
      this.storage.write('session', result.value);
    }
    return result;
  }

  logout(): void {
    this.session.set(null);
    this.storage.remove('session');
  }
}
```

- Un signal se **lit** avec `()` et se **modifie** avec `.set()` / `.update(fn)`.
- `computed` ne se recalcule que si une dépendance change et que quelqu'un lit la valeur.
- Les signals sont **globaux à l'application** dès qu'ils vivent dans un service `providedIn: 'root'` : `AuthService.isAuthenticated()` est la même vérité pour le guard, le dashboard et le menu.

### 2.2 `linkedSignal` : un état dérivé qui reste modifiable

```ts
import { linkedSignal } from '@angular/core';

// Le module sélectionné suit la liste ; si l'utilisateur choisit un module, ce choix prime
// jusqu'à ce que la liste change (changement de compte, rechargement).
readonly selectedModuleId = linkedSignal<string[], string | null>({
  source: () => this.modules().map((m) => m.id),
  computation: (ids, previous) =>
    previous && ids.includes(previous.value) ? previous.value : (ids[0] ?? null),
});
```

À utiliser quand un état a une **valeur par défaut dérivée** mais que l'utilisateur peut la surcharger. Sinon, `computed` suffit.

### 2.3 `resource` : charger des données asynchrones avec des signals

```ts
import { resource } from '@angular/core';

protected readonly dashboard = resource({
  request: () => ({ userId: this.auth.currentUser()?.id ?? null }),
  loader: async ({ request }) => {
    if (!request.userId) {
      return null;
    }
    return this.data.loadDashboard(request.userId); // renvoie une Promise
  },
});
```

```html
@if (dashboard.isLoading() && !dashboard.hasValue()) {
  <app-dashboard-skeleton />
} @else if (dashboard.error()) {
  <app-alert variant="error">Impossible de charger vos données.</app-alert>
  <app-button (click)="dashboard.reload()">Réessayer</app-button>
} @else if (dashboard.value(); as data) {
  <!-- afficher data -->
} @else {
  <app-empty-state title="Aucune donnée" />
}
```

- `resource` relance le `loader` quand le `request` change (ici, quand l'utilisateur change).
- Signaux utiles : `value()`, `hasValue()`, `status()`, `isLoading()`, `error()`, `reload()`.
- En Phase 5, pour une démo fluide, `MockDataApi` peut **simuler une latence** ; on voit alors réellement les squelettes et l'état d'erreur.
- `httpResource` est l'équivalent branché sur `HttpClient` pour plus tard ; API à vérifier sur `angular.dev` au moment de l'implémentation (stable en v22, import depuis `@angular/common/http`).

### 2.4 `effect` : à utiliser avec parcimonie

Cas légitimes dans le projet :

1. **Thème** : appliquer/retirer `.dark` sur `document.documentElement` quand le signal `isDark()` change (côté navigateur uniquement).
2. **Persistance** : synchroniser une préférence utilisateur vers `localStorage`.
3. **Titre de page** : si besoin (les routes ont déjà `title`).

```ts
// ThemeService (extrait, navigateur uniquement)
effect(() => {
  if (!this.isBrowser) return;
  const dark = this.isDark();
  document.documentElement.classList.toggle('dark', dark);
  localStorage.setItem(THEME_KEY, this.theme());
});
```

> ❌ Ne pas utiliser `effect` pour calculer une valeur dérivée (→ `computed`), ni pour réagir à une action utilisateur (→ handler), ni pour écrire dans un signal modèle depuis le même composant (risque de boucle et de `ExpressionChanged`). Préférez les méthodes explicites : plus faciles à tester.

### 2.5 RxJS : ce qu'il faut savoir (et quand l'utiliser)

Angular embarque RxJS (`rxjs ~7.8`) et l'utilise dans `HttpClient` (`Observable`), certains services du routeur et des bibliothèques. Pour le code neuf :

- **Signals d'abord** pour l'état et les dérivations.
- **`resource` / `httpResource`** pour les chargements HTTP simples.
- **RxJS** quand le problème est un **flux** : annulation/débounce de frappe (`switchMap`, `debounceTime`), combinaisons complexes d'événements, flux WebSocket, retard/retry.

```ts
import { toSignal } from '@angular/core/rxjs-interop';
import { debounceTime, distinctUntilChanged, map, Subject, switchMap } from 'rxjs';

// Recherche avec annulation des requêtes précédentes (pattern RxJS classique)
private readonly query$ = new Subject<string>();
readonly results = toSignal(
  this.query$.pipe(
    debounceTime(300),
    map((q) => q.trim()),
    distinctUntilChanged(),
    switchMap((q) => this.api.search(q)),
  ),
  { initialValue: [] },
);
```

- `takeUntilDestroyed()` (dans un contexte d'injection) ou `toSignal` nettoie automatiquement les abonnements.
- Ne jamais s'abonner « à la main » dans un composant sans nettoyage.

---

## 3. Persistance locale SSR-safe (`StorageService`)

### 3.1 Pourquoi un service dédié ?

- En SSR/prerender, `localStorage`, `window` et `document` **n'existent pas** : un accès direct au niveau module ou dans le constructeur fait planter le rendu serveur.
- On veut un **préfixe de clés** (`atelier-angular:`) pour ne pas polluer l'origine.
- On veut gérer les erreurs (JSON invalide, quota dépassé, navigation privée) sans casser l'application.
- On veut pouvoir remplacer facilement le stockage par un faux en test.

```ts
// src/app/core/storage/storage-service.ts (cible Phase 4)
import { Injectable, PLATFORM_ID, inject } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

export type StorageKey = 'session' | 'users' | 'theme' | 'progress' | 'activity';

const PREFIX = 'atelier-angular:';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  read<T>(key: StorageKey): T | null {
    if (!this.isBrowser) return null;
    try {
      const raw = localStorage.getItem(PREFIX + key);
      return raw === null ? null : (JSON.parse(raw) as T);
    } catch {
      return null;
    }
  }

  write<T>(key: StorageKey, value: T): void {
    if (!this.isBrowser) return;
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // quota dépassé / stockage désactivé : on ignore silencieusement (ou log en dev)
    }
  }

  remove(key: StorageKey): void {
    if (!this.isBrowser) return;
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      /* ignore */
    }
  }
}
```

### 3.2 Clés utilisées

| Clé `localStorage` | Contenu | Écrite par | Quand est-elle lue ? |
| --- | --- | --- | --- |
| `atelier-angular:session` | `Session \| null` | `AuthService` | Au démarrage de l'app (navigateur) |
| `atelier-angular:users` | Comptes inscrits en démo (hors seed) + mots de passe fictifs | `MockAuthApi` | À chaque appel mock |
| `atelier-angular:otp` | Challenge OTP courant | `MockAuthApi` | `verifyOtp`, `resendOtp` |
| `atelier-angular:reset-tokens` | Jetons de réinitialisation | `MockAuthApi` | `inspectResetToken`, `resetPassword` |
| `atelier-angular:theme` | `'light' \| 'dark' \| 'system'` (lu aussi par le script anti-FOUC) | `ThemeService` | Démarrage + toggle |
| `atelier-angular:progress` | Progression par utilisateur (modules terminés, préférences) | `MockDataApi`/`ProgressService` | Ouverture du dashboard |
| `atelier-angular:activity` | Événements d'activité ajoutés en démo | `MockDataApi` | Ouverture du dashboard |

> ⚠️ **Clés** : ne pas mettre `atelier-angular:` en dur ailleurs que dans `StorageService` (sauf le script anti-FOUC de `index.html`, qui doit lire la clé avant Angular — c'est l'exception documentée). Pour les tests, on peut vider `localStorage` dans un `beforeEach`.

### 3.3 Restauration de session et SSR

- `StorageService.read` retourne `null` côté serveur : `AuthService.session()` démarre donc à `null` en SSR. C'est sans danger car les routes `/auth/**` et `/dashboard/**` sont en **`RenderMode.Client`** (voir [04](./04-routage-navigation.md#7-routage-et-ssr--les-modes-de-rendu-serveur) et [09](./09-serveur-ssr-configuration.md)).
- Dans le navigateur, `AuthService` lit la session stockée au premier accès. Si `expiresAt` est passé, la session est purgée et l'utilisateur est considéré déconnecté.
- Plus tard, si une page SSR devait afficher l'utilisateur, on passerait par un cookie envoyé au serveur (pas `localStorage`).

---

## 4. L'API simulée (`MockAuthApi` / `MockDataApi`)

### 4.1 Principes d'un bon mock

1. **Contrat identique au réel** : mêmes méthodes, mêmes types de retour (`Result<T>`), mêmes erreurs possibles.
2. **Asynchrone** : tout est `Promise` avec une latence simulée (400–800 ms) pour tester les états de chargement et d'erreur.
3. **Persistant** : les comptes créés, la progression et les préférences survivent au rechargement (`localStorage`), pour une démo crédible.
4. **Déterministe** : codes OTP et jetons générés avec `crypto.getRandomValues` (navigateur) ou une valeur de démo simple ; jamais au moment du rendu SSR.
5. **Testable** : latence réglable (constructeur / token `MOCK_LATENCY_MS`), horloge injectable (`CLOCK` token) pour tester expirations et renvois sans attendre.
6. **Honnête** : aucun secret, aucun vrai e-mail; l'UI indique « mode démo ».

### 4.2 Seeds (données de départ)

```ts
// src/app/core/mock/data/users.seed.ts
import { User } from '../../models/user';

export interface StoredUser extends User {
  /** ⚠️ Démo uniquement : en vrai, jamais de mot de passe côté client ! */
  demoPassword: string;
}

export const DEMO_ACCOUNT: StoredUser = {
  id: 'usr_demo_001',
  email: 'demo@atelier-angular.dev',
  firstName: 'Camille',
  lastName: 'Martin',
  role: 'user',
  emailVerified: true,
  createdAt: '2026-12-01T09:00:00.000Z',
  demoPassword: 'Demo1234!',
};

export const USERS_SEED: StoredUser[] = [
  DEMO_ACCOUNT,
  {
    id: 'usr_admin_001',
    email: 'admin@atelier-angular.dev',
    firstName: 'Alex',
    lastName: 'Durand',
    role: 'admin',
    emailVerified: true,
    createdAt: '2026-11-15T08:30:00.000Z',
    demoPassword: 'Admin1234!',
  },
];
```

```ts
// src/app/core/models/learning.ts
export type ModuleStatus = 'not_started' | 'in_progress' | 'completed';

export interface LearningModule {
  id: string;
  title: string;
  summary: string;
  durationMinutes: number;
  level: 'debutant' | 'intermediaire' | 'avance';
  status: ModuleStatus;
  progress: number; // 0–100
  lessonsDone: number;
  lessonsTotal: number;
}

export interface DashboardStats {
  modulesCompleted: number;
  modulesTotal: number;
  lessonsCompleted: number;
  minutesLearned: number;
  currentStreakDays: number;
  overallProgress: number; // 0–100
}
```

```ts
// src/app/core/models/activity.ts
export type ActivityType = 'module_started' | 'lesson_completed' | 'module_completed' | 'login' | 'profile_updated' | 'badge_earned';

export interface ActivityEvent {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  occurredAt: string; // ISO 8601
}
```

```ts
// src/app/core/mock/data/learning.seed.ts (extrait — 6 à 8 modules)
import { LearningModule } from '../../models/learning';

export const LEARNING_SEED: LearningModule[] = [
  {
    id: 'mod_fondations',
    title: 'Fondations Angular',
    summary: 'Composants, templates, signals et premier écran.',
    durationMinutes: 90,
    level: 'debutant',
    status: 'completed',
    progress: 100,
    lessonsDone: 6,
    lessonsTotal: 6,
  },
  {
    id: 'mod_routing',
    title: 'Routage & navigation',
    summary: 'Routes, layouts, lazy loading et guards.',
    durationMinutes: 75,
    level: 'debutant',
    status: 'completed',
    progress: 100,
    lessonsDone: 5,
    lessonsTotal: 5,
  },
  {
    id: 'mod_forms',
    title: 'Formulaires & authentification',
    summary: 'Signal Forms, validation et parcours d’inscription.',
    durationMinutes: 120,
    level: 'intermediaire',
    status: 'in_progress',
    progress: 60,
    lessonsDone: 3,
    lessonsTotal: 5,
  },
  {
    id: 'mod_tailwind',
    title: 'Design system avec Tailwind',
    summary: 'Tokens, composants accessibles et thème sombre.',
    durationMinutes: 100,
    level: 'intermediaire',
    status: 'in_progress',
    progress: 25,
    lessonsDone: 1,
    lessonsTotal: 4,
  },
  {
    id: 'mod_ssr',
    title: 'SSR, hydratation & performance',
    summary: 'Rendu hybride, budgets et Core Web Vitals.',
    durationMinutes: 80,
    level: 'avance',
    status: 'not_started',
    progress: 0,
    lessonsDone: 0,
    lessonsTotal: 4,
  },
  {
    id: 'mod_qualite',
    title: 'Qualité, tests & accessibilité',
    summary: 'Vitest, WCAG 2.2 et revue de code.',
    durationMinutes: 70,
    level: 'avance',
    status: 'not_started',
    progress: 0,
    lessonsDone: 0,
    lessonsTotal: 4,
  },
];
```

```ts
// src/app/core/mock/data/activity.seed.ts (extrait)
import { ActivityEvent } from '../../models/activity';

export const ACTIVITY_SEED: ActivityEvent[] = [
  {
    id: 'act_001',
    type: 'module_completed',
    title: 'Module terminé : Routage & navigation',
    description: '5 leçons sur 5 — 100 %',
    occurredAt: '2026-12-30T17:42:00.000Z',
  },
  {
    id: 'act_002',
    type: 'lesson_completed',
    title: 'Leçon terminée : les guards',
    description: 'Module Formulaires & authentification',
    occurredAt: '2026-12-29T18:10:00.000Z',
  },
  {
    id: 'act_003',
    type: 'login',
    title: 'Connexion réussie',
    description: 'Navigateur Chrome — appareil de démonstration',
    occurredAt: '2026-12-29T09:02:00.000Z',
  },
];
```

> Les dates de seed sont fixes pour la démo. En Phase 5, `MockDataApi` peut générer des dates relatives à « aujourd’hui » côté navigateur (jamais côté serveur durant le prerender). Les identifiants sont préfixés (`usr_`, `mod_`, `act_`) pour la lisibilité.

### 4.3 `MockAuthApi` : comportement détaillé

```ts
// src/app/core/mock/mock-auth-api.ts (squelette cible)
import { Injectable, inject } from '@angular/core';
import { AUTH_API, AuthApi } from '../auth/auth-api';
import { StorageService } from '../storage/storage-service';

@Injectable({ providedIn: 'root' })
export class MockAuthApi implements AuthApi {
  private readonly storage = inject(StorageService);
  private readonly delayMs = inject(MOCK_LATENCY_MS);

  async login(credentials: LoginCredentials): Promise<Result<Session>> {
    await this.simulateLatency();
    const email = credentials.email.trim().toLowerCase();
    const user = this.findUser(email);

    if (!user || user.demoPassword !== credentials.password) {
      return fail('invalid_credentials', 'Adresse e-mail ou mot de passe incorrect.');
    }
    if (!user.emailVerified) {
      return fail('email_not_verified', 'Votre adresse e-mail n’est pas encore vérifiée.');
    }

    return { ok: true, value: this.createSession(user) };
  }

  // register, verifyOtp, resendOtp, requestPasswordReset, inspectResetToken, resetPassword…
  // Chaque méthode : await simulateLatency(), valide, met à jour le stockage, retourne Result<T>.
}
```

Détails d'implémentation attendus :

| Méthode | Comportement |
| --- | --- |
| `register(payload)` | Normalise l'e-mail (trim + lowercase). Si un compte existe (seed ou stockage) → `email_taken`. Sinon crée un `User` (`emailVerified: false`, id `usr_` + uuid) + stocke le mot de passe fictif, crée un challenge OTP (6 chiffres, +5 min, 3 essais, renvoi possible après 30 s), retourne le challenge. |
| `verifyOtp(email, code)` | Challenge absent → `otp_invalid`. Expiré → `otp_expired`. Essais épuisés → `otp_too_many_attempts`. Code faux → décrémente `attemptsLeft`, retourne `otp_invalid` avec le nombre d'essais restants. Code correct → passe `emailVerified: true`, supprime le challenge, crée la session. |
| `resendOtp(email)` | Pas de challenge ou compte inconnu → `otp_invalid`. Avant `canResendAt` → `otp_resend_too_soon`. Sinon génère un nouveau code, réinitialise expiration et essais, prolonge le délai de renvoi. |
| `requestPasswordReset(email)` | **Toujours** `{ ok: true, value: {} }` pour un e-mail inconnu. Pour un compte existant : crée un jeton (`reset_` + aléatoire, +15 min, `usedAt: null`) et le retourne dans `value.demoLink` (mode démo uniquement). |
| `inspectResetToken(token)` | Introuvable → `reset_token_invalid`. `usedAt` non nul → `reset_token_invalid` (ou état `used`). Expiré → `reset_token_expired`. Sinon `ok` avec le jeton. |
| `resetPassword(token, pwd)` | Vérifie le jeton (mêmes règles). Met à jour le mot de passe fictif du compte, marque `usedAt`, supprime les challenges OTP du compte, retourne `ok`. |

**Génération des codes** : `crypto.getRandomValues` dans le navigateur (disponible aussi en Node 22 côté serveur) ; pour les tests, injecter un générateur déterministe. Ne jamais utiliser `Math.random()` pour quoi que ce soit qui ressemble à de la sécurité, même en démo — mauvaise habitude.

### 4.4 `MockDataApi` : données du dashboard

```ts
// src/app/core/data/data-api.ts
import { InjectionToken } from '@angular/core';
import { DashboardStats, LearningModule } from '../models/learning';
import { ActivityEvent } from '../models/activity';

export interface DashboardData {
  stats: DashboardStats;
  modules: LearningModule[];
  activity: ActivityEvent[];
}

export interface DataApi {
  loadDashboard(userId: string): Promise<DashboardData>;
  updateProfile(userId: string, patch: ProfilePatch): Promise<Result<User>>;
  saveProgress(userId: string, moduleId: string, progress: number): Promise<Result<LearningModule>>;
  resetDemoData(): Promise<void>;
}

export const DATA_API = new InjectionToken<DataApi>('DataApi');
```

- `loadDashboard` fusionne les seeds avec la progression stockée sous `atelier-angular:progress` (clé par `userId`, ex. `{ [userId]: { [moduleId]: { status, progress, lessonsDone } } }`). Les statistiques sont **calculées** à partir des modules (pas stockées en dur) : cohérence garantie.
- `updateProfile` met à jour `User` (prénom/nom) dans les utilisateurs stockés et dans la session, retourne l'utilisateur mis à jour.
- `saveProgress` met à jour un module (borné 0–100, statut dérivé : 0 → `not_started`, 100 → `completed`, sinon `in_progress`).
- `resetDemoData` efface les clés `progress`, `activity`, `users` (hors seed), `otp`, `reset-tokens` — pratique pour une démo propre. À exposer dans Paramètres avec confirmation.

### 4.5 Latence et horloge injectables

```ts
// src/app/core/mock/mock-tokens.ts
import { InjectionToken } from '@angular/core';

export const MOCK_LATENCY_MS = new InjectionToken<number>('MOCK_LATENCY_MS', {
  providedIn: 'root',
  factory: () => 550,
});

export const CLOCK = new InjectionToken<{ now(): number }>('CLOCK', {
  providedIn: 'root',
  factory: () => ({ now: () => Date.now() }),
});
```

En test : `{ provide: MOCK_LATENCY_MS, useValue: 0 }`, `{ provide: CLOCK, useValue: { now: () => fakeNow } }`. On teste ainsi les expirations en changeant `fakeNow` sans `setTimeout` réel.

---

## 5. `AuthService` : la façade d'état d'authentification

```ts
// src/app/core/auth/auth-service.ts (cible Phase 4)
@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly api = inject(AUTH_API);
  private readonly storage = inject(StorageService);

  private readonly sessionState = signal<Session | null>(this.restoreSession());

  readonly currentUser = computed(() => this.sessionState()?.user ?? null);
  readonly isAuthenticated = computed(() => this.currentUser() !== null);

  async login(credentials: LoginCredentials): Promise<Result<Session>> { /* … */ }
  async register(payload: RegisterPayload): Promise<Result<OtpChallenge>> { /* … */ }
  async verifyOtp(email: string, code: string): Promise<Result<Session>> { /* … */ }
  async resendOtp(email: string): Promise<Result<OtpChallenge>> { /* … */ }
  async requestPasswordReset(email: string): Promise<Result<{ demoLink?: string }>> { /* … */ }
  async resetPassword(token: string, newPassword: string): Promise<Result<void>> { /* … */ }

  logout(): void {
    this.sessionState.set(null);
    this.storage.remove('session');
  }

  private restoreSession(): Session | null {
    const session = this.storage.read<Session>('session');
    if (!session) return null;
    if (Date.parse(session.expiresAt) <= Date.now()) {
      this.storage.remove('session');
      return null;
    }
    return session;
  }
}
```

- Les pages n'appellent **jamais** `MockAuthApi` directement : elles passent par `AuthService`, qui centralise l'état et la persistance.
- Les guards lisent `auth.isAuthenticated()` (signal synchrone : parfait pour un guard).
- En cas de succès de `verifyOtp`, `AuthService` met à jour `sessionState` et `localStorage` puis retourne la session : la page navigue vers le dashboard.

---

## 6. Autres services du projet

| Service | Responsabilité | Signaux exposés | Persistance |
| --- | --- | --- | --- |
| `ThemeService` (`core/theme/`) | Préférence `light`/`dark`/`system`, application de `.dark` sur `<html>`, écoute de `prefers-color-scheme` | `theme()`, `isDark()` | `atelier-angular:theme` |
| `ToastService` (`core/toast/`) | File de notifications éphémères (max 3), auto-dismiss 4–5 s, pause au survol/focus | `toasts()` | non |
| `StorageService` (`core/storage/`) | Lecture/écriture SSR-safe des clés préfixées | — | `localStorage` |
| `AuthService` (`core/auth/`) | Session, utilisateur courant, actions d'auth | `currentUser()`, `isAuthenticated()` | `atelier-angular:session` |
| `ProgressService` (optionnel, `features/dashboard/`) | Orchestre `DataApi` pour le dashboard | `dashboard` resource | via `DataApi` |

```ts
// ThemeService — principe SSR-safe
type ThemePreference = 'light' | 'dark' | 'system';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly storage = inject(StorageService);
  private readonly media = this.isBrowser ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  private readonly preference = signal<ThemePreference>(
    this.storage.read<ThemePreference>('theme') ?? 'system',
  );
  private readonly systemDark = signal(this.media?.matches ?? false);

  readonly theme = this.preference.asReadonly();
  readonly isDark = computed(() =>
    this.preference() === 'dark' || (this.preference() === 'system' && this.systemDark()),
  );

  constructor() {
    this.media?.addEventListener('change', (e) => this.systemDark.set(e.matches));
    effect(() => {
      const dark = this.isDark();
      if (!this.isBrowser) return;
      document.documentElement.classList.toggle('dark', dark);
    });
    effect(() => {
      const pref = this.preference();
      if (this.isBrowser) this.storage.write('theme', pref);
    });
  }

  setTheme(theme: ThemePreference): void {
    this.preference.set(theme);
  }
}
```

> Le script anti-FOUC dans `index.html` (doc 06) applique `.dark` **avant** Angular ; `ThemeService` prend ensuite le relais. Les deux utilisent la même clé `atelier-angular:theme`.

---

## 7. Tester services et état (Vitest)

```ts
import { TestBed } from '@angular/core/testing';
import { describe, expect, it, vi } from 'vitest';
import { AuthService } from './auth-service';
import { AUTH_API } from './auth-api';

describe('AuthService', () => {
  it('ouvre une session et persiste l’utilisateur après un login réussi', async () => {
    const fakeApi = {
      login: vi.fn().mockResolvedValue({
        ok: true,
        value: {
          token: 't',
          user: { id: 'u1', email: 'demo@atelier-angular.dev', firstName: 'Camille', lastName: 'Martin', role: 'user', emailVerified: true, createdAt: '2026-12-01T00:00:00Z' },
          createdAt: '2027-01-01T00:00:00Z',
          expiresAt: '2027-01-02T00:00:00Z',
        },
      }),
    };

    TestBed.configureTestingModule({
      providers: [AuthService, { provide: AUTH_API, useValue: fakeApi }],
    });

    const auth = TestBed.inject(AuthService);
    expect(auth.isAuthenticated()).toBe(false);

    const result = await auth.login({ email: 'demo@atelier-angular.dev', password: 'Demo1234!' });

    expect(result.ok).toBe(true);
    expect(auth.isAuthenticated()).toBe(true);
    expect(auth.currentUser()?.firstName).toBe('Camille');
    expect(fakeApi.login).toHaveBeenCalledOnce();
  });
});
```

À tester aussi : `MockAuthApi` (tous les cas du tableau 4.3), `StorageService` (JSON corrompu → `null`, préfixe des clés), `ThemeService` (système/clair/sombre), `MockDataApi` (calcul des stats cohérent, reset). Pour `ThemeService`, mocker `window.matchMedia` dans jsdom.

> **Piège jsdom** : `localStorage` existe dans jsdom mais persiste entre les tests du même fichier. Videz-le dans `beforeEach(() => localStorage.clear())`, ou fournissez un faux `StorageService`.

---

## 8. Préparer la vraie API HTTP (pour plus tard)

Même si le projet reste en mock, voici la trajectoire propre vers une API réelle :

```ts
// Fournisseurs à ajouter dans app.config.ts quand une vraie API existe
provideHttpClient(withFetch(), withInterceptors([authInterceptor, errorInterceptor]))
```

- **`HttpAuthApi implements AuthApi`** : chaque méthode appelle `HttpClient` (`firstValueFrom` pour convertir l'Observable en Promise et garder le contrat `Result<T>`), mappe les codes HTTP/erreurs vers `AuthErrorCode`.
- **`HttpDataApi implements DataApi`** : idem pour le dashboard.
- **`authInterceptor`** : ajoute l'en-tête `Authorization` (ou `withCredentials` pour les cookies), gère `401` → déconnexion + redirection login.
- **`httpResource`** : alternative réactive pour les GET (`dashboard`).
- **Environnement** : `apiBaseUrl` dans `src/environments/environment.ts` / `environment.development.ts` (générés par `ng g environments`), jamais de secret dans le frontend.
- **Serveur** : `src/server.ts` peut héberger des routes `/api/*` Express pour un vrai backend de démo local (bonus Phase 6).

Le reste de l'application ne change pas : c'est tout l'intérêt du contrat `AuthApi`/`DataApi`.

---

## 9. Pièges classiques

| Piège | Cause | Correctif |
| --- | --- | --- |
| `window`/`localStorage` au niveau module | Crash SSR/prerender | `StorageService` + `isPlatformBrowser`, accès dans constructeur/effect seulement |
| Session lue en SSR puis hydratée avec une autre valeur | Flash/erreur d'hydratation | Routes auth/dashboard en `RenderMode.Client` |
| Service `providedIn: 'root'` qui garde un état de test entre tests | Fuite d'état | `TestBed.resetTestingModule()` (automatique via Angular), vider `localStorage`, fournir des mocks |
| `effect` qui écrit dans un signal lu par le même effect | Boucle infinie | Utiliser `computed` ou `untracked` |
| Appeler `MockAuthApi` depuis une page | Couplage, état dispersé | Passer par `AuthService` |
| Muter un objet de signal sans changer la référence | `computed`/template ne voient rien | `signal.update(v => ({ ...v, champ }))` ou `.set()` |
| Stocker la progression dans le code en dur | Stats incohérentes | Dériver les stats des modules + stockage |
| `Date.now()`/`Math.random()` dans un chemin prérendu | HTML serveur ≠ client | Générer côté client / route `Client` |
| Mot de passe fictif présenté comme sûr | Mauvaise pratique copiée | Encart démo + doc sécurité + futur `HttpAuthApi` |

---

## 🧪 À faire (Phase 4 → 5)

1. Dessinez sur papier le flux `Login` → `AuthService` → `AUTH_API` → `MockAuthApi` → `StorageService` et notez qui écrit dans `sessionState`.
2. Écrivez la liste des erreurs possibles de `MockAuthApi.register` et `verifyOtp` (code d'erreur + message français).
3. Sur papier, calculez `DashboardStats` à partir des 6 modules du seed (modules terminés, leçons, minutes, progression globale).
4. Expliquez quand utiliser `computed`, `linkedSignal`, `effect`, `resource` : donnez un exemple du projet pour chacun.
5. Ouvrez `src/app/app.config.ts` et repérez où seront ajoutés `AUTH_API`, `DATA_API` et plus tard `provideHttpClient`.

## 📚 Sources

- [angular.dev — Dependency injection](https://angular.dev/guide/di)
- [angular.dev — Signals](https://angular.dev/guide/signals)
- [angular.dev — Async reactivity with resources](https://angular.dev/guide/signals/resource)
- [angular.dev — RxJS interop](https://angular.dev/guide/signals/rxjs-interop)
- [angular.dev — HTTP client](https://angular.dev/guide/http)
- [angular.dev — Creating injectable services](https://angular.dev/guide/di/creating-injectable-service)
- [MDN — Window.localStorage](https://developer.mozilla.org/fr/docs/Web/API/Window/localStorage)
- [OWASP — HTML5 Security Cheat Sheet (stockage navigateur)](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html)

➡️ Suivant : [09 — Serveur, SSR & configuration](./09-serveur-ssr-configuration.md)
