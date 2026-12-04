# Workflow Git et conventions (`GIT_WORKFLOW`)

**Dépôt GitHub** : https://github.com/Asabi89/ANIME-CROSS

---

## 1. Stratégie de branches

Nous utilisons une stratégie simple et lisible pour trois collaborateurs :

| Branche | Rôle |
| :--- | :--- |
| `main` | Version stable et validée collectivement (jalons, releases). **Aucun push direct.** |
| `develop` | Branche d'intégration commune des travaux validés par Pull Request. |
| `feature/<nom>` | Développement d'une nouvelle fonctionnalité. |
| `fix/<nom>` | Correction d'un bug ou d'une anomalie. |
| `docs/<nom>` | Ajout ou mise à jour de documentation. |
| `chore/<nom>` | Maintenance, outillage, configuration du dépôt. |
| `release/<x.y.z>` | Préparation d'une version stable si nécessaire. |

> Les branches personnelles existantes (`david`, `Nathan`, `johnwickone`) servent uniquement au démarrage ; pour chaque nouvelle tâche, privilégier une branche courte par sujet (`feature/*`, `fix/*`, `docs/*`) créée depuis `develop`, puis supprimée après fusion.

---

## 2. Protection de la branche principale (`main`)

Règles cibles à activer sur GitHub (*Settings → Branches → Branch protection rules*) :
- Interdire les push directs sur `main`.
- Exiger une **Pull Request** pour toute fusion dans `main`.
- Exiger au moins **1 approbation (`Approve`)** d'un autre membre de l'équipe.
- Exiger la réussite des contrôles CI (une fois les workflows GitHub Actions configurés).

---

## 3. Conventional Commits

Tous les commits et titres de Pull Requests suivent le format [Conventional Commits](https://www.conventionalcommits.org/) en anglais :

```text
<type>(<scope optionnel>): <description courte à l'impératif>
```

| Type | Usage | Exemple |
| :--- | :--- | :--- |
| `feat` | Nouvelle fonctionnalité | `feat: add turn timer resolution` |
| `fix` | Correction de bug | `fix: prevent action on eliminated fighter` |
| `docs` | Documentation uniquement | `docs: harmonize project brief and game rules (v0.4)` |
| `refactor` | Refactoring sans changement fonctionnel | `refactor: simplify combat state transitions` |
| `test` | Ajout ou correction de tests | `test: add timeout action unit tests` |
| `chore` | Configuration, structure, maintenance | `chore: initialize project repository structure` |
| `ci` | Workflows GitHub Actions | `ci: add pull request validation check` |

---

## 4. Commits signés (SSH ou GPG)

Pour garantir l'authenticité des contributions, chaque membre est encouragé à signer ses commits (méthode la plus simple : **clé SSH**).

```bash
# Configurer la signature SSH dans Git (après avoir ajouté sa clé publique comme Signing Key sur GitHub)
git config --global gpg.format ssh
git config --global user.signingkey ~/.ssh/id_ed25519.pub
git config --global commit.gpgsign true

# Vérifier une signature dans l'historique
git log --show-signature -n 3
```

---

## 5. Pull Requests & revues

Chaque Pull Request doit :
- Cibler **`develop`** (sauf promotion d'un jalon `develop` → `main`).
- Utiliser le template `.github/PULL_REQUEST_TEMPLATE.md`.
- Référencer la carte Trello et/ou l'Issue GitHub associée.
- Expliquer clairement les modifications et les vérifications effectuées.
- Être relue par au moins **un autre membre** avant fusion.

---

## 6. Bonnes pratiques quotidiennes

- **Secrets & `.env`** : `.env*` et `consigne/` sont ignorés via `.gitignore`. Ne jamais commiter de mot de passe, clé API ou jeton. Documenter les variables attendues dans `.env.example`.
- **Gestion des conflits** : mettre à jour sa branche régulièrement (`git fetch origin && git merge origin/develop` ou `git rebase origin/develop`), résoudre les conflits localement et tester avant de pousser.
- **Historique propre** : utiliser `git commit --fixup <sha>` ou le **Squash and merge** sur les PR comportant de nombreux petits commits intermédiaires.
- **Nettoyage** : supprimer les branches locales et distantes une fois la PR fusionnée (`git branch -d <branche>` et `git push origin --delete <branche>`).
