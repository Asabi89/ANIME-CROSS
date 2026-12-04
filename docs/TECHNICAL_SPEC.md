# Cahier technique, catalogue des features & répartition proposée (`TECHNICAL_SPEC`)

**Projet** : ANIME-CROSS — Jeu de combat stratégique au tour par tour  
**Version** : 0.1 — *Proposition soumise à validation collective (J2/J3)*  
**Dernière mise à jour** : 4 décembre 2026

> **Statut** : Ce document présente nos choix techniques recommandés, l'inventaire complet des fonctionnalités envisageables (à compléter ou réduire collectivement) et une proposition de répartition équilibrée entre les trois membres de l'équipe. Aucune décision définitive n'est figée sans validation commune.

---

## 1. Choix techniques et justifications

### Principe directeur : maîtrise totale & généricité

Pour **ANIME-CROSS**, nous faisons le choix de construire nos propres briques de base (**Back-End PHP**, **Front-End JavaScript**, **Framework SASS**) de manière **générique**, strictement séparées du code spécifique au jeu.

- **Pourquoi ?** Un jeu multijoueur au tour par tour repose sur un état partagé qui évolue en permanence, un chronomètre court (15 secondes) et un serveur arbitre infaillible. Maîtriser chaque couche sans dépendre de frameworks tiers lourds nous garantit des performances élevées, un débogage direct et un socle réutilisable pour les futurs jeux du studio.

---

### Synthèse de la stack retenue

| Couche | Choix technique | Pourquoi ce choix ? |
| :--- | :--- | :--- |
| **Back-End / API** | **PHP 8.2+ Orienté Objet** *(framework API maison + Composer pour l'autoload PSR-4)* | PHP 8.2+ apporte un typage strict fiable, une exécution rapide et un hébergement très simple. Construire notre propre micro-framework API (point d'entrée unique, routeur typé, injection de dépendances, validation, réponses JSON uniformes) nous donne un contrôle total sur le **serveur arbitre** qui vérifie chaque action et bloque toute tentative de triche. |
| **Base de données** | **PostgreSQL** *(alternative : **MySQL / MariaDB** — à trancher ensemble)* | Le jeu manipule des relations fortes (joueurs, parties, participations, tours, coups, scores, messages). Une base relationnelle garantit l'intégrité des données, des **transactions fiables** lorsque deux joueurs agissent simultanément, un historique propre pour le replay pas à pas et des temps de réponse rapides grâce aux index. |
| **Front-End** | **JavaScript natif ES6 en modules** *(mini-framework maison avec Virtual DOM, routeur SPA et client HTTP)* | Zéro dépendance externe lourde : l'interface charge vite et reste utilisable même sur réseau lent. Un moteur léger à Virtual DOM met à jour uniquement les éléments modifiés (PV, chronomètre de 15s, personnage actif, effets) **sans jamais recharger la page**, tout en facilitant la gestion du focus clavier et de l'accessibilité. |
| **Styles & UI** | **SASS (Dart Sass)** *(framework CSS maison basé sur des design tokens)* | ANIME-CROSS a besoin d'une vraie identité visuelle animé (cartes de combattants, barres de vie, thèmes clair/sombre, responsive mobile et ordinateur). Un framework SASS maison (tokens, mixins, grille, composants BEM) nous évite de lutter contre les styles par défaut d'une librairie externe et simplifie le respect des contrastes et des préférences utilisateur (réduction des animations). |
| **Synchronisation temps réel** | **Server-Sent Events (SSE)** *(alternative : polling adaptatif ; WebSocket en évolution bonus)* | En salle d'attente comme en combat, les joueurs doivent recevoir instantanément les changements de tour, le chrono et les actions adverses. Le SSE fonctionne en HTTP standard avec PHP, limite les requêtes inutiles par rapport au polling classique (plus sobre) et se met en pause proprement lorsque l'onglet est masqué. |
| **Outils internes & automatisations** | **Plateforme No-Code** *(ex. **n8n** ou **Make** — à comparer via grille)* branchée par **API & webhooks signés (HMAC)** | Permet d'outiller rapidement le studio (modération du chat, alertes, suivi statistique des parties) sans monopoliser du temps de développement sur un back-office complet. Les échanges restent sécurisés (signature HMAC, clé d'administration dédiée à portée limitée) et sobres (déclenchement par événement uniquement). |
| **Brique d'IA** | **API IA appelée côté serveur uniquement** | Enrichit concrètement le jeu ou la modération (ex. filtrage intelligent du chat, résumé épique de fin de combat façon animé, ou adversaire virtuel d'entraînement). Les clés API restent strictement côté serveur et les données transmises sont minimisées (pseudonymes uniquement, aucune adresse e-mail). |
| **Environnement & Qualité** | **Docker Compose + Git/GitHub + Trello** | Docker Compose permet à chaque membre de lancer l'API, la base de données et le front en **une seule commande**, dans un environnement strictement identique. GitHub centralise le code, les revues et le versionnement ; Trello pilote l'avancement Scrumban. |

---

### Décisions techniques restant à trancher collectivement (J2/J3)

- [ ] **SGBD** : PostgreSQL vs MySQL / MariaDB.
- [ ] **Synchronisation** : SSE (recommandé) vs Long Polling vs Short Polling adaptatif.
- [ ] **Plateforme No-Code** : n8n vs Make vs Airtable/Softr (comparatif sur 5 critères : fonctionnalités, API, accessibilité, coût, sobriété).
- [ ] **Cas d'usage principal de la brique IA** : modération du chat, résumé narratif de partie, ou combattant IA d'entraînement.

---

## 2. Catalogue complet des features possibles *(à compléter ou réduire ensemble)*

### A. Socle technique & Frameworks maison *(génériques, hors logique du jeu)*

| ID | Feature | Description courte | Priorité proposée |
| :--- | :--- | :--- | :---: |
| `F01` | **Framework PHP API** | Point d'entrée unique, objets Requête/Réponse JSON, routeur typé (404/405), conteneur DI (Reflection), validation (8+ règles), gestion centralisée des erreurs, CORS, auth, rate-limiting, CLI (migrations, seed, routes). | `P0` |
| `F02` | **Couche Données & SQL** | Connexion PDO (requêtes préparées uniquement), Query Builder / Repositories, migrations versionnées, données de démo, transactions SQL sur actions concurrentes, vues et requêtes optimisées (EXPLAIN). | `P0` |
| `F03` | **Framework Front-End JS** | Composants (props, state, cycle de vie, cleanup), Virtual DOM (pas de rebuild global), routeur SPA (History API + gardes + 404), client HTTP (Promises, timeout, retry, loading), `type_checker`, échappement XSS, gestion du focus & ARIA live. | `P0` |
| `F04` | **Framework SASS & Design System** | Architecture SASS modulaire, tokens en maps + variables CSS, 5+ mixins & 3+ fonctions, grille responsive, 12+ composants réutilisables (BEM), thème clair/sombre, `prefers-reduced-motion`, page guide de style. | `P0` |
| `F05` | **Mini-application de démonstration** | Mini-application indépendante (< 300 lignes) construite uniquement avec nos 3 frameworks maison pour prouver leur généricité. | `P1` |

---

### B. Comptes, Salon & Salle d'attente *(MVP)*

| ID | Feature | Description courte | Priorité proposée |
| :--- | :--- | :--- | :---: |
| `F06` | **Authentification & Profil** | Inscription, connexion, déconnexion, mots de passe hachés (`password_hash`), jetons à durée limitée, profil (pseudo, avatar, stats), export et suppression de compte (RGPD). | `P0` |
| `F07` | **Salon multijoueur en direct** | Liste des parties ouvertes mise à jour sans rechargement, filtres, indicateur de joueurs en ligne, création de partie publique ou privée (code d'invitation). | `P0` |
| `F08` | **Salle d'attente** | Arrivée/départ des joueurs en direct, statut « Prêt », lancement par l'hôte, transfert automatique du rôle d'hôte si l'hôte quitte la salle. | `P0` |

---

### C. Moteur de combat ANIME-CROSS *(Cœur produit — MVP)*

| ID | Feature | Description courte | Priorité proposée |
| :--- | :--- | :--- | :---: |
| `F09` | **Sélection d'équipe (Trio)** | Composition libre d'une équipe de 3 combattants (doublons autorisés), consultation des fiches personnages et de leurs actions disponibles. | `P0` |
| `F10` | **Boucle de tour simultané & Chrono 15s** | Sélection simultanée d'action et de cible, chronomètre synchronisé de **15 secondes**, choix aléatoire automatique d'action (et de cible si nécessaire) en cas de timeout. | `P0` |
| `F11` | **Actions & Résolution serveur arbitre** | Actions de combat (attaquer, se défendre, esquiver, attaque spéciale), aperçu local revérifié côté serveur, rejet et journalisation des actions illégales, exécution maintenue même si le combattant est éliminé pendant la résolution. | `P0` |
| `F12` | **Élimination & Remplacement** | Élimination à ≤ 0 PV ; remplacement volontaire (action du tour, subit l'attaque adverse) vs remplacement forcé après élimination (entrée sans attaque adverse). | `P0` |
| `F13` | **Fin de partie, Égalité & Déconnexion** | Détection de victoire (3 adversaires KO), tour de départage en cas d'égalité, gestion des déconnexions (délai de reconnexion puis action auto/exclusion), proposition de revanche. | `P0` |

---

### D. Formats multijoueurs, Social & Replay *(Cœur / Post-MVP)*

| ID | Feature | Description courte | Priorité proposée |
| :--- | :--- | :--- | :---: |
| `F14` | **Format 3 joueurs (Mini-championnat)** | Enchaînement des 3 duels (A vs B, B vs C, C vs A), tableau de classement et critères de départage. | `P0` |
| `F15` | **Format 4 joueurs (Tournoi)** | 2 demi-finales puis finale entre les vainqueurs (avec gestion de l'état des trios et option match 3e place). | `P1` |
| `F16` | **Replay pas à pas & Historique** | Reconstruction tour par tour de toute partie terminée depuis l'historique SQL, historique personnel et classement général. | `P1` |
| `F17` | **Messagerie de partie (Chat)** | Chat temps réel en salle d'attente et en combat, limitation du débit, filtrage des messages vides/trop longs, signalement de message. | `P1` |

---

### E. Outils Studio No-Code, IA & Qualité

| ID | Feature | Description courte | Priorité proposée |
| :--- | :--- | :--- | :---: |
| `F18` | **Webhooks & Outils No-Code** | Webhooks signés HMAC (3+ événements : partie terminée, message signalé, nouveau joueur), routes admin protégées par clé dédiée, 2+ automatisations (ex. modération auto après 3 signalements, récap hebdo) et outil interne de modération/stats. | `P1` |
| `F19` | **Brique d'IA intégrée** | Intégration côté serveur ou via connecteur no-code (modération chat / résumé de partie / bot), gestion des erreurs/lenteurs et suivi du volume d'appels. | `P1` |
| `F20` | **Accessibilité RGAA, Tests & Docs** | Jeu jouable 100 % au clavier, régions ARIA live, audit RGAA sur 5+ écrans (mobile + PC), cahiers de tests & scénarios de recette, documentation utilisateur accessible (2+ formats). | `P0` |

---

### F. Features bonus envisageables *(optionnelles — en sélectionner 2 ou 3 max après validation)*

| ID | Bonus possible | Valeur ajoutée |
| :--- | :--- | :--- |
| `B01` | **Mode spectateur** | Suivre une partie en cours avec un léger délai pour éviter la triche. |
| `B02` | **Classement Elo & matchmaking** | Apparier automatiquement des joueurs de niveau proche. |
| `B03` | **Serveur WebSocket PHP** | Comparaison mesurée entre SSE et WebSocket sur la latence. |
| `B04` | **Seconde brique IA (Combattant virtuel)** | Compléter rapidement une partie lorsqu'un joueur manque ou pour s'entraîner. |
| `B05` | **Bonus Front JS** | Import d'avatar local (`FileReader`) ou mode hors-ligne / notifications (`Service Worker`). |

---

## 3. Proposition d'assignation aux 3 collaborateurs *(à valider collectivement)*

> **Règle d'équilibre** : chaque membre est **référent principal** sur son lot pour garder un pilotage clair, mais **chacun contribue aux trois frameworks et au jeu**, avec revues croisées obligatoires et rotation possible entre sprints.

| Collaborateur | Pôle principal proposé *(à valider)* | Features pilotes proposées | Participation transversale |
| :--- | :--- | :--- | :--- |
| **Idohou David** (`@Asabi89`) | **Back-End, Données & Automatisations** | `F01` (Framework PHP API), `F02` (Couche SQL & Transactions), `F11` (Résolution serveur arbitre), `F18` (Webhooks & No-Code) | Revues Front/SASS, Docker Compose, coordination planning Trello |
| **Nathan / affog** (`@ENS-Studio`) | **Front-End JS, Gameplay & Formats** | `F03` (Framework JS / Virtual DOM), `F09`–`F10`–`F12`–`F13` (Trio, tour simultané 15s, remplacements, fin de partie), `F14`–`F15` (Formats 3J/4J), `F16` (Replay) | Contribution PHP/SASS, équilibrage & règles de combat |
| **Josué Calligny** (`@johnwickone`) | **UI/SASS, Social, IA & Qualité** | `F04` (Framework SASS & composants), `F06`–`F07`–`F08` (Auth, Salon, Salle d'attente), `F17` (Chat), `F19` (Brique IA), `F20` (RGAA & cahiers de tests), `F05` (Mini-appli démo) | Contribution PHP/JS, campagnes de tests & recette |

---

## 4. Checklist de validation collective avant de lancer J2/J3

- [ ] Choix techniques validés (SGBD, SSE, plateforme no-code, cas d'usage IA).
- [ ] Liste des features `F01`–`F20` ajustée (ajouts/réductions actés) et bonus choisis ou reportés.
- [ ] Répartition des rôles et features pilotes validée par Idohou David, Nathan et Josué.
- [ ] Décisions reportées dans [`docs/DECISION_LOG.md`](DECISION_LOG.md) et cartes assignées dans Trello.
