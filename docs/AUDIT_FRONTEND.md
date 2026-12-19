# Audit du Framework JavaScript & Interface — ANIME-CROSS

**Responsable** : David (`Asabi89`)  
**Carte Trello** : [AUDIT — Framework JavaScript & interface (David)](https://trello.com/c/EbnDPbQa/46-audit-framework-javascript-interface-david)  
**Date** : 19/12/2026  
**Périmètre analysé** : `frontend/public/assets/js/`, `frontend/public/index.html`, `frontend/tests/`, `docs/CONTRAT_API.md`, `docs/ARCHITECTURE_TECH.md`.

---

## 1. État actuel du framework JavaScript natif

L'architecture est en **JavaScript natif ES6 (modules natifs, zéro bundler, zéro dépendance externe)** sous `frontend/public/assets/js/` :

| Module | Fichier | Rôle actuel | Qualité |
| --- | --- | --- | --- |
| **Application** | `framework/core/application.js` | Point d'entrée qui instancie et pilote le `Router` sur `#app`. | Propre et minimal. |
| **Router** | `framework/routing/router.js` | History API (`pushState`, `popstate`), interception `a[data-link]` same-origin, fallback 404, `mount`/`unmount`. | Bon socle, manquait les routes paramétrées. |
| **Component** | `framework/components/component.js` | Cycle de vie de base (`render`, `mount`, `unmount`, `onMount`, `onUnmount`). | Manquait `update()` et le nettoyage auto des abonnements. |
| **Renderer** | `framework/render/renderer.js` | `createElement()` + `render()` avec protection XSS stricte (whitelist de balises/attributs, rejet des `on*`, validation URL, `SAFE_ELEMENTS` WeakSet). | Très solide sur la sécurité. |
| **Store** | `framework/state/store.js` | État immuable cloné et gelé en profondeur (`cloneAndFreeze`), détection de cycles, `subscribe`/`unsubscribe`, tolérance aux erreurs via `AggregateError`. | Solide et bien testé. |
| **HttpClient** | `framework/http/http-client.js` | `get()`, `post()`, `request()`, `credentials: 'same-origin'`, préfixe `/api/v1`, `HttpError`. | Manquait `patch()`, `delete()` et la tolérance aux erreurs non-JSON. |
| **Couche App** | `main.js`, `app/pages/*`, `app/services/api-client.js` | Squelette minimal (`/` → `HomePage`, fallback → `NotFoundPage`, instance `apiClient`). | Prêt pour l'ajout des écrans du jeu. |

---

## 2. Problèmes, limites et manques identifiés

### Bloquants pour démarrer les écrans ANIME-CROSS (corrigés dans cette branche)
1. **Routes dynamiques absentes dans `Router`** : correspondance exacte uniquement, rendant impossible `/rooms/:roomId`, `/matches/:matchId`, `/matches/:matchId/replay`, `/profiles/:playerId` (requis par `docs/CONTRAT_API.md`). Les factories ne recevaient pas non plus l'instance `router` pour naviguer après une action.
2. **Méthodes `PATCH` et `DELETE` absentes dans `HttpClient`** : le contrat API utilise `PATCH /me` et `PATCH /rooms/{roomId}/ready`. De plus, une réponse HTML d'erreur (ex. 500/502) levait une `SyntaxError` brute sur `JSON.parse()` au lieu d'une `HttpError`.
3. **Absence de client temps réel (SSE)** : `GET /api/v1/matches/{matchId}/events` (8 événements temps réel) n'avait aucun module `EventSource` dans le framework.
4. **Cycle de vie `Component` incomplet** : pas de méthode `update()` pour re-rendre après changement d'état du `Store`, ni de mécanisme `registerCleanup()` pour éviter les fuites mémoire (`Store`, SSE, timers) au `unmount()`.
5. **Balises sémantiques manquantes dans `Renderer`** : `progress` (barres de PV/timer), `table`/`thead`/`tbody`/`tr`/`th`/`td` (classement/historique), `dialog` (modales) et attributs `min`/`max`/`maxlength` absents de la whitelist.
6. **Couverture de tests incomplète** : `HttpClient` et le cycle de vie avancé n'étaient pas testés dans `frontend/tests/run-tests.js`.

### Limites restantes à traiter dans les prochains sprints
- **Re-rendu destructif (`replaceChildren`)** : `render()` remplace tout le sous-arbre DOM, ce qui fait perdre le focus clavier dans les formulaires/chat (point d'attention accessibilité RGAA). Prévoir un mécanisme de diffing léger ou de mise à jour ciblée par zone.
- **Attachement d'événements déclaratif** : comme les attributs inline `on*` sont rejetés (bonne pratique XSS), prévoir un helper propre (ex. délégation ou `on(selector, event, handler)` auto-nettoyé dans `Component`).
- **Guards de route & gestion globale `401` / `409`** : redirection automatique vers `/login` si non authentifié, et resynchronisation `GET /matches/{matchId}/state` sur conflit `409` (`expectedVersion`).
- **Écart mineur de documentation** : `docs/ARCHITECTURE_TECH.md` mentionne `frontend/framework/` alors que le code est dans `frontend/public/assets/js/framework/` (justifié par le chargement ES6 natif sans bundler — à aligner dans la doc).

---

## 3. Dépendances identifiées avec le backend / API

D'après `docs/CONTRAT_API.md` et `docs/openapi.yaml` :
- **Auth & Profil** : `POST /auth/register`, `POST /auth/login`, `POST /auth/logout`, `GET /me`, `PATCH /me`.
- **Salons & Lobby** : `GET /rooms`, `POST /rooms`, `GET /rooms/{roomId}`, `POST /rooms/{roomId}/join`, `POST /rooms/{roomId}/leave`, `PATCH /rooms/{roomId}/ready`, `POST /rooms/{roomId}/start`.
- **Combat & Temps réel** : `GET /matches/{matchId}/state`, `POST /matches/{matchId}/actions` (avec `clientActionId` + `expectedVersion`), `GET /matches/{matchId}/events` (SSE), `GET /matches/{matchId}/history`, `GET /matches/{matchId}/replay`.
- **Classement** : `GET /leaderboard`, `GET /profiles/{playerId}`.
- **Note serveur dev** : le reverse proxy / serveur local doit router `/api/v1/*` vers le backend PHP et rediriger toutes les autres routes non statiques vers `frontend/public/index.html`.

---

## 4. Prochaines tâches frontend proposées (avec critères de validation & estimation)

| # | Tâche | Critères de validation | Estimation |
| --- | --- | --- | --- |
| **FE-1** | **Socle framework v0.2** (routes dynamiques, `PATCH`/`DELETE`, `SseClient`, `Component.update/cleanup`, tests) | Tous les tests `frontend/tests/run-tests.js` passent, zéro dépendance externe. | **0,5 j** *(fait dans cette PR)* |
| **FE-2** | **Auth & Profil** (`/login`, `/register`, `/profile`) + guard de route + store session | Inscription, connexion, déconnexion, persistance session `/me`, messages d'erreur API affichés, accessible au clavier. | **1 j** |
| **FE-3** | **Lobby & Salons** (`/rooms`, `/rooms/:roomId`) | Liste des salons, création, rejoindre/quitter, toggle `Prêt` (`PATCH /ready`), lancement de partie par l'hôte. | **1,5 j** |
| **FE-4** | **Arène de combat temps réel** (`/matches/:matchId`) | Affichage équipes (actif + réserves + barres PV), timer 15 s, envoi commandes `ATTACK`/`DEFEND`/`SWITCH`/`SPECIAL` avec `expectedVersion`, réception SSE + resync `/state`. | **2,5 j** |
| **FE-5** | **Historique, Replay & Classement** (`/matches/:matchId/replay`, `/leaderboard`) | Rejeu tour par tour depuis `/replay`, tableau classement trié, conformité RGAA (contrastes, `aria-live`, focus). | **1,5 j** |
