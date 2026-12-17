# Backlog produit

Ce document décrit le périmètre produit stable d'ANIME-CROSS, et non l'état
quotidien des tâches. Les cartes, responsables, échéances et avancement se
gèrent dans Trello.

Les mentions **Exigence du sujet**, **MVP décrit**, **Contrat proposé** et
**Évolution** distinguent les niveaux de certitude. Lorsqu'une priorité précise
n'est pas documentée, elle reste à arbitrer pendant la planification.

## Framework PHP

**Priorité : exigence du sujet**

- PHP 8.2 minimum, programmation orientée objet, namespaces et autoloading
  PSR-4 ; aucun framework PHP externe.
- Noyau modulaire respectant SOLID : point d'entrée unique, routage, Request et
  Response, conteneur DI et gestion centralisée des exceptions.
- Contrôleurs, services, repositories, validation, authentification et
  middlewares.
- Persistance via MySQL et PDO, requêtes préparées, hydratation et migrations.
- Tests adaptés aux composants et aux cas d'usage.

## Framework JavaScript

**Priorité : exigence du sujet**

- JavaScript natif ES6+ et modules, sans framework frontend externe.
- Composants d'équipe, propriétés, état et cycle de vie.
- Système de rendu, navigation côté client via History API et client HTTP fondé
  sur Promises/Fetch.
- Gestion des erreurs, accessibilité et prévention des injections XSS.
- Tests du framework et de son intégration avec l'API.

## Framework Sass

**Priorité : exigence du sujet**

- Framework CSS propre à l'équipe, indépendant des styles spécifiques du jeu.
- Tokens, variables/maps, fonctions, mixins et breakpoints.
- Styles de base et typographie, grille responsive et layouts.
- Composants, utilitaires, thèmes et prise en compte de l'accessibilité.
- Convention de nommage cohérente, BEM ou équivalente, à fixer pour le projet.
- Compilation et tests de l'API Sass selon les besoins.

## Base de données

**Priorité : nécessaire au MVP décrit**

- MySQL, modèle relationnel en 3NF et au moins huit tables conformément à
  l'architecture technique.
- Migrations et seeders, accès PDO préparé, repositories et hydratation.
- Persistance des joueurs, parties, participants, personnages, tours, actions
  et historique selon le modèle final.
- Transactions pour les changements d'état et stratégie de concurrence à
  décider avant implémentation.

## API

**Priorité : nécessaire à l'intégration ; détails encore à valider**

- Échanges HTTP/JSON entre frontend et backend, avec le préfixe `/api/v1`
  proposé dans le contrat.
- Authentification et profils ; salons et préparation de partie ; état du
  combat et soumission d'actions.
- Synchronisation, historique et rejeu ; profils publics et classement.
- Le contrat liste 20 routes proposées et demande au moins 15 routes dans
  OpenAPI. Les schémas détaillés, permissions, authentification, SSE,
  idempotence et concurrence restent à valider collectivement.

## Jeu ANIME-CROSS

**MVP décrit dans le brief**

- Combat commun à trois joueurs ; trois personnages par joueur, un actif et
  deux en réserve.
- Attaque, défense, changement volontaire, capacité spéciale et ciblage libre.
- Tours séquentiels de 15 secondes ; remplacement forcé gratuit après
  élimination d'un personnage.
- Élimination d'une équipe et victoire du dernier joueur encore en jeu.
- Synchronisation de l'état, historique des actions et rejeu.
- Le serveur reste l'autorité sur les actions et l'état de la partie.

Les dégâts, coûts et temps de recharge des capacités, effet de la défense face
aux capacités, action automatique à expiration et conditions de reconnexion ne
sont pas tous arrêtés. Les valeurs de la
[simulation](./SIMULATION_COMBAT_49_TOURS.md) sont des hypothèses, pas des
paramètres d'équilibrage approuvés.

## Infrastructure et qualité

**Priorité : nécessaire à la collaboration et à la livraison**

- GitHub pour le code et la documentation durable ; branches, Pull Requests et
  revues conformément au [workflow Git](./GIT_WORKFLOW.md).
- Trello pour l'état opérationnel du travail.
- Tests unitaires et d'intégration choisis selon les risques ; documentation
  des commandes de lancement et de validation.
- Docker Compose est prévu, mais son implémentation et sa configuration ne sont
  pas présentes/confirmées dans l'arborescence actuelle.

## Évolutions hors MVP

Le brief cite le mode à quatre joueurs, les attaques multi-cibles, les
événements dynamiques d'arène et l'équilibrage approfondi comme évolutions ou
éléments à spécifier ultérieurement. Leur priorité et leur inclusion dans une
version future restent à décider.

## Hors périmètre technique

Les frameworks PHP ou JavaScript externes et les frameworks CSS tiers ne font
pas partie des choix autorisés par le sujet. Ce backlog ne définit pas de
tickets individuels, de responsables ni de dates.
