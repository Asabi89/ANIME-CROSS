# Workflow Git et GitHub

GitHub héberge le code et la documentation durable. Trello suit les tâches ; le
lien entre une carte et une Pull Request est ajouté lorsqu'il est pertinent.
Le workflow complète les règles d'architecture existantes sans remplacer les
consignes de contribution.

## Branches et protection de `main`

- `main` contient l'état partagé validé. Aucun push direct n'y est autorisé.
- Toute modification passe par une Pull Request (PR) relue par au moins un
  autre membre de l'équipe ; l'auteur ne valide pas sa propre PR.
- La branche `main` doit être protégée dans les paramètres GitHub pour imposer
  les PR. L'état actuel de ces paramètres n'est pas vérifié par ce document.
- Créer des branches courtes à partir de `main`, avec un nom en minuscules,
  sans espaces, et des segments séparés par des tirets :

| Type | Convention | Exemple |
| --- | --- | --- |
| Fonctionnalité | `feature/<sujet>` | `feature/match-state` |
| Correction | `fix/<sujet>` | `fix/request-json` |
| Documentation | `docs/<sujet>` | `docs/team-workflow` |

## Commits

Suivre Conventional Commits, sous la forme
`type(scope): description courte`, par exemple :

- `feat(backend): add route loader`
- `fix(frontend): handle unknown routes`
- `docs(workflow): clarify sprint handoff`

Les commits doivent rester cohérents et compréhensibles. Éviter les messages
vagues et les commits temporaires dans l'historique partagé.

## Pull Requests et relecture

1. Lier la PR à une carte Trello ou une issue lorsqu'elle existe.
2. Décrire le but, les principaux changements et les vérifications exécutées.
3. Signaler les décisions ouvertes et les impacts sur le contrat API ou la
   documentation.
4. Demander une relecture à au moins un autre membre.
5. Traiter les retours, vérifier les tests pertinents, puis fusionner après
   approbation.

Ne pas fusionner une fonctionnalité qui échoue aux contrôles convenus ou dont
les changements de contrat ne sont pas explicités.

## Conflits et historique

Avant une PR, synchroniser sa branche avec `main` et résoudre les conflits dans
sa branche, puis relancer les vérifications concernées. Prévenir les
collaborateurs avant toute réécriture d'une branche partagée ; ne jamais
réécrire de force l'historique de `main`.

La stratégie de fusion GitHub (fusion classique, squash ou rebase) reste à
choisir collectivement. Quel que soit le choix, conserver un historique lisible
et ne pas intégrer de changements sans revue.

## Versions, tags et changelog

Lorsqu'une version est préparée, utiliser le versionnement sémantique
`MAJOR.MINOR.PATCH` et un tag de version cohérent, par exemple `v1.2.0`.
La version initiale et le moment de création des tags restent à décider.
Mettre à jour [CHANGELOG.md](../CHANGELOG.md) pour les changements destinés aux
utilisateurs avant une livraison. Ne pas créer de tag pour une version qui
n'a pas été vérifiée.

Voir aussi le [fonctionnement Agile](./AGILE_WORKFLOW.md) et les règles de
contribution dans [CONTRIBUTING.md](../CONTRIBUTING.md).
