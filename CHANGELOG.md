# Changelog

Toutes les évolutions notables du projet sont documentées dans ce fichier.
Le format suit [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/) et le versionnement sémantique [SemVer](https://semver.org/lang/fr/).

---

## [Unreleased]

### Added
- Mise en place des fondations documentaires complètes (`README.md`, `CONTRIBUTING.md`, `docs/TEAM_STRUCTURE.md`, `docs/AGILE_WORKFLOW.md`, `docs/GIT_WORKFLOW.md`, `docs/PRODUCT_BACKLOG.md`, `docs/ROADMAP.md`, `docs/DECISION_LOG.md`, `docs/MEETING_NOTES/README.md`).
- Ajout des templates GitHub (`PULL_REQUEST_TEMPLATE.md`, `feature_request.md`, `bug_report.md`, `task.md`).
- Documentation du modèle `.env.example`.

### Changed
- Harmonisation de `docs/PROJECT_BRIEF.md` en version `0.4` (chronomètre unifié à 15 secondes, clarification de la section 3.5 sur le remplacement volontaire vs forcé après élimination — PR #3).

---

## [0.1.0] - 2026-12-01

### Added
- Initialisation de l'arborescence du dépôt (`docs/`, `.github/`, `frontend/`, `backend/`, fichiers racine) via la PR #1 (`chore: initialize project repository structure`).
- Configuration initiale de `.gitignore` (exclusion de `consigne/`, `.env*`, fichiers OS et IDE).
- Création des branches `main` et `develop`.
