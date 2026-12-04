# Guide de contribution — ANIME-CROSS

Ce guide décrit les étapes simples à suivre pour contribuer proprement au dépôt. Pour les règles détaillées, voir [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) et [`docs/AGILE_WORKFLOW.md`](docs/AGILE_WORKFLOW.md).

---

## 1. Cloner le dépôt

```bash
git clone https://github.com/Asabi89/ANIME-CROSS.git
cd ANIME-CROSS
```

## 2. Synchroniser son dépôt local avant de commencer

```bash
git checkout develop
git pull origin develop
```

## 3. Créer une branche dédiée

Ne jamais travailler directement sur `main` (ni pousser des travaux non relus directement sur `develop`).

```bash
# Convention : feature/<nom>, fix/<nom>, docs/<nom>, chore/<nom>
git checkout -b feature/nom-de-la-tache
```

## 4. Travailler sur une tâche / Issue

- Vérifier que la carte Trello correspondante est déplacée dans **`04 — En cours`**.
- Si la tâche nécessite une traçabilité technique, lier la carte Trello et l'Issue GitHub correspondante.
- Ne jamais commiter de secrets (`.env`, clés API, identifiants).

## 5. Faire des commits propres (Conventional Commits)

Format attendu : `<type>: <description courte en anglais>`

```bash
git status
git add <fichiers>
git commit -m "docs: update git workflow documentation"
```

Types autorisés : `feat`, `fix`, `docs`, `refactor`, `test`, `chore`, `ci`.

## 6. Mettre à jour et pousser sa branche

```bash
git fetch origin
git merge origin/develop
git push -u origin feature/nom-de-la-tache
```

## 7. Ouvrir une Pull Request

1. Ouvrir une PR vers **`develop`** (ou vers `main` uniquement pour une release / jalon validé).
2. Remplir le template de PR (objectif, changements, tests/vérifications, lien Trello / Issue).
3. Assigner au moins un autre membre de l'équipe en **Reviewer** (`@Asabi89`, `@ENS-Studio`, `@johnwickone`).
4. Déplacer la carte Trello dans **`05 — À tester / Revue`**.

## 8. Participer aux revues de code

- Relire avec bienveillance, clarté et rigueur.
- Vérifier les critères d'acceptation de la carte Trello / Issue avant d'approuver (`Approve`).
- Après fusion, supprimer la branche fusionnée et déplacer la carte Trello dans **`06 — Terminé`**.
