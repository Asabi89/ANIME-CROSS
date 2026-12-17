# Roadmap du projet

Les phases ci-dessous donnent un ordre de réalisation et leurs critères de
sortie ; elles ne constituent pas un calendrier détaillé. Les dates de début,
la durée des sprints et leur nombre restent à établir collectivement et à
suivre dans Trello. Les livrables décrits sont des objectifs, pas une
déclaration qu'ils sont déjà réalisés.

## 1. Fondations et organisation

**Objectif :** stabiliser les règles de collaboration, les documents de
référence et les fondations nécessaires au travail en parallèle.

**Livrables :** responsabilités tournantes, workflow Git/Agile, backlog produit,
roadmap, décisions connues et ouvertes, structure de dépôt comprise par l'équipe.

**Validation :** les trois membres connaissent les règles de contribution et
les exigences techniques ; les décisions incertaines sont identifiées plutôt
que présentées comme acquises.

**Dépendances :** aucune ; cette phase permet de planifier les suivantes.

## 2. Développement des frameworks

**Objectif :** construire les trois socles indépendants et réutilisables tout en
faisant tourner leurs référents.

**Livrables :** framework PHP natif avec autoloading PSR-4 ; framework JavaScript
natif modulaire ; framework Sass maison avec ses règles de conception ; tests et
documentation de leurs interfaces.

**Validation :** chaque brique respecte les contraintes du sujet, se compile ou
s'exécute dans son environnement prévu, et dispose de tests pertinents. Aucun
framework PHP ou JavaScript externe n'est introduit.

**Dépendances :** fondations organisationnelles. Les travaux peuvent avancer en
parallèle si les frontières et interfaces sont documentées.

## 3. Base de données et API

**Objectif :** établir la persistance MySQL et le contrat d'échange entre le
frontend et le backend.

**Livrables :** modèle relationnel normalisé, migrations et seeders, accès PDO
avec requêtes préparées, repositories et hydratation ; endpoints documentés
dans le contrat et OpenAPI.

**Validation :** le modèle respecte la 3NF et le minimum de huit tables indiqué
dans l'architecture ; les échanges sont cohérents avec le contrat API validé ;
les opérations de données sont couvertes par des tests.

**Dépendances :** responsabilités backend/frontend établies et règles métier
nécessaires clarifiées. L'authentification, la concurrence et le protocole de
synchronisation doivent être décidés avant leurs implémentations.

## 4. Développement du jeu

**Objectif :** implémenter le périmètre MVP du combat décrit dans le
[brief](./BRIEF.md), sans mélanger les règles de jeu aux noyaux génériques.

**Livrables :** partie à trois joueurs, équipes de trois personnages, actions
décrites dans le brief, élimination, tours, état partagé et historique/rejeu.

**Validation :** les règles sont appliquées côté serveur ; les scénarios du
brief et de la simulation servent de références de test. Les valeurs ou règles
encore provisoires ne sont pas figées implicitement.

**Dépendances :** frameworks utilisables, persistance et API suffisamment
stables, décisions de gameplay nécessaires documentées.

## 5. Intégration et stabilisation

**Objectif :** vérifier le parcours complet entre interface, API, serveur et
base de données.

**Livrables :** intégration des trois frameworks et de l'application, corrections
priorisées, tests unitaires et d'intégration, documentation de lancement et
configuration d'environnement reproductible.

**Validation :** parcours MVP vérifiés de bout en bout ; tests et compilations
pertinents réussis ; erreurs et limites connues consignées. Docker Compose est
prévu, mais aucun déploiement ne doit être considéré opérationnel avant
vérification de sa configuration.

**Dépendances :** phases de frameworks, API, données et jeu.

## 6. Livraison et présentation

**Objectif :** préparer un livrable vérifiable et une présentation fidèle à
l'état réel du projet.

**Livraison :** **19 janvier 2027**.

**Présentation :** **26 janvier 2027**.

**Livrables :** version candidate, code et documentation à jour, commandes de
vérification, scénario de démonstration et répartition de la présentation entre
les membres.

**Validation :** le livrable se lance selon les instructions ; les éléments
montrés ont été vérifiés ; les limites et fonctionnalités non terminées sont
annoncées. Le format et les exigences exactes de remise ou de présentation
restent à confirmer à partir des consignes pédagogiques.

**Dépendances :** intégration et stabilisation achevées avant la livraison.
