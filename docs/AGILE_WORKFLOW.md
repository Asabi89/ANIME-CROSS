# Méthodologie Agile — Scrumban (`AGILE_WORKFLOW`)

**Tableau Trello de référence** : https://trello.com/b/achkuX1K/projet-semestriel  
**Source interne** : aligné sur la carte Trello *Règles de fonctionnement Scrumban — planning, flux et qualité* et sur `Prompt_.pdf`.

---

## 1. Principe général & articulation des outils

Nous appliquons une approche **Scrumban** légère adaptée à une équipe de trois étudiants :

- **Trello** : outil principal de suivi opérationnel (*qui fait quoi, quand, et où en est le travail*).
- **GitHub** : outil technique (*code, branches, Issues techniques, Pull Requests, revues et documentation*).
- **Zéro doublon** : nous n'utilisons pas GitHub Projects en parallèle. Les cartes Trello liées au développement contiennent un lien vers leur Issue / Pull Request GitHub, et inversement.

---

## 2. Structure du tableau Trello (9 colonnes)

| Colonne | Rôle |
| :--- | :--- |
| `00 — Jalons & calendrier` | Jalons officiels (J1 à J5, dépôt final, soutenance) et échéances réelles |
| `01 — Product Backlog` | User Stories, tâches techniques, QA et décisions ouvertes priorisées |
| `02 — Sprint Backlog` | Objectifs et périmètre des sprints / périodes de travail |
| `03 — Prêt à commencer` | Cartes respectant la *Definition of Ready* prêtes à être prises |
| `04 — En cours` | Tâches activement travaillées (limite WIP respectée) |
| `05 — À tester / Revue` | Travail terminé en attente de revue croisée / validation |
| `06 — Terminé` | Tâches respectant tous les critères de la *Definition of Done* |
| `07 — Revues & rétrospectives` | Bilans de fin de sprint et règles Scrumban |
| `08 — Bloqué` | Tâches bloquées (avec cause du blocage et aide attendue en commentaire) |

**Flux standard** : `01` → `02` → `03` → `04` → `05` → `06` *(passage possible par `08 — Bloqué` depuis toute étape opérationnelle, puis retour à la colonne d'origine au déblocage)*.

---

## 3. Rythme hebdomadaire

Pas de réunion quotidienne obligatoire : un rythme léger en trois temps suffit.

1. **Début de semaine — Planning** : revoir les priorités, choisir les cartes du Sprint Backlog, vérifier les dépendances et confirmer les responsables.
2. **Pendant la semaine — Exécution en flux continu** : déplacer les cartes en temps réel, signaler immédiatement tout blocage dans `08 — Bloqué`, ouvrir les PR dès qu'une tâche est prête à être relue.
3. **Fin de semaine / fin de sprint — Revue & rétrospective** :
   - Démontrer ce qui est réellement terminé et vérifier les critères d'acceptation.
   - Reporter explicitement les tâches inachevées.
   - Rétrospective courte : *Ce qui a bien fonctionné / Ce qui a posé problème / 1 à 2 améliorations concrètes*.

---

## 4. Hiérarchie, priorités et limite WIP

- **Hiérarchie** : `Projet → Epic → Feature → User Story → Task`
- **Priorités** *(inscrites dans la description des cartes, sans détourner les labels)* :
  - `P0` : Bloquant ou indispensable
  - `P1` : Important
  - `P2` : Normal
  - `P3` : Facultatif
- **Labels recommandés** : `Feature`, `Bug`, `Documentation`, `Recherche`, `Task`, `Urgent`, `Bloqué`.
- **Limite de travail en cours (WIP)** : **1 tâche principale en cours par personne** *(maximum 3 cartes simultanées dans `04 — En cours` pour l'équipe)*. Finir une tâche avant d'en commencer une nouvelle.

---

## 5. Definition of Ready (DoR)

Une carte peut entrer dans **`03 — Prêt à commencer`** lorsque :
- [ ] Son objectif est clair et compréhensible.
- [ ] Sa description est suffisamment précise.
- [ ] Son responsable est identifié et validé.
- [ ] Sa priorité (`P0`–`P3`) est renseignée.
- [ ] Ses critères d'acceptation et ses dépendances sont connus.

## 6. Definition of Done (DoD)

Une carte peut passer dans **`06 — Terminé`** lorsque :
- [ ] Le travail demandé est réalisé.
- [ ] Tous les critères d'acceptation sont vérifiés.
- [ ] Les tests ou vérifications nécessaires sont effectués.
- [ ] La documentation est mise à jour si nécessaire.
- [ ] La Pull Request est relue et approuvée par au moins un autre membre (lorsque applicable).
- [ ] La carte Trello est mise à jour avec le lien vers la PR / Issue GitHub.
