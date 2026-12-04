# Roadmap du semestre (`ROADMAP`)

**Source de vérité calendrier** : colonne `00 — Jalons & calendrier` et `02 — Sprint Backlog` du tableau Trello (https://trello.com/b/achkuX1K/projet-semestriel).  
*Aucune date fictive n'est ajoutée : seules les dates figurant sur le tableau Trello officiel sont indiquées.*

---

## 1. Jalons officiels (Trello)

| Jalon | Intitulé | Échéance Trello | Statut actuel |
| :--- | :--- | :--- | :--- |
| **J1** | Cadrage du studio, du gameplay et de l'Angle A | 10 nov. 2026 *(à clôturer)* | En revue finale (PR #3) |
| **J2** | Spécifications fonctionnelles et modèle de données | 17 nov. 2026 *(à rattraper)* | Prêt à commencer |
| **J3** | Architecture, maquettes et Go/No-Go | 24 nov. 2026 *(à rattraper)* | Prêt à commencer |
| **Sprint 1** | Fondations et frameworks v0.1.0 | 8 déc. 2026 | En cours |
| **J4 / Sprint 2** | Tranche verticale jouable & démonstration intégrée multijoueur | 22 déc. 2026 | Planifié |
| **Sprint 3** | Complétude, qualité et intégrations | 5 janv. 2027 | Planifié |
| **J5** | Gel, recette finale, RGAA et documentation | 15 janv. 2027 | Planifié |
| **Rendu final** | Dépôt final des 9 rendus | **19 janv. 2027** | Planifié |
| **Soutenance** | Soutenance finale | **26 janv. 2027** | Planifié |

---

## 2. Grandes étapes du projet

| Étape | Objectif | Livrables clés | Responsables | Dépendances | Critères de validation |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1. Cadrage & organisation** | Poser les fondations équipe, Scrumban, Trello et GitHub | `PROJECT_BRIEF.md`, `TEAM_STRUCTURE.md`, `AGILE_WORKFLOW.md`, `GIT_WORKFLOW.md`, templates GitHub | Collectif *(à valider)* | Aucune | Fondations validées en PR et synchronisées avec Trello |
| **2. Analyse des besoins** | Clarifier les règles ouvertes (actions, 3J/4J, timeout, égalité) | Règles détaillées + `PRODUCT_BACKLOG.md` priorisé | Collectif *(à valider)* | Étape 1 | Décisions `OPEN-002` et `OPEN-003` tranchées dans `DECISION_LOG.md` |
| **3. Spécifications fonctionnelles (J2)** | Définir les parcours, machine à états, modèle de données et contrat d'API | Spécifications, MCD/MLD, contrat d'API initial | Collectif *(à valider)* | Étape 2 | Modèle de données et états validés par l'équipe |
| **4. Conception & architecture (J3)** | Concevoir l'architecture technique et les maquettes avant de coder | Architecture, ADR, maquettes, Go/No-Go | Collectif *(à valider)* | Étape 3 | Validation Go/No-Go avant tout développement |
| **5. Développement (Sprints 1 à 3)** | Implémenter les fondations, le MVP 1v1 puis les formats multijoueurs et intégrations | Code versionné, PRs relues, démo J4 | Collectif *(tous contribuent)* | Étape 4 | Tranche verticale jouable à J4 puis périmètre complet |
| **6. Tests & corrections (J5)** | Vérifier la robustesse, la sécurité, les cas limites et l'accessibilité | Cahiers de tests, suivi d'anomalies, recette | Collectif *(à valider)* | Étape 5 | Aucun bug bloquant ouvert, critères d'acceptation validés |
| **7. Documentation** | Produire la documentation technique, utilisateur et qualité | Dossier final, docs techniques, guide utilisateur | Collectif *(à valider)* | Étapes 5–6 | Documentation complète, relue et accessible |
| **8. Préparation soutenance** | Préparer le support de présentation et la démonstration de secours | Slides + vidéo de démonstration | Collectif | Étapes 6–7 | Répétition chronométrée validée |
| **9. Livraison finale** | Déposer l'ensemble des livrables et soutenir le projet | 9 rendus (19 janv. 2027) + soutenance (26 janv. 2027) | Collectif | Étape 8 | Dépôt confirmé avant échéance |
