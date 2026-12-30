# SIGD-TOAMASINA
### Système d'Information Géographique pour la Gestion des Infrastructures Publiques de la Commune Urbaine de Toamasina

![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB?logo=react)
![Express](https://img.shields.io/badge/Backend-Express.js-000000?logo=express)
![PostgreSQL](https://img.shields.io/badge/Base%20de%20données-PostgreSQL-4169E1?logo=postgresql)
![Leaflet](https://img.shields.io/badge/Cartographie-Leaflet-199900?logo=leaflet)
![License](https://img.shields.io/badge/License-MIT-blue)

## 1. Présentation du projet

**SIGD-TOAMASINA** est une application web de type Système d'Information Géographique (SIG), conçue pour faciliter la gestion, la visualisation, la localisation et le suivi des infrastructures publiques de la Commune Urbaine de Toamasina, Madagascar.

La plateforme permet de centraliser les informations relatives aux infrastructures publiques dans une base de données structurée et de les représenter sur une carte interactive.

Elle vise à améliorer l'organisation des données territoriales, à faciliter la consultation des informations et à fournir des outils d'aide à la décision pour la gestion des équipements publics.

## 2. Objectifs du projet

### Objectif général

Mettre en place un système numérique de gestion et de cartographie des infrastructures publiques de la Commune Urbaine de Toamasina.

### Objectifs spécifiques

- Centraliser les données relatives aux infrastructures publiques.
- Localiser géographiquement les infrastructures.
- Faciliter la consultation et la recherche des équipements publics.
- Visualiser leur répartition sur une carte interactive.
- Produire des statistiques descriptives.
- Faciliter la mise à jour et le suivi des informations.
- Améliorer la disponibilité des données pour les responsables et les utilisateurs autorisés.

## 3. Fonctionnalités principales

### 3.1. Tableau de bord

- Affichage des indicateurs de gestion.
- Présentation des statistiques par catégorie.
- Visualisation de la répartition des infrastructures.
- Suivi de l'état des infrastructures enregistrées.

### 3.2. Gestion des infrastructures

- Ajout d'une nouvelle infrastructure.
- Modification des informations existantes.
- Suppression des enregistrements selon les autorisations.
- Consultation des détails.
- Gestion des coordonnées géographiques.
- Association à une catégorie et à un fokontany.

### 3.3. Cartographie interactive

- Affichage des infrastructures sur une carte.
- Localisation à partir des coordonnées GPS.
- Affichage des détails à travers des marqueurs.
- Filtrage par catégorie et par zone géographique.
- Navigation cartographique avec Leaflet et OpenStreetMap.

### 3.4. Gestion des référentiels

- Gestion des catégories d'infrastructures.
- Gestion des fokontany.
- Organisation des données territoriales.

### 3.5. Statistiques et rapports

- Statistiques par catégorie.
- Répartition géographique des infrastructures.
- Analyse descriptive des données enregistrées.
- Exportation des données au format CSV.

### 3.6. Gestion des utilisateurs

- Authentification sécurisée.
- Gestion des comptes utilisateurs.
- Contrôle d'accès selon les rôles.
- Protection des fonctionnalités administratives.

## 4. Technologies utilisées

| Composant | Technologies |
|---|---|
| Frontend | React.js |
| Outil de développement | Vite |
| Interface utilisateur | Bootstrap 5 |
| Cartographie | Leaflet / React-Leaflet |
| Icônes | Lucide React |
| Requêtes HTTP | Axios |
| Backend | Node.js / Express.js |
| Architecture | MVC |
| Base de données | PostgreSQL |
| Authentification | JWT |
| Sécurité des mots de passe | bcryptjs |

## 5. Architecture du projet

```text
SIGD-TOAMASINA/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── validators/
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   └── package.json
│
├── database/
│   ├── schema.sql
│   └── seed.sql
│
├── documentation/
│   ├── cahier_des_charges.md
│   ├── plan_memoire.md
│   └── tableau_tests.md
│
├── .gitignore
├── package-lock.json
└── README.md
```

## 6. Prérequis

Avant l'installation, vérifier la disponibilité des outils suivants :

- Ubuntu ou un système compatible Linux.
- Node.js et npm.
- PostgreSQL.
- Git.
- Un navigateur web moderne.

## 7. Installation et configuration

### 7.1. Cloner le projet

```bash
git clone https://github.com/benefitsy/SIGD-toamasina.git
cd SIGD-TOAMASINA
```

### 7.2. Configurer la base de données PostgreSQL

Installer PostgreSQL :

```bash
sudo apt update
sudo apt install -y postgresql postgresql-contrib
```

Créer l'utilisateur de la base de données :

```bash
sudo -u postgres psql
```

Dans PostgreSQL :

```sql
CREATE USER sigd WITH PASSWORD 'VOTRE_MOT_DE_PASSE';
CREATE DATABASE sigd_toamasina OWNER sigd;
\q
```

Importer le schéma :

```bash
psql -h localhost -U sigd -d sigd_toamasina -f database/schema.sql
```

Importer les données initiales si nécessaire :

```bash
psql -h localhost -U sigd -d sigd_toamasina -f database/seed.sql
```

**Important :** vérifier le contenu de `seed.sql` avant son importation. Les données de démonstration éventuelles ne doivent pas être considérées comme des données officielles.

### 7.3. Configurer le backend

```bash
cd backend
npm install
cp .env.example .env
```

Configurer les variables d'environnement dans le fichier `.env` :

```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=sigd_toamasina
DB_USER=sigd
DB_PASSWORD=VOTRE_MOT_DE_PASSE
JWT_SECRET=VOTRE_SECRET_ALEATOIRE
```

Générer un secret JWT :

```bash
openssl rand -hex 32
```

Créer le compte administrateur :

```bash
node scripts/createAdmin.js "Nom Administrateur" admin@example.com "MotDePasseFort"
```

Démarrer le serveur :

```bash
npm run dev
```

API locale :

`http://localhost:5000/api`

Point de contrôle :

`http://localhost:5000/api/health`

### 7.4. Configurer le frontend

Dans un autre terminal :

```bash
cd frontend
npm install
npm run dev
```

Application locale :

`http://localhost:5173`

## 8. Gestion des rôles et des accès

| Rôle | Autorisations |
|---|---|
| Administrateur | Gestion des infrastructures, utilisateurs, catégories et fokontany |
| Utilisateur | Consultation, cartographie, statistiques et exportation CSV |

Les accès sont contrôlés par le système d'authentification et les middlewares de sécurité du backend.

## 9. Organisation et fiabilité des données

La qualité des informations géographiques constitue un élément essentiel du projet.

Chaque donnée doit, dans la mesure du possible, être associée à :

- Une source d'information identifiable.
- Une date de collecte ou de mise à jour.
- Des coordonnées géographiques vérifiables.
- Une catégorie d'infrastructure.
- Un fokontany de rattachement.
- Un état ou statut de vérification.

Les données de démonstration doivent être clairement distinguées des données officielles.

Aucune donnée fictive ne doit être présentée comme une information réelle de la Commune Urbaine de Toamasina.

### Références géographiques

- Système de coordonnées : WGS84.
- Code EPSG : 4326.
- Fond cartographique : OpenStreetMap.
- Attribution : © OpenStreetMap contributors.

Les données cartographiques externes doivent être vérifiées avant leur utilisation dans un contexte administratif.

## 10. Sécurité

Le projet prévoit les mécanismes suivants :

- Authentification par JSON Web Token (JWT).
- Hachage des mots de passe avec bcryptjs.
- Protection des routes selon les rôles.
- Utilisation de variables d'environnement.
- Séparation des responsabilités entre les couches de l'architecture MVC.
- Exclusion des fichiers sensibles du dépôt Git grâce au `.gitignore`.

**Ne jamais publier le fichier `.env`, les mots de passe ou les clés secrètes dans le dépôt GitHub.**

## 11. Évolutions envisageables

Les améliorations futures pourront notamment porter sur :

- L'intégration des limites administratives géographiques des fokontany.
- L'importation de données géographiques au format GeoJSON.
- L'ajout de photographies des infrastructures.
- La gestion avancée de l'état et de la maintenance des équipements.
- La génération de rapports PDF et Excel.
- La collecte des données sur le terrain.
- L'intégration de PostGIS pour les traitements géographiques avancés.
- Le déploiement de la plateforme sur un serveur accessible en ligne.

## 12. Documentation

Les documents complémentaires sont disponibles dans le dossier `documentation/` :

- `cahier_des_charges.md` : spécifications fonctionnelles du projet.
- `plan_memoire.md` : organisation du mémoire.
- `tableau_tests.md` : suivi des tests de l'application.

## 13. Auteur et contexte du projet

**Projet :** SIGD-TOAMASINA

**Domaine :** Système d'Information Géographique (SIG), gestion territoriale et cartographie numérique.

**Zone d'étude :** Commune Urbaine de Toamasina, Madagascar.

**Dépôt GitHub :** https://github.com/benefitsy/SIGD-toamasina

## 14. Licence

Ce projet est développé dans un cadre de conception et de réalisation d'une solution informatique dédiée à la gestion des infrastructures publiques.

Toute utilisation, reproduction ou distribution doit respecter les droits de l'auteur et les conditions de licence applicables.

---

*SIGD-TOAMASINA – Pour une meilleure connaissance et une gestion structurée des infrastructures publiques de Toamasina.*
