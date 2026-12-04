# PROJECT_BRIEF.md

**Projet semestriel — Version 0.4**
**Dernière mise à jour : 4 décembre 2026**
**Statut : document de cadrage en attente de validation finale**

---

## 1. Présentation du projet

### Concept

Le projet consiste à développer un jeu de combat stratégique au tour par tour. Chaque joueur constitue une équipe de trois personnages et doit prendre des décisions tactiques pour éliminer les personnages adverses.

Le jeu repose sur un système de choix simultanés : les joueurs sélectionnent leurs actions et leurs cibles sans connaître les choix de leurs adversaires. Les actions sont ensuite résolues pendant une phase commune.

### Public cible

Le jeu s'adresse aux personnes appréciant :

- Les jeux de stratégie et de combat.
- La prise de décision tactique.
- Les affrontements compétitifs entre plusieurs joueurs.

### Durée d'une partie

**Hypothèse actuelle :** 10 à 20 minutes par affrontement.

Cette durée reste à confirmer lors des tests.

### Rejouabilité

La rejouabilité repose notamment sur :

- La possibilité de composer librement son équipe.
- La diversité des personnages et de leurs actions.
- Les différentes configurations de joueurs.
- Les choix tactiques et les cibles sélectionnées à chaque tour.

---

## 2. Concept de gameplay — Angle A

Le jeu repose sur des affrontements stratégiques où chaque joueur contrôle une équipe de trois personnages.

À chaque tour :

1. Les joueurs sélectionnent une action pour leur personnage actif.
2. Ils choisissent une cible lorsque l'action le nécessite.
3. Les choix sont effectués simultanément, sans connaître ceux des adversaires.
4. Les actions sont ensuite résolues.
5. Les dégâts sont appliqués et les personnages peuvent être éliminés.
6. Un personnage éliminé peut être remplacé par un autre membre de son équipe.

Le but est d'éliminer l'ensemble des personnages de l'équipe adverse.

---

## 3. Règles de base validées

### 3.1 Composition des équipes

- Chaque joueur possède une équipe de trois personnages.
- La sélection des personnages est libre.
- Plusieurs joueurs peuvent sélectionner le même personnage.
- Les personnages éliminés ne peuvent plus participer au combat.

### 3.2 Déroulement d'un tour

- Les joueurs choisissent leurs actions simultanément.
- Les joueurs choisissent également une cible lorsque leur action le nécessite.
- Les choix sont effectués avant la résolution des actions.
- Un chronomètre de 15 secondes est prévu pour effectuer les choix.

### 3.3 Gestion du chronomètre

Si un joueur ne sélectionne aucune action avant la fin du chronomètre :

- Une action est choisie aléatoirement.
- Une cible est également choisie aléatoirement lorsque l'action nécessite une cible.

Les modalités précises de sélection aléatoire restent à définir.

### 3.4 Résolution des actions

- Les actions sélectionnées sont exécutées pendant la phase de résolution.
- Si plusieurs joueurs ciblent le même personnage, les effets de leurs actions sont appliqués à ce personnage.
- Un personnage est éliminé lorsque ses points de vie atteignent zéro ou passent en dessous.
- **Une action déjà sélectionnée est tout de même exécutée si le personnage qui devait l'effectuer est éliminé avant son exécution.**

Cette dernière règle est validée : l'élimination d'un personnage pendant la résolution n'annule donc pas automatiquement l'action qu'il avait sélectionnée auparavant.

### 3.5 Élimination et remplacement

- Un personnage est éliminé lorsque ses points de vie sont inférieurs ou égaux à zéro.
- Un personnage éliminé ne peut plus être utilisé.
- **Remplacement volontaire** : un joueur peut choisir de remplacer son personnage actif comme action du tour. Si l'adversaire décide d'attaquer pendant ce tour, les dégâts de l'attaque sont bien appliqués.
- **Remplacement forcé après élimination** : lorsqu'un personnage actif est éliminé et que le joueur le remplace par un autre membre de son équipe, le personnage entrant ne subit pas de dégâts pendant cette phase de remplacement (l'adversaire ne peut pas attaquer à ce moment-là).

### 3.6 Condition de victoire

Un joueur remporte un affrontement lorsqu'il a éliminé les trois personnages de son adversaire.

En cas d'égalité, un tour de départage est prévu. Ses modalités restent à définir.

---

## 4. Formats de jeu validés

### 4.1 Format à deux joueurs — 1v1

- Deux joueurs s'affrontent.
- Chaque joueur dispose d'une équipe de trois personnages.
- Le premier joueur à éliminer les trois personnages adverses remporte l'affrontement.

### 4.2 Format à trois joueurs

Le format retenu est un mini-championnat composé de trois affrontements :

| Affrontement | Joueurs    |
| ------------ | ---------- |
| 1            | A contre B |
| 2            | B contre C |
| 3            | C contre A |

Le classement final et les éventuels critères de départage restent à définir.

### 4.3 Format à quatre joueurs

Le format retenu repose sur un tableau à élimination directe :

- Deux demi-finales.
- Une finale entre les deux vainqueurs.

La possibilité d'organiser un match pour la troisième place reste à confirmer.

---

## 5. Périmètre du MVP

Le MVP doit permettre de jouer une partie complète avec les mécaniques fondamentales.

### Fonctionnalités indispensables

- Création ou identification des joueurs selon le fonctionnement retenu.
- Sélection d'une équipe de trois personnages.
- Gestion des points de vie.
- Gestion du personnage actif.
- Sélection d'une action.
- Sélection d'une cible lorsque nécessaire.
- Chronomètre de 15 secondes.
- Sélection aléatoire d'une action et d'une cible en cas de timeout, lorsque nécessaire.
- Résolution des actions.
- Application des dégâts.
- Élimination des personnages.
- Remplacement d'un personnage éliminé.
- Détection de la victoire.
- Gestion du format 1v1.

### Fonctionnalités à envisager après validation du MVP

- Formats à trois et quatre joueurs.
- Système de classement.
- Historique des parties.
- Statistiques des joueurs.
- Équilibrage avancé des personnages.
- Améliorations visuelles et animations supplémentaires.

Le périmètre définitif dépendra du temps disponible et des contraintes techniques.

---

## 6. Risques identifiés

| Risque                               | Conséquence possible                    | Prévention                                          |
| ------------------------------------ | --------------------------------------- | --------------------------------------------------- |
| Règles de combat incomplètes         | Incohérences pendant les parties        | Finaliser les règles avant le développement complet |
| Résolution des actions complexe      | Bugs et résultats inattendus            | Définir précisément les étapes de résolution        |
| Mauvais équilibrage                  | Personnages trop puissants ou inutiles  | Effectuer des tests et ajustements                  |
| Gestion du chronomètre               | Actions manquantes ou blocage d'un tour | Tester les cas de timeout                           |
| Dépassement du périmètre             | Retard sur les livrables                | Prioriser le MVP                                    |
| Difficulté à gérer plusieurs joueurs | Complexité supplémentaire               | Commencer par le format 1v1                         |

---

## 7. Décisions validées

| Sujet                          | Décision retenue                                                                   | Statut                   |
| ------------------------------ | ---------------------------------------------------------------------------------- | ------------------------ |
| Équipe                         | Trois personnages par joueur                                                       | Validé                   |
| Sélection                      | Sélection libre, doublons autorisés                                                | Validé                   |
| Durée de décision              | 15 secondes                                                                        | Validé                   |
| Choix des actions              | Choix simultanés                                                                   | Validé                   |
| Format 3 joueurs               | Mini-championnat de trois duels                                                    | Validé                   |
| Format 4 joueurs               | Deux demi-finales puis une finale                                                  | Validé                   |
| Égalité                        | Tour de départage                                                                  | Validé dans son principe |
| Élimination                    | Personnage éliminé à 0 PV ou moins                                                 | Validé                   |
| Cible commune                  | Les effets des actions ciblant le même personnage lui sont appliqués               | Validé                   |
| Action d'un personnage éliminé | L'action déjà sélectionnée est exécutée malgré son élimination avant son exécution | Validé                   |
| Timeout                        | Action choisie aléatoirement si aucune action n'est sélectionnée                   | Validé                   |
| Cible en timeout               | Cible choisie aléatoirement si l'action nécessite une cible                        | Validé                   |
| Remplacement                   | Volontaire en action de tour (dégâts subis si attaque) ou après élimination (sans attaque adverse) | Validé                   |
| Victoire                       | Élimination des trois personnages adverses                                         | Validé                   |

---

## 8. Décisions encore ouvertes

Les points suivants nécessitent encore une discussion et une validation collective.

### Règles de combat

- Quelles actions sont disponibles pour chaque personnage ?
- Chaque action possède-t-elle des dégâts, des effets ou des conditions particulières ?
- Certaines actions peuvent-elles ne pas nécessiter de cible ?
- Comment gérer une action dont la cible a déjà été éliminée au moment de son exécution ?
- Comment départager les actions si plusieurs effets doivent être appliqués dans un ordre précis ?
- Comment sélectionner aléatoirement une action et une cible : parmi toutes les possibilités ou uniquement parmi les choix encore valides ?
- Que se passe-t-il si un joueur n'a plus de cible valide ?

### Gestion des tours

- Le chronomètre de 15 secondes est-il strictement identique pour tous les joueurs ?
- Que se passe-t-il si un joueur n'a pas terminé son choix de cible à la fin du chronomètre ?
- À quel moment exact un joueur peut-il remplacer son personnage éliminé ?
- Le remplacement intervient-il immédiatement après l'élimination ou au début du tour suivant ?

### Formats de jeu

- Quels critères permettent de classer les joueurs dans le mini-championnat à trois ?
- Comment départager deux joueurs ayant le même nombre de victoires ?
- Le format à quatre joueurs prévoit-il un match pour la troisième place ?
- Comment fonctionne précisément le tour de départage en cas d'égalité ?

### Contenu et périmètre

- Quels personnages seront disponibles dans le MVP ?
- Combien d'actions chaque personnage possédera-t-il ?
- Quelle sera la durée réelle moyenne d'une partie après les premiers tests ?
- Les formats à trois et quatre joueurs seront-ils intégrés au MVP ou reportés à une version ultérieure ?

---

## 9. Critères d'acceptation du MVP

Le MVP pourra être considéré comme fonctionnel lorsque :

- Un joueur peut constituer une équipe de trois personnages.
- Deux joueurs peuvent lancer un affrontement.
- Chaque joueur peut sélectionner une action et une cible.
- Les choix sont effectués simultanément.
- Le système gère correctement le chronomètre.
- Le système choisit une action et une cible aléatoires en cas de timeout, lorsque nécessaire.
- Les actions sélectionnées sont correctement résolues, y compris lorsqu'un personnage est éliminé avant leur exécution.
- Les points de vie sont correctement mis à jour.
- Les personnages sont éliminés lorsque leurs points de vie atteignent zéro ou moins.
- Les personnages éliminés peuvent être remplacés.
- Le système détecte correctement le vainqueur.

---

**Fin du document — PROJECT_BRIEF v0.4**
