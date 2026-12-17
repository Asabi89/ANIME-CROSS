# Fonctionnement Agile de l'équipe

## Principes

L'équipe de trois personnes organise son travail en sprints, sans durée ni
calendrier de sprint fixé dans les documents actuels. La cadence, la durée et
les dates de planification sont à choisir collectivement. La
[roadmap](./ROADMAP.md) donne l'ordre des phases, pas un calendrier de tâches.

Trello est la référence pour l'état d'avancement opérationnel. GitHub contient
le code, les Pull Requests et la documentation durable. Le [backlog produit](./PRODUCT_BACKLOG.md)
décrit le périmètre ; il ne remplace pas les cartes Trello.

## Planification

Au début de chaque sprint, l'équipe :

1. choisit un objectif compréhensible et vérifiable à partir du backlog ;
2. confirme la capacité disponible et les dépendances ;
3. découpe le travail en cartes avec résultat attendu et critères d'acceptation ;
4. identifie les risques et les décisions qui bloquent ;
5. fait tourner les responsabilités principales et note la passation dans
   Trello.

Les tâches sont réparties sans créer de silos : chaque membre doit contribuer
aux trois frameworks et au jeu au cours du projet. Les affectations servent à
coordonner le travail et ne limitent pas les revues ou contributions croisées.

## Suivi et communication

Chaque membre met à jour dans Trello l'état de ses cartes et y signale
rapidement blocages, dépendances et changements de périmètre. Les points
d'avancement ont lieu à une cadence décidée par l'équipe ; aucun rituel
quotidien ni horaire n'est présumé.

Les changements de code suivent le [workflow Git](./GIT_WORKFLOW.md). Une carte
peut référencer sa branche ou sa Pull Request. Les décisions durables sont
consignées dans la documentation GitHub et, lorsqu'elles sont techniques ou
organisationnelles, dans le [journal des décisions](./DECISION_LOG.md).

## Revue de sprint

À la fin du sprint, l'équipe compare les résultats aux critères définis pendant
la planification. Elle vérifie les fonctionnalités démontrables, les tests et
la documentation pertinents, puis distingue le travail terminé des éléments
reportés. Trello est mis à jour en conséquence.

## Rétrospective

Après la revue, les trois membres identifient ce qui a aidé ou ralenti le
travail et choisissent des améliorations concrètes pour le sprint suivant.
Ces actions sont suivies dans Trello ; les décisions générales durables sont
reportées dans les documents concernés.

## Transmission et rotation

La rotation de la responsabilité principale se fait à chaque sprint, sans
exclusivité sur une brique. Le membre sortant transmet l'état, les choix,
commandes de vérification, risques et questions ouvertes au membre entrant.
Voir [TEAM_STRUCTURE.md](./TEAM_STRUCTURE.md) pour la répartition initiale et
les modalités de passation.

## Définition du travail terminé

Une carte est considérée terminée lorsque :

- son résultat respecte les critères d'acceptation convenus ;
- les tests, compilations ou vérifications pertinents ont été exécutés et leur
  résultat est connu ;
- la documentation directement concernée est à jour ;
- le changement de code a été relu et fusionné selon le workflow Git ;
- les limites ou décisions restantes sont signalées et la carte Trello reflète
  le résultat réel.

Pour une tâche documentaire, les liens et la cohérence avec les documents de
référence sont également vérifiés. Une fonctionnalité non testée ne doit pas
être déclarée comme vérifiée.
