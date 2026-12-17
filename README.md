# ANIME-CROSS

ANIME-CROSS est un projet de jeu de combat multijoueur au tour par tour inspiré des univers de mangas et d'animés.

Le projet est développé dans le cadre d'un projet semestriel en équipe de trois personnes.

## Objectifs techniques

Le projet consiste à concevoir trois frameworks indépendants et réutilisables :

- **PHP** : framework backend orienté objet, responsable de la logique métier, de l'API et de la persistance des données.
- **JavaScript** : framework frontend natif, responsable des composants, de l'état de l'application et des interactions.
- **Sass** : framework CSS, responsable du système de design, des composants visuels et de la mise en page responsive.

L'application doit permettre à plusieurs joueurs de rejoindre une partie, de préparer leurs équipes et de s'affronter dans des combats gérés par le serveur.

## Architecture du dépôt

```text
ANIME-CROSS/
├── backend/
│   ├── framework/src/  # Noyau PHP réutilisable
│   ├── app/src/        # Application ANIME-CROSS
│   ├── public/         # Point d'entrée HTTP
│   ├── database/       # Documentation et futurs schémas/migrations
│   └── tests/
├── frontend/
│   ├── public/         # HTML, modules JavaScript et CSS compilé
│   └── tests/
├── sass/
│   ├── framework/      # Framework Sass réutilisable
│   └── app/            # Styles propres au jeu
├── docs/
└── .github/
```

## Documentation

Les documents de référence sont disponibles dans le dossier `docs/` :

- `BRIEF.md` : spécifications fonctionnelles et règles du jeu.
- `ARCHITECTURE_TECH.md` : architecture technique.
- `CONTRAT_API.md` : contrat de communication frontend/backend.
- `SIMULATION_COMBAT_49_TOURS.md` : simulation de référence du système de combat.

## Technologies et contraintes

- PHP 8.2 ou supérieur, orienté objet.
- JavaScript natif ES6 et modules.
- Sass pour la gestion des styles.
- Base de données relationnelle.
- Docker Compose pour l'environnement de développement.

Les frameworks frontend existants et les frameworks backend PHP sont exclus des choix d'implémentation du projet.

## Préparation locale

Le backend utilise l'autoloading PSR-4 de Composer, sans dépendance PHP externe :

```powershell
cd backend
composer install
composer test
```

Depuis la racine du dépôt, le point d'entrée HTTP peut être lancé avec le serveur
de développement intégré à PHP :

```powershell
php -S 127.0.0.1:8000 backend/public/index.php
```

Le routeur est initialisé sans endpoint métier ; les requêtes non encore
enregistrées retournent donc une réponse JSON `404`.

Le seul outil Node.js est Sass, utilisé pour compiler les styles :

```powershell
cd frontend
npm install
npm run build:css
```

Le choix du SGBD et la configuration Docker restent à définir avant d'ajouter des migrations ou des données de seed.

## Équipe

Projet réalisé par une équipe de trois étudiants.

Les responsabilités techniques sont réparties entre les frameworks PHP, JavaScript et Sass, avec une contribution de chaque membre aux différentes briques du projet.

## État du projet

Phase actuelle : préparation de l'architecture et mise en place des fondations techniques.

La configuration Docker et le choix du SGBD restent à définir.
