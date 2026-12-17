# Sources de l'application ANIME-CROSS

Le code propre au jeu reste séparé du noyau générique dans le namespace
`AnimeCross\App`.

Lorsqu'une fonctionnalité sera définie, organiser ses fichiers sous :

- `Controller/` pour adapter les requêtes HTTP aux cas d'usage.
- `Service/` pour les cas d'usage et la logique applicative.
- `Repository/` pour les contrats et accès aux données.
- `Middleware/` pour les traitements transverses des requêtes.

Les routes seront déclarées sous `backend/routes/` et la configuration
applicative sous `backend/config/`, avec les premiers endpoints. Aucun
contrôleur métier ni route n'est créé avant la définition de l'API
correspondante.
