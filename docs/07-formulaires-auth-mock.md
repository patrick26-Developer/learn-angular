# 07 — Formulaires & authentification simulée

> 🎯 **Objectif** — Maîtriser les **Signal Forms** d'Angular 22 (modèle, validation, état de champ, soumission, erreurs serveur), concevoir des formulaires accessibles avec nos composants, et spécifier de bout en bout le **parcours d'authentification simulé** (inscription, OTP, connexion, mot de passe oublié, réinitialisation) sans aucun backend réel.

---

## 1. Trois familles de formulaires Angular

| Approche | Statut en Angular 22 | Modèle | Usage recommandé |
| --- | --- | --- | --- |
| **Signal Forms** (`@angular/forms/signals`) | ✅ **Stable**, approche moderne recommandée pour les nouveaux projets | `signal` + schéma de validation | **Notre choix** pour tous les formulaires du projet |
| **Reactive Forms** (`FormGroup`, `FormControl`, `FormBuilder`) | ✅ Toujours supporté, très répandu dans le code existant | Observables / objets de contrôle | À connaître pour le marché et la maintenance d'applications existantes |
| **Template-driven** (`ngModel`) | ✅ Supporté, legacy | Directives dans le template | Petits formulaires simples ; **pas** notre standard |

> 🧭 **Pourquoi Signal Forms ici ?** Parce que le projet est construit sur les signals : le modèle du formulaire est un `signal`, la validation est déclarative (un schéma), l'état d'un champ (touché, invalide, erreurs, en cours) est exposé par des signals, et l'IA/les outils TypeScript vérifient les noms de champs. C'est aussi l'occasion d'apprendre le modèle que toute la documentation v22 met en avant.

**Ce que vous devez tout de même savoir sur Reactive Forms** (entretien, code legacy) :

```ts
// Reactive Forms — culture générale / maintenance, PAS le style du projet
const form = new FormGroup({
  email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
  password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
});
// Template : <form [formGroup]="form"> <input formControlName="email" /> …
```

Les deux peuvent cohabiter dans une application. Notre code neuf utilise Signal Forms.

---

## 2. Signal Forms de zéro

### 2.1 Le trio de base : modèle, formulaire, champ

```ts
import { signal } from '@angular/core';
import { form, FormField, required, email } from '@angular/forms/signals';

interface LoginModel {
  email: string;
  password: string;
}

@Component({
  selector: 'app-demo-form',
  imports: [FormField],
  templateUrl: './demo-form.html',
})
export class DemoForm {
  // 1. Le MODÈLE : un signal contenant un objet de valeurs typées
  protected readonly model = signal<LoginModel>({
    email: '',
    password: '',
  });

  // 2. Le FORMULAIRE : form(modèle, schéma de validation)
  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Veuillez saisir votre adresse e-mail.' });
    email(path.email, { message: 'Saisissez une adresse e-mail valide.' });
    required(path.password, { message: 'Veuillez saisir votre mot de passe.' });
  });
}
```

```html
<!-- 3. Le TEMPLATE : chaque champ est relié via [formField] -->
<form (submit)="onSubmit($event)">
  <label for="email">Adresse e-mail</label>
  <input id="email" type="email" autocomplete="email" [formField]="loginForm.email" />

  @if (loginForm.email().touched() && loginForm.email().invalid()) {
    <ul>
      @for (error of loginForm.email().errors(); track error.kind) {
        <li>{{ error.message }}</li>
      }
    </ul>
  }

  <label for="password">Mot de passe</label>
  <input id="password" type="password" autocomplete="current-password" [formField]="loginForm.password" />

  <button type="submit" [disabled]="loginForm().invalid()">Se connecter</button>
</form>
```

Points clés :

- `model` contient les **valeurs initiales** de tous les champs. En Signal Forms, **`undefined` signifie « champ absent »** : initialisez toujours chaque propriété (`''`, `false`, `null` si nullable) — voir [Form models](https://angular.dev/guide/forms/signals/models).
- `form(this.model, schemaFn)` crée un **arbre de champs**. Chaque champ est accessible par son chemin : `loginForm.email`, `loginForm.password`.
- Le binding dans le template est `[formField]="loginForm.email"` (et non `formControlName`). La liaison est **bidirectionnelle automatique** : l'input met à jour le signal, et un `reset()` du formulaire met à jour l'input.
- Il faut importer **`FormField`** dans le composant. Pour un composant de formulaire maison, c'est **`FormValueControl`** (section 4).
- `FormRoot` est une directive optionnelle pour gérer la soumission (section 3.4).

> ⚠️ **Piège** : `path` (le paramètre du schéma) n'est **pas** le modèle. On écrit `required(path.email, …)`, pas `required(this.model().email, …)`. Le schéma décrit la structure et les règles, il s'exécute à l'initialisation ; les règles se ré-évaluent ensuite automatiquement à chaque changement.

### 2.2 L'état d'un champ et du formulaire

Chaque champ expose des **signaux d'état** en lecture :

| Signal | Signification | Usage typique |
| --- | --- | --- |
| `field().value()` | Valeur courante | Lire la valeur d'un champ précis |
| `field().valid()` / `.invalid()` | Validité du champ | Style d'erreur, désactivation partielle |
| `field().errors()` | Liste d'erreurs `{ kind, message }` | Afficher les messages |
| `field().touched()` | L'utilisateur a interagi puis quitté le champ | **Ne pas afficher l'erreur avant interaction** |
| `field().dirty()` | La valeur a été modifiée | Avertir d'une perte de saisie |
| `field().pending()` | Validation asynchrone en cours | Spinner « Vérification… » |
| `form().valid()` / `.invalid()` | Validité globale | Activer/désactiver le bouton |
| `form().submitting()` | Action de soumission en cours | Bouton `loading`, anti double-clic |
| `form().errors()` | Erreurs de soumission / serveur au niveau formulaire | Bandeau d'erreur général |

**Règle UX** : afficher les erreurs d'un champ quand `field().touched() && field().invalid()`. Après une tentative de soumission, `submit()` marque tous les champs interactifs comme touchés : les erreurs apparaissent donc partout où il faut.

```html
@if (loginForm.email().touched() && loginForm.email().invalid()) {
  <p id="email-error" role="alert">
    {{ loginForm.email().errors()[0]?.message }}
  </p>
}
```

Avec plusieurs règles sur un champ, plusieurs erreurs peuvent coexister (Signal Forms ne s'arrête pas à la première). La validation ne s'exécute **pas** avec la validation native du navigateur : le `FormRoot` ajoute `novalidate`, et il ne faut pas se fier aux pseudo-classes `:valid` / `:invalid` du CSS. On pilote le style avec les signaux.

### 2.3 Les règles de validation intégrées

| Règle | Types | Exemple |
| --- | --- | --- |
| `required(path, opts)` | tous | `required(path.email, { message: '…' })` |
| `email(path, opts)` | string | format e-mail standard |
| `minLength(path, n, opts)` / `maxLength(path, n, opts)` | string, array | mot de passe ≥ 8 |
| `min(path, n, opts)` / `max(path, n, opts)` | number | âge ≥ 18 |
| `minDate` / `maxDate` | `Date` (inputs date) | dates de réservation |
| `pattern(path, regex, opts)` | string | code OTP `/^\d{6}$/` |
| `validate(path, fn)` | tous | règle personnalisée |
| `validateTree(path, fn)` | sous-arbre | règle croisée entre champs |
| `validateHttp(path, opts)` | async | unicité e-mail / pseudo via API |
| `validateStandardSchema(path, schema)` | tous | Zod, Valibot (Standard Schema) |

Toutes acceptent `{ message, when }` : `when` permet de rendre une règle conditionnelle.

```ts
import { form, required, minLength, pattern, validate } from '@angular/forms/signals';

// Règle personnalisée réutilisable : mot de passe assez fort
function strongPassword(path: SchemaPath<string>): void {
  validate(path, ({ value }) => {
    const v = value();
    if (v.length < 8) {
      return { kind: 'passwordLength', message: 'Le mot de passe doit contenir au moins 8 caractères.' };
    }
    if (!/[A-Z]/.test(v) || !/[a-z]/.test(v) || !/\d/.test(v)) {
      return {
        kind: 'passwordComplexity',
        message: 'Le mot de passe doit contenir une majuscule, une minuscule et un chiffre.',
      };
    }
    return null;
  });
}
```

> `SchemaPath<string>` est importé depuis `@angular/forms/signals`. Une règle personnalisée retourne `null`/`undefined` si valide, ou un objet `{ kind, message }`.

**Validation croisée** (confirmation du mot de passe) :

```ts
protected readonly registerForm = form(this.model, (path) => {
  required(path.email, { message: 'Veuillez saisir votre adresse e-mail.' });
  email(path.email, { message: 'Saisissez une adresse e-mail valide.' });
  strongPassword(path.password);
  required(path.confirmPassword, { message: 'Veuillez confirmer votre mot de passe.' });

  validate(path.confirmPassword, ({ value, valueOf }) => {
    if (value() !== valueOf(path.password)) {
      return { kind: 'passwordMismatch', message: 'Les mots de passe ne correspondent pas.' };
    }
    return null;
  });

  required(path.acceptTerms, { message: 'Vous devez accepter les conditions d’utilisation.' });
});
```

### 2.4 Soumettre : `submit()`, `FormRoot`, erreurs, `reset()`

**Option A — soumission manuelle avec `submit()`** (la plus explicite, utilisée dans nos pages) :

```ts
import { submit } from '@angular/forms/signals';

protected async onSubmit(event: SubmitEvent): Promise<void> {
  event.preventDefault();

  const success = await submit(this.loginForm, async (field) => {
    const credentials = field().value(); // valeurs typées du formulaire
    const result = await this.auth.login(credentials);

    if (!result.ok) {
      // Retourner un (ou plusieurs) objet(s) d'erreur : ils sont rattachés au formulaire
      return { kind: result.error.code, message: result.error.message };
    }
    return undefined; // succès
  });

  if (success) {
    await this.router.navigateByUrl('/dashboard/overview');
  }
}
```

`submit()` fait dans l'ordre : (1) marque les champs interactifs comme touchés, (2) vérifie les validations et s'arrête si invalide, (3) exécute l'action avec `submitting()` à `true`, (4) route les erreurs retournées vers les champs, (5) retourne `Promise<boolean>` (`true` = succès). Pendant l'action, un second appel à `submit()` est ignoré (anti double-clic). En cas de validation invalide, l'action **n'est pas exécutée**.

**Option B — `FormRoot`** (déclaratif, pratique pour les formulaires autonomes) :

```ts
import { form, FormField, FormRoot, required } from '@angular/forms/signals';

protected readonly contactForm = form(
  this.model,
  (path) => {
    required(path.email, { message: 'Veuillez saisir votre adresse e-mail.' });
  },
  {
    submission: {
      action: async (field) => {
        const result = await this.api.send(field().value());
        if (!result.ok) {
          return { kind: 'server', message: result.message }; // erreur affichée sur le formulaire
        }
        return undefined;
      },
    },
  },
);
```

```html
<form [formRoot]="contactForm">
  <input [formField]="contactForm.email" />
  <button type="submit" [disabled]="contactForm().submitting()">
    @if (contactForm().submitting()) { Envoi… } @else { Envoyer }
  </button>
</form>
```

`FormRoot` pose `novalidate`, empêche le rechargement de page et appelle `submit()` à la soumission. Pour une erreur sur un champ précis, retourner `{ kind, message, fieldTree: field.email }`. Les erreurs de soumission disparaissent dès que l'utilisateur modifie le champ concerné.

**Réinitialiser** : `this.form().reset()` remet le modèle à ses valeurs initiales et nettoie l'état (touché, erreurs de soumission). Pour repartir d'un autre état initial, on peut passer un nouvel objet de valeurs à `reset(valeurs)` (selon l'API du champ) ; en cas de doute, vérifier l'API v22 dans `angular.dev/api/forms/signals`.

### 2.5 Les erreurs côté serveur : les mapper proprement

| Situation | Cible | Message à afficher |
| --- | --- | --- |
| E-mail déjà utilisé (inscription) | champ `email` (`fieldTree: field.email`) | « Un compte existe déjà avec cette adresse. Connectez-vous ou réinitialisez votre mot de passe. » |
| Identifiants incorrects | formulaire (bandeau) | « Adresse e-mail ou mot de passe incorrect. » (jamais « utilisateur inconnu ») |
| Code OTP invalide | champ OTP / bandeau | « Code invalide. Il vous reste N essai(s). » |
| Code OTP expiré | bandeau + action « Renvoyer » | « Ce code a expiré. Demandez un nouveau code pour continuer. » |
| Erreur réseau simulée | bandeau + bouton « Réessayer » | « Impossible de contacter le service. Vérifiez votre connexion et réessayez. » |

> Ne jamais afficher un message technique brut (`Error: …`, code HTTP) à l'utilisateur. Le code (`kind`) reste dans le modèle, le message est en français et actionnable.

---

## 3. Brancher des composants maison sur Signal Forms

Nos champs de formulaire (`InputField`, `PasswordInput`) doivent rester des composants `shared/ui` **présentationnels**, sans validation métier. Signal Forms permet de les brancher avec `[formField]` s'ils implémentent **`FormValueControl<T>`** (ou `FormCheckboxControl` pour les cases à cocher).

```ts
// src/app/shared/ui/input-field/input-field.ts — principe (à implémenter en Phase 3)
import { Component, input, model, output } from '@angular/core';
import { FormValueControl, ValidationError, WithOptionalFieldTree } from '@angular/forms/signals';

@Component({
  selector: 'app-input-field',
  templateUrl: './input-field.html',
})
export class InputField implements FormValueControl<string> {
  readonly value = model('');

  // Champs de présentation (label, id, type, autocomplete, hint…)
  readonly id = input.required<string>();
  readonly label = input.required<string>();

  // État fourni automatiquement par FormField
  readonly touched = input(false);
  readonly invalid = input(false);
  readonly errors = input<readonly WithOptionalFieldTree<ValidationError>[]>([]);
  readonly disabled = input(false);
  readonly readonly = input(false);

  readonly touch = output<void>(); // émis sur (blur) pour que FormField marque le champ touché
}
```

```html
<!-- input-field.html (principe) -->
<label [for]="id()">{{ label() }}</label>
<input
  [id]="id()"
  [value]="value()"
  (input)="value.set($any($event.target).value)"
  (blur)="touch.emit()"
  [disabled]="disabled()"
  [readonly]="readonly()"
  [attr.aria-invalid]="touched() && invalid()"
  [attr.aria-describedby]="touched() && invalid() ? id() + '-error' : null"
/>
@if (touched() && invalid()) {
  @for (error of errors(); track error.kind) {
    <p [id]="id() + '-error'" role="alert">{{ error.message }}</p>
  }
}
```

```html
<!-- Dans Login : le composant maison reçoit directement l'arbre de champ -->
<app-input-field id="email" label="Adresse e-mail" type="email" [formField]="loginForm.email" />
```

- La **validation reste dans le schéma**, jamais dans le composant (`InputField` ne sait pas ce qu'est un e-mail valide).
- `PasswordInput` peut envelopper `InputField` ou gérer son propre bouton œil; attention à bien propager `value`, `touch`, `invalid`, `errors`.
- `OtpInput` (6 cases) est un excellent candidat `FormValueControl<string>` : il émet `value` à chaque frappe et `touch` au blur.
- En Phase 3, si un composant maison prend du retard, les pages peuvent utiliser des `<input>` natifs stylés avec `[formField]` : le flux métier n'est pas bloqué. Le passage en composants réutilisables se fait ensuite sans toucher à la logique.

---

## 4. Cahier des charges de l'authentification simulée

### 4.1 Périmètre et limites (à écrire aussi dans l'UI)

- **Aucun backend réel** : les comptes, codes OTP, jetons de réinitialisation et sessions vivent dans le **navigateur** (signals + `localStorage`), derrière une interface `AuthApi`.
- **Mode démo assumé** : la page affiche clairement « Démonstration — aucune donnée réelle n'est envoyée ». L'OTP et le lien de réinitialisation sont affichés dans un encart « Mode démo ».
- **Pas de secret** : aucun mot de passe réel, aucune clé, aucune donnée personnelle réelle. Le compte de démo est public.
- **Migration future** : remplacer `MockAuthApi` par `HttpAuthApi` (vraies requêtes) sans changer les pages ni `AuthService` (voir [08 — Services & mock](./08-services-etat-donnees-mock.md)).
- **Sécurité réelle** : tout ce qui est décrit ici est **pédagogique**. En production : hachage `argon2id`/`bcrypt` côté serveur, OTP haché et à usage unique, limitation des tentatives côté serveur, cookies `HttpOnly; Secure; SameSite` de préférence au `localStorage`, en-têtes de sécurité, HTTPS. Voir [Best practices — Security](https://angular.dev/best-practices/security).

### 4.2 Compte de démonstration

| Champ | Valeur |
| --- | --- |
| Nom | Camille Martin |
| E-mail | `demo@atelier-angular.dev` |
| Mot de passe | `Demo1234!` |
| Rôle | `user` (un compte `admin` fictif peut exister pour un bonus Phase 5) |
| Statut | Vérifié, prêt à se connecter |

Un bouton « Remplir le compte de démo » sur `/auth/login` remplit e-mail + mot de passe (sans soumettre automatiquement, ou en soumettant — choisir et l'indiquer). Un encart discret rappelle ces identifiants.

### 4.3 Modèle de données d'authentification

```ts
// core/models/user.ts
export type UserRole = 'user' | 'admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  emailVerified: boolean;
  createdAt: string; // ISO 8601
}

// core/models/session.ts
export interface Session {
  token: string;        // jeton fictif (mock)
  user: User;
  createdAt: string;
  expiresAt: string;
}

// core/models/otp.ts
export interface OtpChallenge {
  email: string;
  code: string;         // code fictif à 6 chiffres, affiché en mode démo
  attemptsLeft: number; // 3 par défaut
  expiresAt: string;
  canResendAt: string;
}

// core/models/reset-token.ts
export interface ResetToken {
  token: string;
  email: string;
  expiresAt: string;
  usedAt: string | null;
}

// core/models/auth-error.ts
export type AuthErrorCode =
  | 'invalid_credentials'
  | 'email_taken'
  | 'email_not_verified'
  | 'otp_invalid'
  | 'otp_expired'
  | 'otp_too_many_attempts'
  | 'otp_resend_too_soon'
  | 'reset_token_invalid'
  | 'reset_token_expired'
  | 'network_error'
  | 'unknown';

export interface AuthError {
  code: AuthErrorCode;
  message: string; // message français affichable
}

export type Result<T> = { ok: true; value: T } | { ok: false; error: AuthError };
```

> `Result<T>` est un choix pédagogique : pas d'exceptions pour les erreurs **métier attendues** (identifiants faux, code expiré). Les exceptions restent pour les bugs et les erreurs imprévues. Cela force à traiter chaque cas dans l'UI.

### 4.4 Règles métier (source de vérité)

| Sujet | Règle |
| --- | --- |
| Mot de passe | ≥ 8 caractères, au moins une majuscule, une minuscule, un chiffre. Caractère spécial recommandé (améliore le score de `PasswordStrength`, non obligatoire). |
| Confirmation | Doit être strictement identique au mot de passe. |
| Inscription | E-mail unique (insensible à la casse et aux espaces autour). Crée un compte `emailVerified: false`, génère un OTP, redirige vers `/auth/verify-otp?email=…`. |
| OTP | 6 chiffres, valable **5 minutes**, **3 tentatives** maximum, renvoi possible après **30 secondes**. En démo, le code est visible dans l'UI. |
| Vérification OTP | Code correct et non expiré → compte vérifié + session ouverte → `/dashboard/overview`. |
| Connexion | E-mail + mot de passe corrects. Si compte non vérifié → rediriger vers OTP avec message. Sinon ouvrir la session et suivre `returnUrl` validé. |
| Mot de passe oublié | **Réponse toujours générique** (« Si un compte correspond à cette adresse… ») pour ne pas révéler l'existence d'un compte. Si le compte existe, crée un jeton de réinitialisation valable **15 minutes**, utilisable une seule fois ; en démo, afficher le lien. |
| Réinitialisation | Jeton valide + nouveau mot de passe conforme + confirmation → mot de passe mis à jour, jeton marqué utilisé, redirection vers `/auth/login?reset=success`. Sinon message clair et lien « Demander un nouveau lien ». |
| Session | Durée fictive 24 h (`expiresAt`). Stockée sous `atelier-angular:session`. Au démarrage, session restaurée si non expirée. |
| Déconnexion | Efface la session, redirige vers `/` (ou `/auth/login`), message de confirmation. |
| Erreur identifiants | Message générique unique : « Adresse e-mail ou mot de passe incorrect. » |
| Latence simulée | 400–800 ms par appel (réglable ; 0 en tests) pour voir les états de chargement. |

### 4.5 Machine à états du parcours

```mermaid
stateDiagram-v2
    [*] --> Visiteur
    Visiteur --> Inscription: /auth/register
    Inscription --> OTP: compte créé (non vérifié)
    OTP --> Connecte: code valide
    OTP --> OTP: code invalide / renvoyer
    Visiteur --> Connexion: /auth/login
    Connexion --> Connecte: identifiants valides
    Connexion --> OTP: compte non vérifié
    Connexion --> Connexion: identifiants invalides
    Visiteur --> MotDePasseOublie: /auth/forgot-password
    MotDePasseOublie --> Reinitialisation: jeton (mode démo)
    Reinitialisation --> Connexion: mot de passe modifié
    Connecte --> Visiteur: déconnexion
    Connecte --> Dashboard: /dashboard/**
```

### 4.6 Tous les écrans et leurs champs

| Écran / route | Champs | Boutons / actions | Liens de sortie |
| --- | --- | --- | --- |
| **Connexion** `/auth/login` | email, mot de passe, case « se souvenir » (visuel ou 7 jours en mock) | Se connecter ; Remplir le compte démo | Mot de passe oublié, Créer un compte, Retour accueil |
| **Inscription** `/auth/register` | prénom, nom, email, mot de passe + jauge de force, confirmation, case CGU | Créer mon compte | J'ai déjà un compte, Retour accueil |
| **Vérification OTP** `/auth/verify-otp?email=…` | 6 chiffres ; affichage de l'e-mail masqué (`c***@…`) | Vérifier ; Renvoyer le code (désactivé 30 s avec compte à rebours) | Modifier l'e-mail (retour inscription), Retour connexion |
| **Mot de passe oublié** `/auth/forgot-password` | email | Envoyer le lien | Retour connexion |
| **Réinitialisation** `/auth/reset-password?token=…` | nouveau mot de passe + jauge, confirmation | Réinitialiser | Retour connexion ; en cas de jeton invalide : demander un nouveau lien |
| **Dashboard** `/dashboard/**` | — | Se déconnecter | — |

> La page OTP reçoit `email` en query param pour l'affichage, mais **le code source de vérité est le challenge stocké côté mock**, pas l'e-mail dans l'URL. La page reset reçoit `token` ; elle vérifie sa validité auprès de `AuthService`/`MockAuthApi` et gère les états `valid`, `expired`, `used`, `unknown`.

### 4.7 Messages et validations par champ (français, vouvoiement)

| Champ | Règle | Message d'erreur |
| --- | --- | --- |
| Prénom / nom | requis, 2–50 caractères, trim | « Veuillez saisir votre prénom. » / « Le prénom doit contenir au moins 2 caractères. » |
| E-mail | requis, format, max 254 | « Veuillez saisir votre adresse e-mail. » / « Saisissez une adresse e-mail valide (ex. nom@domaine.fr). » |
| E-mail (inscription) | unique côté mock | renvoyé par l'API sur le champ : « Un compte existe déjà avec cette adresse. » |
| Mot de passe | requis, ≥ 8, maj/min/chiffre | « Le mot de passe doit contenir au moins 8 caractères. » / « Il doit contenir une majuscule, une minuscule et un chiffre. » |
| Confirmation | requis, égale au mot de passe | « Les mots de passe ne correspondent pas. » |
| CGU | requis (case à cocher) | « Vous devez accepter les conditions d'utilisation pour continuer. » |
| OTP | requis, 6 chiffres | « Saisissez les 6 chiffres du code reçu. » ; API : « Code invalide. Il vous reste N essai(s). » / « Ce code a expiré. Demandez un nouveau code. » |
| Reset | jeton présent + valide | « Ce lien de réinitialisation est invalide ou a expiré. Demandez un nouveau lien. » |

Le **mot de passe oublié** ne valide que le format de l'e-mail. Après envoi, afficher une confirmation générique et, **uniquement en mode démo**, un encart avec le lien simulé (ex. `/auth/reset-password?token=demo-xxxx`).

---

## 5. Exemple complet : page `Login` (cible Phase 3–4)

```ts
// src/app/features/auth/login/login.ts — cible (à adapter aux composants réels)
import { Component, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import {
  email,
  form,
  FormField,
  required,
  submit,
} from '@angular/forms/signals';
import { AuthService } from '../../core/auth/auth-service';

interface LoginModel {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login',
  imports: [FormField, RouterLink],
  templateUrl: './login.html',
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  /** Query param ?returnUrl=… lié via withComponentInputBinding() */
  readonly returnUrl = input('');

  protected readonly model = signal<LoginModel>({ email: '', password: '' });

  protected readonly loginForm = form(this.model, (path) => {
    required(path.email, { message: 'Veuillez saisir votre adresse e-mail.' });
    email(path.email, { message: 'Saisissez une adresse e-mail valide (ex. nom@domaine.fr).' });
    required(path.password, { message: 'Veuillez saisir votre mot de passe.' });
  });

  protected readonly serverError = signal<string | null>(null);

  protected fillDemo(): void {
    this.model.set({ email: 'demo@atelier-angular.dev', password: 'Demo1234!' });
    this.serverError.set(null);
  }

  protected async onSubmit(event: SubmitEvent): Promise<void> {
    event.preventDefault();
    this.serverError.set(null);

    const success = await submit(this.loginForm, async (field) => {
      const result = await this.auth.login(field().value());
      if (!result.ok) {
        this.serverError.set(result.error.message);
        return { kind: result.error.code, message: result.error.message };
      }
      return undefined;
    });

    if (success) {
      await this.router.navigateByUrl(this.safeReturnUrl());
    }
  }

  private safeReturnUrl(): string {
    const url = this.returnUrl();
    return url.startsWith('/') && !url.startsWith('//') ? url : '/dashboard/overview';
  }
}
```

```html
<!-- login.html (structure cible, les classes Tailwind exactes viendront en Phase 3) -->
<main class="mx-auto w-full max-w-md p-6">
  <h1 class="text-3xl font-semibold tracking-tight">Connexion</h1>
  <p class="mt-2 text-sm text-text-muted">Accédez à votre espace Atelier Angular.</p>

  @if (serverError()) {
    <div role="alert" class="mt-4 rounded-control border border-red-200 bg-red-50 p-3 text-sm text-red-900">
      {{ serverError() }}
    </div>
  }

  <form class="mt-6 space-y-5" (submit)="onSubmit($event)" novalidate>
    <div>
      <label for="email" class="text-sm font-medium">Adresse e-mail</label>
      <input
        id="email"
        type="email"
        autocomplete="email"
        [formField]="loginForm.email"
        [attr.aria-invalid]="loginForm.email().touched() && loginForm.email().invalid()"
        aria-describedby="email-error"
        class="mt-1.5 h-11 w-full rounded-control border border-border-subtle px-3"
      />
      @if (loginForm.email().touched() && loginForm.email().invalid()) {
        <p id="email-error" role="alert" class="mt-1 text-sm text-red-600">
          {{ loginForm.email().errors()[0]?.message }}
        </p>
      }
    </div>

    <div>
      <div class="flex items-center justify-between">
        <label for="password" class="text-sm font-medium">Mot de passe</label>
        <a routerLink="/auth/forgot-password" class="text-sm text-brand-700 hover:underline">
          Mot de passe oublié ?
        </a>
      </div>
      <input
        id="password"
        type="password"
        autocomplete="current-password"
        [formField]="loginForm.password"
        class="mt-1.5 h-11 w-full rounded-control border border-border-subtle px-3"
      />
      @if (loginForm.password().touched() && loginForm.password().invalid()) {
        <p role="alert" class="mt-1 text-sm text-red-600">
          {{ loginForm.password().errors()[0]?.message }}
        </p>
      }
    </div>

    <button
      type="submit"
      [disabled]="loginForm().submitting()"
      class="inline-flex h-11 w-full items-center justify-center rounded-control bg-brand-600 px-4 font-semibold text-white disabled:opacity-60"
    >
      @if (loginForm().submitting()) { Connexion… } @else { Se connecter }
    </button>
  </form>

  <p class="mt-6 text-sm text-text-muted">
    Pas encore de compte ?
    <a routerLink="/auth/register" class="font-medium text-brand-700 hover:underline">Créer un compte</a>
  </p>
</main>
```

> En Phase 3, ce code utilise les composants `InputField`/`PasswordInput`/`Button`/`Alert` ou les inputs natifs stylés — l'important est le flux : **schéma → `[formField]` → `submit()` → `AuthService` → navigation**.

---

## 6. Spécification des autres écrans

### 6.1 Inscription (`Register`)

- Modèle : `firstName`, `lastName`, `email`, `password`, `confirmPassword`, `acceptTerms: false`.
- Validations : voir tableau 4.7 ; mot de passe : `strongPassword` ; confirmation croisée ; CGU requise.
- Soumission : `auth.register(model)` → si succès, `router.navigate(['/auth/verify-otp'], { queryParams: { email } })` ; si `email_taken`, retourner l'erreur sur `email`.
- Jauge `PasswordStrength` : 4 segments (Faible / Moyen / Bon / Excellent), critères affichés en direct ; texte + couleur (jamais la couleur seule).
- Lien vers CGU : modale ou page ? Pour rester simple : encart dépliable `details/summary` ou modale simple en Phase 5 ; le contenu peut renvoyer au fichier `LICENSE`/règles de démo.
- Après inscription : pas de connexion automatique, il faut vérifier l'OTP.

### 6.2 Vérification OTP (`OtpVerify`)

- Lit `email` (query param). Si absent ou aucun challenge actif : message + lien vers `/auth/register` ou `/auth/login`.
- Affiche `OtpInput` (6 chiffres), l'e-mail masqué, le temps restant ou « Code expiré », les tentatives restantes.
- `completed` du composant ou bouton « Vérifier » déclenche `auth.verifyOtp(email, code)`.
- Erreurs : `otp_invalid` (essais restants), `otp_expired`, `otp_too_many_attempts` (proposer un nouveau code / retour inscription).
- Renvoi : bouton désactivé 30 s (compte à rebours), appelle `auth.resendOtp(email)` ; en mode démo, met à jour l'encart code.
- Succès : session ouverte → `router.navigate(['/dashboard/overview'])`.
- Si l'utilisateur est déjà connecté et arrive ici : autorisé (pas de `guestGuard`), la page gère le cas.

### 6.3 Mot de passe oublié (`ForgotPassword`)

- Modèle : `email` uniquement.
- Soumission : `auth.requestPasswordReset(email)`.
- **Toujours** afficher le même message de confirmation ; en mode démo, si un compte existe, afficher aussi le lien de réinitialisation (simulé) et précisez « visible uniquement en mode démo ».
- Bouton « Renvoyer » possible après un court délai (facultatif).

### 6.4 Réinitialisation (`ResetPassword`)

- Lit `token` (query param). À l'arrivée, `auth.inspectResetToken(token)` → états : `valid`, `expired`, `used`, `unknown`.
- Si invalide : écran d'information + lien vers `/auth/forgot-password`.
- Modèle : `password`, `confirmPassword` + `strongPassword` + validation croisée.
- Soumission : `auth.resetPassword(token, newPassword)` → succès : redirection `/auth/login?reset=success` ; `Login` lit le query param et affiche une alerte succès « Votre mot de passe a été réinitialisé. Vous pouvez vous connecter. ».
- Si le jeton expire pendant la saisie : message clair et lien de secours.

### 6.5 Déconnexion

- Depuis `DashboardLayout` (menu utilisateur ou sidebar) : `auth.logout()`, toast « Vous êtes déconnecté. », navigation vers `/`.
- Nettoyer session + données sensibles en mémoire ; conserver la progression anonyme si elle est stockée sous une autre clé (choix : la progression appartient au compte, clé liée à l'utilisateur, donc conservée localement pour la démo).

---

## 7. Sécurité : ce qui est simulé vs ce qui serait réel

| Sujet | Mode démo (ce projet) | En production (à connaître) |
| --- | --- | --- |
| Stockage du mot de passe | Comparaison locale dans le navigateur (fictif) | Hachage lent salé (`argon2id`, `bcrypt`, `scrypt`) côté serveur ; jamais côté client |
| Session | Objet + jeton fictif dans `localStorage` | Cookie `HttpOnly; Secure; SameSite=Lax/Strict` ou jeton court + refresh, idéalement géré serveur |
| OTP | Code visible dans l'UI, comparaison locale | Code généré serveur, haché, durée courte, essais limités, rate limiting, envoi e-mail/SMS |
| Réinitialisation | Jeton fictif, lien affiché | Jeton aléatoire cryptographique, haché, à usage unique, durée courte, réponse générique |
| Énumération de comptes | Réponse générique respectée | Idem + délais constants, logs sans secrets |
| Redirection après login | `returnUrl` validé (chemin interne uniquement) | Idem (OWASP open redirect) |
| Force brute | Tentatives OTP limitées (3) | Rate limiting serveur, CAPTCHA adaptatif, alertes, verrouillage progressif |
| XSS | Données fictives | Échappement Angular par défaut, éviter `innerHTML`, CSP stricte |
| Données personnelles | Aucune donnée réelle | RGPD, minimisation, consentement, droit à l'effacement |
| Secrets | Aucun | Variables d'environnement serveur, jamais dans le bundle frontend |

> **À retenir** : le code mock ne doit **jamais** être présenté comme un modèle de sécurité. Il simule des **parcours** et des **états** pour apprendre Angular.

---

## 8. Scénarios de test (Vitest) à écrire en Phase 4 / 6

### Formulaires

- `Login` : le bouton est désactivé ou la soumission ne déclenche pas l'action si l'e-mail est vide / invalide.
- Les erreurs de champ n'apparaissent qu'après `touched` ; après `submit()`, tous les champs requis affichent leurs erreurs.
- `Register` : un mot de passe sans chiffre échoue (`passwordComplexity`) ; une confirmation différente échoue (`passwordMismatch`) ; CGU non cochée échoue.
- `OtpInput` : coller `123456` remplit les 6 cases et émet `completed` une seule fois ; les lettres sont ignorées.
- `ResetPassword` : jeton expiré → écran d'expiration ; mots de passe différents → erreur de confirmation.

### Services mock (voir doc 08)

- `MockAuthApi.login` : compte démo correct → session ; mauvais mot de passe → `invalid_credentials` (message générique) ; compte non vérifié → `email_not_verified`.
- `register` : e-mail déjà pris (casse différente) → `email_taken` ; succès → challenge OTP créé avec expiration ~5 min.
- `verifyOtp` : code correct → session + `emailVerified: true` ; code faux → `otp_invalid` et décrément des essais ; 3 échecs → `otp_too_many_attempts` ; après expiration → `otp_expired`.
- `resendOtp` : bloqué avant 30 s (`otp_resend_too_soon`), autorisé après.
- `requestPasswordReset` : e-mail inconnu → réponse générique identique, aucun jeton créé ; e-mail connu → jeton valide 15 min.
- `resetPassword` : jeton déjà utilisé / expiré / inconnu → erreurs dédiées ; succès → nouveau mot de passe accepté au login, ancien refusé.
- `AuthService` : restauration de session non expirée ; session expirée purgée ; `logout` vide l'état et le stockage.
- Guards : déjà testés dans [04 — Routage](./04-routage-navigation.md#8-tester-le-routage) ; ajouter le cas session expirée.

**Astuce testabilité** : injecter un `clock` (fonction `now()`) ou accepter une durée de latence nulle en test pour éviter les `setTimeout` lents et les tests fragiles. Sinon, `vi.useFakeTimers()` + `vi.advanceTimersByTimeAsync(...)`.

---

## 9. Pièges classiques

| Piège | Symptôme / cause | Correctif |
| --- | --- | --- |
| Oublier d'importer `FormField` | Le template ne reconnaît pas `[formField]` | `imports: [FormField]` |
| Initialiser un champ à `undefined` | Champ considéré absent, binding cassé | Valeur initiale définie (`''`, `false`, `null`) |
| Utiliser `ngModel` et Signal Forms ensemble | Conflits, double état | Choisir Signal Forms uniquement |
| Mettre la validation dans le composant UI | Duplication, incohérences | Schéma unique dans la page |
| Afficher l'erreur dès le chargement | UX agressive | `touched() && invalid()` |
| Message « e-mail inconnu » au login | Fuite d'information | Message générique identique |
| Afficher un lien de reset pour un e-mail inconnu | Révèle les comptes | Lien uniquement en mode démo ; message public générique |
| Rediriger sans valider `returnUrl` | Open redirect | Chemin interne `/…` et pas `//…` |
| Stocker le mot de passe en clair sans avertissement | Mauvaise habitude copiée en prod | Encart « démo uniquement » + doc sécurité + futur `HttpAuthApi` |
| Oublier `event.preventDefault()` avec `(submit)` | Rechargement de page, perte de l'état | `submit()` + `preventDefault`, ou `FormRoot` |
| `OTP` avec `Math.random()` au rendu SSR | Hydratation incohérente | Générer à l'action (client) ou route en `Client` (déjà prévu) |
| Session lue sur le serveur | `localStorage` indisponible → crash SSR | `StorageService` avec `isPlatformBrowser`, routes auth/dashboard en `RenderMode.Client` |

---

## 🧪 À faire (Phase 3 → 4)

1. Sans coder, écrivez le modèle TypeScript et le schéma de validation de `Register` (tous les champs, tous les messages).
2. Recopiez la table des transitions (4.5) sur papier et ajoutez les retours arrière (« Modifier l'e-mail », « Renvoyer le code », « Demander un nouveau lien »).
3. Listez, pour chaque écran d'auth, les 5 états UI : chargement, erreur de validation, erreur serveur/mock, succès, cas limite (expiré/déjà utilisé).
4. Lisez la page officielle [Signal Forms — Form submission](https://angular.dev/guide/forms/signals/form-submission) et notez la différence entre `submit()` manuel et `FormRoot`.
5. Ouvrez `angular.dev/guide/forms/signals/custom-controls` et dessinez l'interface de votre futur `InputField` (`FormValueControl<string>`).

## 📚 Sources

- [angular.dev — Signal Forms overview](https://angular.dev/guide/forms/signals/overview)
- [angular.dev — Signal Forms : Form models](https://angular.dev/guide/forms/signals/models)
- [angular.dev — Signal Forms : Validation](https://angular.dev/guide/forms/signals/validation)
- [angular.dev — Signal Forms : Form submission](https://angular.dev/guide/forms/signals/form-submission)
- [angular.dev — Signal Forms : Custom controls](https://angular.dev/guide/forms/signals/custom-controls)
- [angular.dev — Signal Forms : Field state management](https://angular.dev/guide/forms/signals/field-state-management)
- [angular.dev — Security best practices](https://angular.dev/best-practices/security)
- [OWASP — Authentication Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
- [OWASP — Password Storage Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

➡️ Suivant : [08 — Services, état & données mock](./08-services-etat-donnees-mock.md)
