# ANIME-CROSS — Projet Semestriel RNCP

Jeu de combat stratégique au tour par tour inspiré des animés (Angle A), développé dans le cadre du projet semestriel RNCP par une équipe de trois étudiants.

> **Statut actuel** : Phase de cadrage et fondations organisationnelles. Aucune stack technique ni architecture applicative n'est figée avant validation collective.

---

## Présentation du concept

Chaque joueur constitue une équipe de **trois personnages** et s'affronte au tour par tour avec un système de **choix simultanés** (chronomètre de **15 secondes**) suivis d'une phase de résolution commune.

- **Formats prévus** : 1v1 (MVP), 3 joueurs (mini-championnat de 3 duels), 4 joueurs (2 demi-finales + finale).
- **Document de référence** : [`docs/PROJECT_BRIEF.md`](docs/PROJECT_BRIEF.md) (v0.4 — en attente de validation finale).

---

## Équipe

| Collaborateur | Identifiant GitHub | Identifiant Trello | Responsabilité |
| :--- | :--- | :--- | :--- |
| Idohou David | `@Asabi89` | `@idowuasabidavid` | *À valider collectivement* |
| Nathan (affog) | `@ENS-Studio` | `@affog` | *À valider collectivement* |
| Josué Calligny | `@johnwickone` | `@josuecalligny3` | *À valider collectivement* |

Voir [`docs/TEAM_STRUCTURE.md`](docs/TEAM_STRUCTURE.md) pour la proposition de répartition et les règles d'équilibre.

---

## Outils de collaboration

- **Trello (suivi opérationnel & Scrumban)** : https://trello.com/b/achkuX1K/projet-semestriel
- **GitHub (code, revues, documentation, Issues techniques)** : https://github.com/Asabi89/ANIME-CROSS

> Trello est notre source de vérité pour le suivi des tâches ; nous ne dupliquons pas le tableau dans GitHub Projects.

---

## Structure du dépôt

```text
ANIME-CROSS/
├── .github/
│   ├── ISSUE_TEMPLATE/      # Templates Feature, Bug, Task
│   ├── workflows/           # CI/CD (à configurer après choix de la stack)
│   └── PULL_REQUEST_TEMPLATE.md
├── backend/                 # Réservé (vide avant validation de l'architecture)
├── frontend/                # Réservé (vide avant validation de l'architecture)
├── docs/
│   ├── PROJECT_BRIEF.md     # Cadrage produit et règles du jeu
│   ├── TEAM_STRUCTURE.md    # Organisation de l'équipe (3 membres)
│   ├── AGILE_WORKFLOW.md    # Méthodologie Scrumban & règles Trello
│   ├── GIT_WORKFLOW.md      # Stratégie de branches & conventions Git
│   ├── PRODUCT_BACKLOG.md   # Backlog initial aligné sur Trello
│   ├── ROADMAP.md           # Jalons et étapes du semestre
│   ├── DECISION_LOG.md      # Journal des décisions validées / ouvertes
│   └── MEETING_NOTES/       # Comptes rendus de réunions
├── .env.example             # Modèle de variables d'environnement (sans secrets)
├── .gitignore
├── CHANGELOG.md
├── CONTRIBUTING.md
└── README.md
```

---

## Installation & démarrage

Les instructions d'installation technique seront ajoutées après la validation de la conception et de l'architecture (jalon J3).

Pour récupérer le dépôt dès maintenant :

```bash
git clone https://github.com/Asabi89/ANIME-CROSS.git
cd ANIME-CROSS
git checkout develop
```

---

## Contribuer

Consulte [`CONTRIBUTING.md`](CONTRIBUTING.md) et [`docs/GIT_WORKFLOW.md`](docs/GIT_WORKFLOW.md) avant d'ouvrir une branche ou une Pull Request.
