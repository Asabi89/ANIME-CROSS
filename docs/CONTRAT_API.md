# ANIME-CROSS — Contrat API

## 1. Objectif

Ce document définit les règles de communication entre le frontend ANIME-CROSS et le backend PHP.

L'API permet :

- L'authentification des joueurs.
- La gestion des profils.
- La création et la gestion des salons.
- La préparation des parties.
- La gestion des combats.
- L'envoi des actions.
- La synchronisation des états.
- La consultation de l'historique.
- La consultation des statistiques et classements.

Le contrat constitue une référence commune pour le développement du backend et du frontend.

## 2. Principes généraux

### 2.1 Architecture

L'API repose sur HTTP et des réponses JSON.

Préfixe proposé :

`/api/v1`

Les méthodes HTTP utilisées sont :

- GET : consultation de ressources.
- POST : création ou exécution d'une commande.
- PATCH : modification partielle d'une ressource.
- DELETE : suppression ou sortie d'une ressource lorsque cela est nécessaire.

Les réponses doivent respecter un format cohérent.

### 2.2 Authentification

Les routes privées nécessitent une authentification valide.

Le mécanisme exact (session sécurisée ou jeton) reste à définir dans une décision d'architecture.

Le serveur identifie le joueur à partir de son contexte d'authentification. Un identifiant de joueur envoyé dans le corps d'une commande ne suffit jamais à prouver son identité.

### 2.3 Format de réponse

Une réponse réussie peut utiliser la structure suivante :

    {
      "success": true,
      "data": {},
      "meta": {}
    }

Une réponse en erreur doit utiliser un format commun :

    {
      "success": false,
      "error": {
        "code": "INVALID_ACTION",
        "message": "Cette action n'est pas autorisée.",
        "details": {}
      }
    }

Les messages doivent rester compréhensibles et ne pas exposer d'informations internes sensibles.

## 3. Endpoints proposés

La spécification OpenAPI devra documenter au moins 15 points d'accès. La liste suivante en propose 20.

### 3.1 Authentification et profil

| Méthode | Route            | Fonction              |
| ------- | ---------------- | --------------------- |
| POST    | `/auth/register` | Créer un compte       |
| POST    | `/auth/login`    | Connecter un joueur   |
| POST    | `/auth/logout`   | Déconnecter un joueur |
| GET     | `/me`            | Consulter son profil  |
| PATCH   | `/me`            | Modifier son profil   |

### 3.2 Salons et salle d'attente

| Méthode | Route                   | Fonction                      |
| ------- | ----------------------- | ----------------------------- |
| GET     | `/rooms`                | Lister les salons accessibles |
| POST    | `/rooms`                | Créer un salon                |
| GET     | `/rooms/{roomId}`       | Consulter un salon            |
| POST    | `/rooms/{roomId}/join`  | Rejoindre un salon            |
| POST    | `/rooms/{roomId}/leave` | Quitter un salon              |
| PATCH   | `/rooms/{roomId}/ready` | Modifier son statut prêt      |
| POST    | `/rooms/{roomId}/start` | Lancer la partie              |

### 3.3 Parties et combats

| Méthode | Route                        | Fonction                        |
| ------- | ---------------------------- | ------------------------------- |
| GET     | `/matches/{matchId}`         | Consulter une partie            |
| GET     | `/matches/{matchId}/state`   | Récupérer l'état actuel         |
| POST    | `/matches/{matchId}/actions` | Soumettre une action            |
| GET     | `/matches/{matchId}/events`  | Recevoir les événements via SSE |
| GET     | `/matches/{matchId}/history` | Consulter l'historique          |
| GET     | `/matches/{matchId}/replay`  | Récupérer les données du rejeu  |

### 3.4 Classements et profils publics

| Méthode | Route                  | Fonction                   |
| ------- | ---------------------- | -------------------------- |
| GET     | `/leaderboard`         | Consulter le classement    |
| GET     | `/profiles/{playerId}` | Consulter un profil public |

Ces routes sont une proposition initiale. Les paramètres, filtres, permissions et schémas détaillés seront définis dans le fichier OpenAPI.

## 4. Soumission d'une action de combat

Route :

`POST /api/v1/matches/{matchId}/actions`

Le client transmet une commande. Il ne transmet jamais directement le résultat du combat.

Exemple de commande d'attaque :

    {
      "type": "ATTACK",
      "targetPlayerId": "player_456",
      "clientActionId": "action_abc123",
      "expectedVersion": 12
    }

Exemple de commande de défense :

    {
      "type": "DEFEND",
      "clientActionId": "action_abc124",
      "expectedVersion": 12
    }

Exemple de changement de personnage :

    {
      "type": "SWITCH",
      "targetCharacterId": "character_789",
      "clientActionId": "action_abc125",
      "expectedVersion": 12
    }

Exemple de capacité spéciale offensive :

    {
      "type": "SPECIAL",
      "targetPlayerId": "player_456",
      "clientActionId": "action_abc126",
      "expectedVersion": 12
    }

Les valeurs d'identifiants sont illustratives.

## 5. Validation des actions côté serveur

Avant d'exécuter une commande, le serveur vérifie :

1. L'authentification du joueur.
2. Son appartenance à la partie.
3. L'état actuel de la partie.
4. L'identité du joueur dont c'est le tour.
5. La validité du délai de jeu.
6. Le type d'action demandé.
7. La disponibilité du personnage concerné.
8. La validité de la cible lorsqu'une cible est nécessaire.
9. La version attendue de l'état.
10. L'absence de doublon de commande.

Le serveur applique ensuite la logique métier.

Les dégâts, les points de vie et les changements d'état sont calculés côté serveur.

Une commande invalide ne doit entraîner aucune modification partielle de la partie.

## 6. Gestion des tours

Le serveur détermine le joueur actif et contrôle le délai de 15 secondes.

Une commande reçue après expiration du délai est rejetée.

Le remplacement forcé d'un personnage éliminé est réalisé au début du prochain tour du joueur concerné.

Ce remplacement ne consomme pas l'action normale de ce tour.

Le changement volontaire de personnage est une action normale et consomme le tour.

L'action automatique exécutée à expiration du délai doit être définie dans les règles métier et ne doit pas être choisie arbitrairement par le client.

## 7. Synchronisation en temps réel

Route proposée :

`GET /api/v1/matches/{matchId}/events`

Cette route utilise Server-Sent Events (SSE), sous réserve de validation de ce choix technique.

Le serveur peut transmettre les événements suivants :

- `match.updated`
- `turn.started`
- `turn.expired`
- `action.resolved`
- `character.switched`
- `character.eliminated`
- `player.eliminated`
- `match.finished`

Exemple d'événement :

    event: action.resolved
    id: 145
    data: {
      "matchId": "match_123",
      "version": 13,
      "playerId": "player_123",
      "actionType": "ATTACK",
      "targetPlayerId": "player_456",
      "state": {}
    }

Les clients doivent pouvoir récupérer l'état complet via `/matches/{matchId}/state` après une reconnexion.

Le mécanisme de reprise des événements (identifiant d'événement et Last-Event-ID) devra être défini dans la spécification technique.

## 8. Versionnement et concurrence

Chaque modification de l'état de la partie incrémente sa version.

Le client transmet la version qu'il a observée avec sa commande.

Si la version reçue ne correspond plus à la version actuelle, le serveur rejette la commande et demande au client de récupérer l'état actualisé.

Le serveur doit également garantir qu'une seule action valide est appliquée pour un même tour.

Les modifications doivent être réalisées dans une transaction afin d'éviter les états incohérents.

Le mécanisme définitif (verrouillage transactionnel ou contrôle optimiste de version) doit être confirmé dans l'architecture technique.

## 9. Codes HTTP

| Code | Signification                                       |
| ---- | --------------------------------------------------- |
| 200  | Requête réussie                                     |
| 201  | Ressource créée                                     |
| 204  | Opération réussie sans contenu                      |
| 400  | Requête mal formée                                  |
| 401  | Authentification nécessaire ou invalide             |
| 403  | Action interdite                                    |
| 404  | Ressource introuvable                               |
| 409  | Conflit d'état ou de version                        |
| 422  | Données valides syntaxiquement mais action invalide |
| 429  | Trop de requêtes                                    |
| 500  | Erreur interne                                      |

## 10. Erreurs métier possibles

Exemples de codes d'erreur :

- `NOT_YOUR_TURN`
- `TURN_EXPIRED`
- `INVALID_TARGET`
- `INVALID_ACTION`
- `CHARACTER_ELIMINATED`
- `NO_CHARACTER_IN_RESERVE`
- `MATCH_NOT_IN_PROGRESS`
- `VERSION_CONFLICT`
- `DUPLICATE_ACTION`

Le frontend doit pouvoir interpréter ces codes pour afficher un retour compréhensible au joueur.

## 11. Sécurité

- Les routes privées doivent être authentifiées.
- Le serveur vérifie les permissions sur chaque ressource.
- Les données reçues sont validées.
- Les requêtes SQL utilisent des requêtes préparées.
- Les actions de jeu sont limitées en fréquence.
- Les données sensibles ne sont jamais exposées dans les réponses.
- Les secrets et clés restent côté serveur.
- Les commandes doivent être protégées contre les doublons.

## 12. Tests du contrat

Le contrat doit être testé des deux côtés.

Tests backend :

- Requête sans authentification.
- Action hors tour.
- Action après expiration.
- Cible invalide.
- Personnage éliminé.
- Changement sans personnage disponible.
- Version obsolète.
- Commande dupliquée.
- Action valide et mise à jour de l'état.

Tests frontend :

- Envoi des commandes.
- Gestion des réponses réussies.
- Gestion des erreurs.
- Mise à jour de l'interface.
- Reconnexion SSE.
- Récupération de l'état après reconnexion.

## 13. Décisions restant à valider

- Version exacte d'OpenAPI.
- Mécanisme d'authentification.
- Choix définitif de SSE ou d'un autre protocole.
- Schémas détaillés de chaque endpoint.
- Politique d'idempotence.
- Politique de concurrence.
- Format exact des événements.
- Action automatique après expiration d'un tour.

Le contrat sera considéré comme validé après revue croisée par les responsables backend et frontend.
