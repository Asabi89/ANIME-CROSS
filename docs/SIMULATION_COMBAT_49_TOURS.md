# ANIME-CROSS — Simulation de combat de référence

## 1. Objectif de la simulation

Cette simulation a pour objectif de tester le fonctionnement du système de combat d'ANIME-CROSS dans une partie réunissant trois joueurs.

Elle permet d'observer :

- L'enchaînement des tours.
- Le ciblage libre entre adversaires.
- Les attaques et capacités spéciales.
- Le fonctionnement de la défense.
- Les changements volontaires de personnages.
- Les remplacements forcés.
- Les éliminations successives.
- La condition de victoire.

Cette simulation constitue un premier test fonctionnel théorique du gameplay. Elle ne représente pas encore un test technique du moteur de jeu.

## 2. Configuration initiale

Trois joueurs participent à la partie.

Chaque joueur possède trois personnages :

- Un personnage actif.
- Deux personnages en réserve.

Chaque personnage commence avec 100 points de vie.

Il y a donc trois combattants actifs sur le terrain au début du combat.

## 3. Hypothèses numériques de test

Les valeurs suivantes ont été utilisées uniquement pour permettre le déroulement de la simulation.

| Mécanique                   | Valeur testée |
| --------------------------- | ------------: |
| Points de vie initiaux      |        100 PV |
| Attaque normale             |     20 dégâts |
| Capacité spéciale offensive |     30 dégâts |
| Réduction de la défense     |          50 % |
| Durée d'un tour             |   15 secondes |

La capacité spéciale a été modélisée comme une attaque offensive provisoire.

Aucun coût en énergie ni temps de recharge n'a été appliqué pendant cette simulation.

Ces paramètres ne sont pas considérés comme définitifs.

## 4. Déroulement général

La partie s'est déroulée sur 49 tours, dans un ordre de passage cyclique :

Joueur 1 → Joueur 2 → Joueur 3.

Après chaque action, le serveur théorique applique immédiatement son résultat et passe au joueur suivant.

Les joueurs peuvent librement cibler l'un des deux adversaires encore en jeu.

Les personnages éliminés ne peuvent pas revenir dans le combat.

Les personnages changés volontairement conservent leurs points de vie en réserve.

Lorsqu'un personnage actif est éliminé, son propriétaire déploie gratuitement un personnage vivant en réserve au début de son prochain tour, puis réalise son action normale.

## 5. Événements importants de la simulation

### Première phase — Premières éliminations

Les joueurs commencent à se concentrer sur leurs adversaires.

Le joueur 2 perd son premier personnage au tour 10.

Il déploie gratuitement son deuxième personnage au tour 11 et poursuit le combat.

Le joueur 1 perd son premier personnage au tour 20.

Il déploie son deuxième personnage au tour 22.

### Deuxième phase — Gestion des réserves

Le joueur 3 réalise un changement volontaire de personnage au tour 18.

Le personnage retiré conserve ses points de vie en réserve.

Les capacités spéciales offensives du joueur 1 contribuent ensuite à affaiblir les personnages du joueur 3.

Le joueur 3 perd son deuxième personnage au tour 31.

Il déploie son dernier personnage au tour 33.

Le joueur 1 perd son deuxième personnage au tour 36 et déploie son dernier personnage au tour 37.

### Troisième phase — Derniers personnages

Au tour 37, le joueur 1 utilise une capacité spéciale offensive contre le joueur 2.

Le joueur 2 tombe à 60 PV.

Au tour 38, le joueur 2 répond avec sa capacité spéciale contre le joueur 1, qui tombe à 70 PV.

Les attaques normales suivantes réduisent progressivement les points de vie du joueur 2.

Au tour 41, le joueur 2 utilise la défense. Au tour 42, une attaque du joueur 3 lui inflige seulement 10 dégâts grâce à cette défense.

Au tour 43, le dernier personnage actif du joueur 2 est éliminé. Le joueur 2 déploie alors son dernier personnage, qui possède 20 PV, au début du tour 44.

Le joueur 2 utilise une capacité spéciale contre le joueur 1, puis est définitivement éliminé au tour 45 par une attaque du joueur 3.

### Dernière phase — Duel final

Il ne reste que les joueurs 1 et 3.

Au tour 46, le joueur 1 utilise une capacité spéciale contre le joueur 3.

Au tour 47, le joueur 3 riposte avec sa capacité spéciale.

Au tour 48, le joueur 1 utilise à nouveau sa capacité spéciale.

Les deux joueurs terminent alors à 10 PV.

Au tour 49, le joueur 3 lance une attaque normale contre le joueur 1.

Le joueur 1 atteint zéro point de vie et est éliminé.

## 6. Résultat final

| Joueur   | Personnages éliminés | PV du dernier personnage | Résultat  |
| -------- | -------------------: | -----------------------: | --------- |
| Joueur 1 |                    3 |                        0 | Éliminé   |
| Joueur 2 |                    3 |                        0 | Éliminé   |
| Joueur 3 |                    2 |                       10 | Vainqueur |

**Vainqueur : Joueur 3**

La partie s'est terminée au tour 49.

Le joueur 3 remporte la partie avec 10 PV sur son dernier personnage.

## 7. Observations

### 7.1 Ciblage libre

Le ciblage libre permet aux joueurs de choisir leur adversaire en fonction de la situation.

Cette mécanique peut favoriser des stratégies de concentration des attaques et des alliances temporaires.

Elle devra être conservée dans les prochains tests.

### 7.2 Capacités spéciales

Les capacités spéciales à 30 dégâts ont eu un impact important sur le déroulement du combat.

Elles ont été utilisées sans coût ni recharge.

Il faudra étudier un système de limitation afin d'éviter qu'elles deviennent systématiquement plus rentables que les attaques normales.

### 7.3 Défense

La réduction de 50 % des dégâts a permis au joueur 2 de survivre à une attaque supplémentaire.

Il faudra toutefois tester explicitement le comportement de la défense contre les capacités spéciales.

### 7.4 Gestion des réserves

La conservation des points de vie des personnages retirés permet de donner une importance stratégique au changement volontaire.

Le remplacement forcé gratuit permet de poursuivre le combat sans pénaliser une seconde fois le joueur dont le personnage vient d'être éliminé.

### 7.5 Durée des tours

Le délai de 15 secondes favorise un rythme dynamique.

Il devra être testé dans une version jouable afin de vérifier qu'il laisse suffisamment de temps pour sélectionner une action et une cible.

## 8. Limites de la simulation

Cette simulation ne permet pas de conclure définitivement à l'équilibrage du jeu.

Plusieurs éléments restent à tester :

- Les coûts et temps de recharge des capacités spéciales.
- Les différents types de capacités spéciales.
- L'application de la défense aux capacités spéciales.
- L'action automatique déclenchée à expiration du délai.
- Le comportement des joueurs qui changent volontairement de personnage à faible PV.
- L'équilibre des différents archétypes de combattants.

## 9. Conclusion

Cette première simulation confirme que le format à trois joueurs, avec un personnage actif par joueur et deux personnages en réserve, peut être utilisé pour construire une boucle de combat complète.

Elle fournit un scénario de référence pour les futurs tests du moteur de combat.

Les valeurs de dégâts utilisées restent provisoires et devront être validées par des essais complémentaires.
