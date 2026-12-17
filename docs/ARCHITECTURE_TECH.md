# ANIME-CROSS — Architecture technique

## 1. Objectif

Ce document présente l'architecture technique cible du projet ANIME-CROSS.

L'objectif est de développer trois frameworks indépendants et réutilisables :

- Un framework PHP orienté objet pour la partie serveur.
- Un framework JavaScript natif pour la partie cliente.
- Un framework SASS pour la gestion des styles et composants visuels.

Le jeu ANIME-CROSS est une application construite avec ces trois frameworks.

## 2. Principes d'architecture

L'architecture repose sur les principes suivants :

- Séparation stricte entre les frameworks et l'application de jeu.
- Responsabilité unique des composants.
- Communication entre le client et le serveur par une API HTTP.
- Autorité du serveur sur les règles et l'état de la partie.
- Validation systématique des actions côté serveur.
- Persistance des données et de l'historique en base.
- Synchronisation des clients sans rechargement de page.
- Architecture testable, documentée et évolutive.

Les frameworks doivent rester génériques. Aucune notion métier propre à ANIME-CROSS ne doit être intégrée dans leur noyau.

## 3. Architecture globale

L'application est organisée autour de quatre blocs.

### 3.1 Framework PHP

Le framework PHP constitue le socle serveur.

Il prend en charge :

- Le point d'entrée HTTP.
- Le routage.
- Les objets Request et Response.
- La gestion des erreurs.
- La validation des entrées.
- L'injection de dépendances.
- L'authentification.
- La limitation du débit.
- L'accès aux données.

Technologies et contraintes :

- PHP 8.2 minimum.
- Typage strict.
- Namespaces.
- Autoload PSR-4.
- PDO et requêtes préparées.
- Aucune utilisation d'un framework PHP externe.

### 3.2 Framework JavaScript

Le framework JavaScript constitue le socle de l'interface cliente.

Il prend en charge :

- Le système de composants.
- La gestion des propriétés et de l'état.
- Le cycle de vie des composants.
- Le système de rendu.
- Le routeur côté client.
- Le client HTTP asynchrone.
- La gestion des erreurs.
- Les interactions et événements.
- Les mécanismes nécessaires à l'accessibilité.

Technologies et contraintes :

- JavaScript natif ES6.
- Modules ES6.
- API History.
- Promises et Fetch.
- Aucune bibliothèque ou framework front-end externe.

### 3.3 Framework SASS

Le framework SASS constitue le socle visuel.

Il prend en charge :

- Les variables et tokens de design.
- Les maps et fonctions SASS.
- Les mixins.
- Les breakpoints.
- La grille responsive.
- Les classes utilitaires.
- Les composants visuels.
- Les thèmes.
- Les adaptations liées à l'accessibilité.

Le framework doit être documenté et réutilisable indépendamment du jeu.

### 3.4 Application ANIME-CROSS

L'application contient exclusivement les fonctionnalités propres au jeu :

- Les joueurs.
- Les personnages.
- Les équipes.
- Les combats.
- Les tours.
- Les actions.
- Les dégâts.
- Les capacités spéciales.
- Les éliminations.
- Les conditions de victoire.
- Les règles de gameplay.

Elle utilise les trois frameworks sans intégrer leurs responsabilités internes.

## 4. Architecture serveur

Le serveur est l'autorité principale de l'application.

Il est responsable :

- De l'authentification des joueurs.
- De la gestion des salons et parties.
- De l'ordre des tours.
- Du chronomètre.
- De la validation des actions.
- Du calcul des dégâts.
- De la gestion des personnages actifs et des réserves.
- Des éliminations.
- De la condition de victoire.
- De l'enregistrement de l'historique.

Le client ne peut jamais imposer directement une valeur de points de vie, un résultat de combat ou une modification de l'état de la partie.

Toute commande est vérifiée par le serveur avant son application.

## 5. Cycle de traitement d'une action

Une action suit le cycle suivant :

1. Le client affiche les actions disponibles au joueur actif.
2. Le joueur sélectionne une action.
3. Le client transmet une commande à l'API.
4. Le serveur authentifie le joueur.
5. Le serveur vérifie son appartenance à la partie.
6. Le serveur vérifie que c'est son tour et que le délai est valide.
7. Le serveur vérifie les paramètres et les règles de l'action.
8. Le serveur applique les modifications dans une transaction.
9. Le serveur enregistre l'action et son résultat dans l'historique.
10. Le serveur actualise l'état de la partie et détermine le prochain joueur.
11. Les clients reçoivent le nouvel état.

Une action invalide ne doit jamais modifier partiellement l'état du combat.

## 6. Gestion des états du jeu

La partie possède un cycle de vie contrôlé par le serveur.

États envisagés :

- WAITING : partie en attente de joueurs.
- PREPARING : préparation de la partie.
- IN_PROGRESS : combat en cours.
- FINISHED : partie terminée.
- CANCELLED : partie annulée.

L'état d'un joueur dans une partie et l'état de ses personnages sont gérés séparément.

Un personnage peut notamment être :

- ACTIVE : présent sur le terrain.
- RESERVE : disponible en réserve.
- ELIMINATED : éliminé.

Le passage d'un état à un autre doit respecter les règles métier du jeu.

## 7. Gestion de la synchronisation

Les clients doivent recevoir les changements d'état sans rechargement de page.

Le protocole Server-Sent Events (SSE) est envisagé pour transmettre les événements du serveur vers les clients.

Les commandes des joueurs restent transmises par des requêtes HTTP classiques.

Les événements peuvent notamment concerner :

- Une action effectuée.
- Une modification des points de vie.
- Un changement de personnage.
- Une élimination.
- Un changement de joueur actif.
- L'expiration d'un tour.
- La fin de la partie.

Le choix définitif du protocole doit être documenté dans une ADR.

Le système doit également permettre à un client qui se reconnecte de récupérer l'état actuel de la partie.

## 8. Base de données et persistance

La base de données conserve les informations nécessaires au fonctionnement du jeu.

Les principales entités envisagées sont :

- Utilisateurs.
- Profils.
- Personnages.
- Parties.
- Participants.
- Personnages attribués aux participants.
- Tours.
- Actions.
- Événements de partie.
- Invitations.
- Messages.
- Statistiques.

Le modèle final doit respecter la troisième forme normale (3NF) et comporter au moins huit tables.

Les opérations modifiant l'état d'une partie doivent être protégées par des transactions.

Une stratégie de gestion de la concurrence doit empêcher deux commandes incompatibles de modifier simultanément le même état.

L'historique doit être suffisant pour reconstruire une partie terminée action par action.

## 9. Organisation du dépôt

Arborescence cible proposée :

    ANIME-CROSS/
    ├── backend/
    │   ├── framework/
    │   ├── app/
    │   ├── public/
    │   ├── database/
    │   └── tests/
    │
    ├── frontend/
    │   ├── framework/
    │   ├── app/
    │   ├── public/
    │   └── tests/
    │
    ├── sass/
    │   ├── framework/
    │   ├── app/
    │   └── tests/
    │
    ├── docs/
    ├── docker/
    ├── docker-compose.yml
    └── README.md

Cette arborescence est une proposition cible. Elle doit être confrontée à l'organisation actuelle du dépôt avant tout déplacement de fichiers.

## 10. Répartition des responsabilités principales

### Nathan — Backend PHP et logique serveur

- Framework PHP.
- API.
- Couche SQL.
- Modèle de données.
- Moteur de combat côté serveur.
- Validation des actions.
- Gestion de l'état de la partie.

### David — Framework JavaScript

- Architecture du framework JavaScript.
- Composants et gestion de l'état.
- Rendu et navigation.
- Client HTTP.
- Synchronisation de l'interface avec l'API.

### Josué — Framework SASS et interface

- Framework SASS.
- Tokens et système de design.
- Grille responsive.
- Composants visuels.
- Identité graphique et accessibilité.

Cette répartition définit une responsabilité principale par membre. Elle ne crée pas de silos : chaque membre doit également contribuer aux autres frameworks et au jeu conformément aux exigences du projet.

## 11. Qualité, sécurité et tests

Le projet doit intégrer les tests dès le développement.

Les tests doivent couvrir :

- Les composants des trois frameworks.
- Les règles de combat.
- Les actions autorisées et interdites.
- Les changements de personnages.
- Les éliminations.
- Les délais.
- Les actions concurrentes.
- La synchronisation.
- Les scénarios complets de partie.

Les entrées utilisateur doivent être validées côté serveur.

Les requêtes SQL doivent utiliser des requêtes préparées.

Les données affichées doivent être protégées contre les injections XSS.

Les secrets et clés d'API doivent rester côté serveur.

## 12. Workflow Git

Le projet utilise un dépôt Git commun.

Règles :

- Une branche par fonctionnalité.
- Des commits suivant Conventional Commits.
- Des Pull Requests liées aux tâches Trello.
- Une revue par un autre membre avant fusion.
- Une branche principale protégée.
- Une documentation mise à jour avec les changements importants.

Chaque membre conserve une trace identifiable de ses contributions.

## 13. Décisions techniques restant à valider

- Choix définitif du SGBD.
- Choix définitif du protocole de synchronisation.
- Stratégie d'authentification.
- Stratégie de concurrence et de verrouillage.
- Organisation définitive des dossiers.
- Stratégie de gestion des actions automatiques à expiration.
- Modèle définitif des personnages et de leurs capacités.

Ces décisions doivent être consignées dans des Architecture Decision Records (ADR).
