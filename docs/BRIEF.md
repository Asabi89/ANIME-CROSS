# ANIME-CROSS — Spécifications fonctionnelles du gameplay

## 1. Présentation du jeu

ANIME-CROSS est un jeu de combat multijoueur au tour par tour, inspiré des univers de combat des mangas et des animés.

Le jeu repose sur la constitution d'une équipe de combattants, la gestion de leurs ressources et le choix d'actions tactiques pendant un affrontement.

L'objectif est de proposer des combats stratégiques dans lesquels les joueurs doivent choisir leurs actions, gérer leurs personnages et anticiper les décisions de leurs adversaires.

## 2. Format de partie — MVP

Le MVP repose sur une partie réunissant trois joueurs dans un même combat.

Les trois joueurs s'affrontent simultanément au sens du combat commun, mais les actions sont réalisées successivement selon un ordre de jeu défini par le serveur.

Chaque joueur possède une équipe de trois personnages.

- Un seul personnage par joueur est actif sur le terrain à un instant donné.
- Les deux autres personnages restent en réserve.
- Le terrain comporte donc trois combattants actifs dans une partie à trois joueurs.
- Chaque joueur peut cibler librement l'un des deux adversaires encore présents dans la partie.

Le format à quatre joueurs n'est pas inclus dans le périmètre initial du MVP. Il fera l'objet d'une spécification distincte.

## 3. Objectif et condition de victoire

L'objectif est d'éliminer les équipes adverses.

Un joueur est éliminé lorsque ses trois personnages ont été éliminés.

La partie se termine lorsqu'il ne reste qu'un seul joueur possédant au moins un personnage vivant.

Ce dernier joueur est déclaré vainqueur.

## 4. Déroulement des tours

L'ordre de passage est déterminé par le serveur au lancement de la partie.

Les joueurs jouent chacun leur tour, dans un ordre strictement séquentiel.

Chaque tour dispose d'un délai de 15 secondes.

Pendant son tour, le joueur actif doit sélectionner une action parmi les actions disponibles.

Une fois l'action validée et résolue par le serveur, le tour passe immédiatement au joueur suivant encore en jeu.

Une action ne peut être exécutée que si :

- Le joueur appartient à la partie.
- C'est effectivement son tour.
- Le délai de jeu n'est pas expiré.
- L'action est autorisée par les règles.
- La cible et les personnages concernés sont valides.

Le serveur reste l'autorité finale pour la validation et la résolution de toutes les actions.

## 5. Actions disponibles

Quatre types d'actions sont prévus dans le MVP.

### 5.1 Attaque

Le joueur sélectionne un adversaire et réalise une attaque contre son personnage actif.

Les dégâts sont calculés et appliqués côté serveur.

La valeur exacte des dégâts reste à définir.

### 5.2 Défense

Le joueur adopte une posture défensive.

Règle provisoire testée : la défense réduit de 50 % les dégâts de la prochaine attaque reçue, puis est consommée.

Le comportement exact de la défense face aux capacités spéciales doit encore être validé.

### 5.3 Changement de personnage

Le joueur peut remplacer volontairement son personnage actif par un personnage vivant de sa réserve.

Ce changement consomme son tour.

Le personnage retiré conserve ses points de vie actuels en réserve. Le personnage entrant reprend ses propres points de vie conservés.

Un changement volontaire ne restaure donc pas automatiquement les personnages à leur valeur maximale de points de vie.

### 5.4 Capacité spéciale

Chaque personnage pourra disposer d'une capacité spéciale.

Dans la simulation de référence, une capacité spéciale offensive provisoire inflige 30 dégâts.

Cette valeur est uniquement une hypothèse de test.

Les effets définitifs, les conditions d'utilisation, les éventuels coûts et les temps de recharge restent à définir.

## 6. Élimination et remplacement forcé

Lorsqu'un personnage actif atteint zéro point de vie, il est éliminé.

Si le joueur possède encore un personnage vivant en réserve, il doit le déployer au début de son prochain tour.

Ce remplacement forcé est gratuit : il ne consomme pas l'action normale du joueur.

Après le remplacement, le joueur peut effectuer son action habituelle dans le même tour, dans la limite du délai de 15 secondes.

Si le joueur ne possède plus aucun personnage vivant, il est éliminé de la partie.

## 7. Gestion du temps et déconnexion

Le serveur contrôle le chronomètre de chaque tour.

En cas de déconnexion d'un joueur, le chronomètre continue de s'écouler.

À expiration du délai, le serveur doit déclencher une action automatique valide selon une règle qui reste à définir.

L'action automatique exacte et les conditions de reconnexion doivent être spécifiées avant leur implémentation.

## 8. Synchronisation et historique

Toutes les actions sont validées et résolues côté serveur.

Après chaque action :

- L'état du combat est actualisé.
- Les points de vie sont recalculés.
- Les éliminations et remplacements éventuels sont enregistrés.
- Le tour suivant est déterminé.
- Les clients reçoivent le nouvel état sans rechargement de page.

L'historique des actions doit être conservé en base de données afin de permettre le rejeu pas à pas d'une partie terminée.

## 9. Périmètre MVP et évolutions futures

### Inclus dans le MVP

- Partie à trois joueurs.
- Équipe de trois personnages par joueur.
- Un personnage actif et deux personnages en réserve.
- Attaque, défense, changement de personnage et capacité spéciale.
- Ciblage libre des adversaires.
- Tours séquentiels de 15 secondes.
- Élimination et condition de victoire.
- Synchronisation multijoueur.
- Historique et rejeu de partie.

### Hors MVP ou à spécifier ultérieurement

- Mode à quatre joueurs.
- Attaques multi-cibles.
- Événements dynamiques d'arène.
- Équilibrage définitif des personnages et des dégâts.
- Système définitif de coût et de recharge des capacités spéciales.

## 10. Référence de conception

Une simulation complète de 49 tours a été réalisée avec trois joueurs.

Elle est conservée dans `docs/SIMULATION_COMBAT_49_TOURS.md`.

Cette simulation sert de scénario de référence pour tester les règles, les changements de personnages, les éliminations et les conditions de victoire.

Les valeurs numériques utilisées pendant cette simulation ne constituent pas les valeurs définitives d'équilibrage.
