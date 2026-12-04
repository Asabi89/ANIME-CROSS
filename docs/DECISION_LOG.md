# Journal des décisions (`DECISION_LOG`)

Ce journal trace les décisions importantes (produit, organisation, technique) prises collectivement par l'équipe, ainsi que les décisions encore ouvertes.

---

## Décisions validées

| ID | Date | Domaine | Décision | Justification / Référence | Statut |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `DEC-001` | 2026-12-01 | Produit | Angle A — jeu de combat stratégique au tour par tour, équipes de 3 personnages, sélection libre (doublons autorisés) | Cadrage initial (`docs/PROJECT_BRIEF.md` v0.4) | Validé *(revue finale PR #3)* |
| `DEC-002` | 2026-12-01 | Gameplay | Choix simultanés d'actions et de cibles avec phase de résolution commune ; l'action d'un personnage éliminé pendant la résolution est tout de même exécutée | Équité et lisibilité tactique (`docs/PROJECT_BRIEF.md` §3.4) | Validé *(revue finale PR #3)* |
| `DEC-003` | 2026-12-04 | Gameplay | Chronomètre de décision fixé à **15 secondes** ; en cas de timeout, action (et cible si nécessaire) choisies aléatoirement | Harmonisation PR #3 (`docs/PROJECT_BRIEF.md` §3.2, §3.3, §7) | Validé *(revue finale PR #3)* |
| `DEC-004` | 2026-12-04 | Gameplay | Distinction entre **remplacement volontaire** (action du tour, subit l'attaque adverse) et **remplacement forcé après élimination** (entrée sans dégâts adverses) | Clarification PR #3 (`docs/PROJECT_BRIEF.md` §3.5) | Validé *(revue finale PR #3)* |
| `DEC-005` | 2026-12-01 | Organisation | Méthodologie **Scrumban** sur Trello (`Projet Semestriel`, 9 colonnes) + GitHub pour le code/docs/PR, sans doublon dans GitHub Projects | Simplicité et traçabilité pour 3 étudiants (`Prompt_.pdf`) | Validé |
| `DEC-006` | 2026-12-01 | Git | Stratégie de branches `main` + `develop` + branches de travail, Conventional Commits, exclusion de `consigne/` via `.gitignore` | Travail collaboratif propre (PR #1) | Validé |

---

## Décisions ouvertes (à trancher collectivement)

| ID | Domaine | Question à trancher | Référence |
| :--- | :--- | :--- | :--- |
| `OPEN-001` | Organisation | Attribution définitive des responsabilités principales entre les 3 membres | `docs/TEAM_STRUCTURE.md` · Carte Trello *Organisation d'équipe* |
| `OPEN-002` | Gameplay | Règles détaillées des actions (dégâts, effets, ordre de résolution, cible déjà éliminée) | `docs/PROJECT_BRIEF.md` §8 |
| `OPEN-003` | Gameplay | Critères de classement du mini-championnat 3 joueurs, tour de départage et transfert d'état des trios en finale 4 joueurs | `docs/PROJECT_BRIEF.md` §8 · Cartes Trello *Décision gameplay* |
| `OPEN-004` | Technique | Choix d'architecture, SGBD, protocole de synchronisation et structure applicative (à décider en J2/J3) | Jalon J2/J3 |
