# SIGD TOAMASINA — Application Web SIG (PostgreSQL)

Gestion et localisation des infrastructures publiques de la Commune Urbaine de Toamasina.
Stack : React + Vite + Bootstrap 5 + Leaflet / Express.js (MVC) / PostgreSQL / JWT + bcryptjs.

## 1. Base de données (Ubuntu)
```bash
sudo apt install -y postgresql
sudo -u postgres psql -c "CREATE USER sigd WITH PASSWORD 'CHOISIR_UN_MOT_DE_PASSE';"
sudo -u postgres createdb -O sigd sigd_toamasina
cd SIGD-TOAMASINA
psql -h localhost -U sigd -d sigd_toamasina -f database/schema.sql
psql -h localhost -U sigd -d sigd_toamasina -f database/seed.sql   # catégories + 3 lignes [DEMO]
```

## 2. Backend
```bash
cd backend
npm install
cp .env.example .env            # puis renseigner DB_PASSWORD et JWT_SECRET (openssl rand -hex 32)
node scripts/createAdmin.js "Votre Nom" votre@email.mg "MotDePasse8+"
npm run dev                     # http://localhost:5000/api/health
```

## 3. Frontend
Le dossier `frontend/src` de cette archive remplace le `src` de votre projet Vite validé (Phase 2).
```bash
cd frontend
npm install                     # react-router-dom axios bootstrap lucide-react leaflet react-leaflet déjà installés en Phase 2
npm run dev                     # http://localhost:5173
```

## Données
Aucune donnée réelle n'est fournie. Les lignes `[DEMO]` sont fictives (à supprimer). Fokontany : à importer depuis une source officielle.
Coordonnées : WGS84 (EPSG:4326). Fond de carte : © OpenStreetMap contributors.

## Rôles
- admin : tout (CRUD, utilisateurs, catégories, fokontany)
- utilisateur : consultation, carte, statistiques, export CSV
