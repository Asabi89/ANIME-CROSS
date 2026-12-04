# Product Backlog initial (`PRODUCT_BACKLOG`)

**Source de vérité opérationnelle** : tableau Trello https://trello.com/b/achkuX1K/projet-semestriel  
*Ce document offre une vue synthétique versionnée du backlog alignée sur Trello et `docs/PROJECT_BRIEF.md` (v0.4). Toute mise à jour quotidienne de statut se fait d'abord sur Trello.*

---

## 1. Cadrage, organisation & gouvernance (`P0`)

| Élément | Statut Trello | Responsable | Référence |
| :--- | :--- | :--- | :--- |
| `J1 — Valider le studio, le gameplay et l'Angle A` | `05 — À tester / Revue` | Collectif *(PR #3)* | PR #3 (`docs/PROJECT_BRIEF.md` v0.4) |
| `Q2 — Mettre en place le dépôt et les conventions Git` | `04 — En cours` | David, affog | PR #1, branche `docs/project-foundations` |
| `Organisation d'équipe — répartition des responsabilités à valider` | `01 — Product Backlog` | *À valider collectivement* | `docs/TEAM_STRUCTURE.md` |
| `Décision gameplay — Mode à 3 joueurs (bloquant)` | `01 — Product Backlog` | *À valider collectivement* | `docs/DECISION_LOG.md` (`OPEN-003`) |
| `Décision gameplay — Finale 2v2, état des trios et égalité` | `01 — Product Backlog` | *À valider collectivement* | `docs/DECISION_LOG.md` (`OPEN-003`) |

---

## 2. Conception & architecture (`P0` — avant développement)

| Élément | Statut Trello | Responsable |
| :--- | :--- | :--- |
| `J2/J3 — Concevoir le modèle de données et l'architecture` | `03 — Prêt à commencer` | *À valider collectivement* |
| `TECH — Définir l'architecture et le modèle de données` | `01 — Product Backlog` | *À valider collectivement* |
| `Prototype — Démontrer une boucle de tour (après Go/No-Go J3)` | `01 — Product Backlog` | *À valider collectivement* |

---

## 3. User Stories produit — Combat & MVP (`P0` / `P1`)

| User Story (Trello `01 — Product Backlog`) | Priorité proposée | Périmètre |
| :--- | :---: | :--- |
| `US — Choisir un combattant` (composition d'une équipe de 3) | `P0` | MVP |
| `US — Consulter les actions disponibles` | `P0` | MVP |
| `US — Attaquer un adversaire` | `P0` | MVP |
| `US — Se défendre` | `P1` | MVP / Post-MVP *(à confirmer)* |
| `US — Esquiver une attaque` | `P1` | MVP / Post-MVP *(à confirmer)* |
| `US — Utiliser une attaque spéciale` | `P1` | MVP / Post-MVP *(à confirmer)* |
| `US — Gérer les tours de combat` (choix simultanés + résolution + remplacement) | `P0` | MVP |
| `US — Limiter la durée d'un tour` (chronomètre 15s + action/cible aléatoire) | `P0` | MVP |
| `US — Consulter et rejouer l'historique` | `P1` | Post-MVP / Angle A |

---

## 4. Qualité, sécurité & robustesse (`P0` / `P1`)

| Élément (Trello `01 — Product Backlog`) | Priorité proposée |
| :--- | :---: |
| `TECH — Sécuriser la validation des actions` (serveur arbitre) | `P0` |
| `QA — Tester les règles et les cas limites` (timeout, cible éliminée, égalité) | `P0` |
