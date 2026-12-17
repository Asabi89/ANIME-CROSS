# Journal des décisions

Ce journal distingue les choix établis des sujets encore ouverts. Les dates
restent « non précisées » lorsqu'aucune date n'est documentée ; elles ne sont
pas déduites de la date de rédaction.

## Décisions et choix connus

### DEC-001 — Backend PHP natif

- **Date :** non précisée
- **Sujet :** langage et architecture backend
- **Décision :** PHP 8.2 minimum, programmation orientée objet, namespaces,
  autoloading PSR-4, principes SOLID et absence de framework PHP externe.
- **Justification :** exigences techniques et pédagogiques du projet.
- **Statut :** acceptée

### DEC-002 — Frontend JavaScript natif

- **Date :** non précisée
- **Sujet :** technologies frontend
- **Décision :** JavaScript natif ES6+ avec modules, sans framework frontend
  externe.
- **Justification :** développer le framework frontend au sein de l'équipe et
  respecter le sujet.
- **Statut :** acceptée

### DEC-003 — Framework CSS Sass maison

- **Date :** non précisée
- **Sujet :** styles et système visuel
- **Décision :** Sass et développement d'un framework CSS propre au projet ;
  aucun framework CSS tiers n'est retenu.
- **Justification :** réutilisabilité et exigences du sujet.
- **Statut :** acceptée

### DEC-004 — MySQL et accès PDO

- **Date :** non précisée
- **Sujet :** persistance
- **Décision :** MySQL, PDO, requêtes préparées, repositories, hydratation et
  migrations ; le modèle vise la 3NF et au moins huit tables.
- **Justification :** contraintes techniques communiquées pour le projet et
  besoins de persistance du jeu.
- **Statut :** acceptée pour le choix MySQL ; versions et configuration restent
  à préciser.
- **Note de cohérence :** `ARCHITECTURE_TECH.md` indique encore que le SGBD
  reste à choisir. Cette divergence documentaire devra être résolue lors d'une
  mise à jour distincte, sans remettre en cause le contexte MySQL indiqué ici.

### DEC-005 — GitHub pour le code

- **Date :** non précisée
- **Sujet :** versionnement et revue
- **Décision :** Git/GitHub pour partager le code, utiliser les branches et les
  Pull Requests, relire les changements et versionner l'historique.
- **Justification :** collaboration de l'équipe et traçabilité du travail.
- **Statut :** acceptée ; les paramètres effectifs de protection de `main`
  restent à vérifier.

### DEC-006 — Trello pour le suivi opérationnel

- **Date :** non précisée
- **Sujet :** suivi des tâches
- **Décision :** Trello est la référence pour l'état d'avancement des tâches ;
  GitHub conserve le code et la documentation durable.
- **Justification :** séparer le suivi courant des livrables versionnés.
- **Statut :** acceptée

### DEC-007 — Responsabilités tournantes

- **Date :** non précisée
- **Sujet :** organisation de l'équipe
- **Décision :** les responsabilités principales initiales sont temporaires et
  tournent entre les membres au fil des sprints. Chacun contribue aux trois
  frameworks et au jeu.
- **Justification :** collaboration transversale imposée par le sujet.
- **Statut :** acceptée comme règle d'équipe ; noms et affectations initiales à
  confirmer collectivement.

### DEC-008 — Docker Compose prévu

- **Date :** non précisée
- **Sujet :** environnement de développement
- **Décision :** Docker Compose est prévu, mais aucune configuration ne doit
  être considérée comme livrée sans vérification.
- **Justification :** faciliter un environnement reproductible si la
  configuration est finalisée.
- **Statut :** à confirmer pour l'implémentation ; aucun `docker-compose.yml`
  ni dossier `docker/` n'est présent dans l'arborescence auditée.

## Décisions ouvertes

| Sujet | État connu | À décider |
| --- | --- | --- |
| Authentification | Session sécurisée ou jeton évoqué dans le contrat | Mécanisme, stockage, protections et cycle de vie |
| Synchronisation | SSE envisagé ; OpenAPI décrit un flux SSE | Validation du protocole, reprise et `Last-Event-ID` |
| Concurrence et idempotence | Version d'état et transactions évoquées | Verrouillage ou contrôle optimiste, traitement des doublons |
| Expiration d'un tour | Délai de 15 secondes décrit | Action automatique et comportement de reconnexion |
| Combat | MVP à trois joueurs défini | Dégâts finaux, défense contre capacité, coûts/recharges et équilibre |
| OpenAPI | Fichier actuel en OpenAPI 3.1.0 | Validation collective de la version et des schémas |
| Infrastructure | Docker Compose prévu, non vérifié ; serveur de déploiement non choisi | Configuration locale, secrets, reverse proxy et routes profondes |
| Organisation | Rotation acceptée, durée de sprint absente | Cadence, durée et ordre de rotation des responsables |

Les éléments de combat provisoires et leurs références figurent dans le
[brief](./BRIEF.md) et la [simulation](./SIMULATION_COMBAT_49_TOURS.md). Les
propositions API et leurs réserves figurent dans le [contrat](./CONTRAT_API.md)
et [OpenAPI](./openapi.yaml). Toute nouvelle décision collective doit recevoir
un identifiant, une date seulement si elle est connue, une justification et un
statut.
