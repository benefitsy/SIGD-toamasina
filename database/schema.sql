-- SIGD TOAMASINA - PostgreSQL 14+
-- Création : sudo -u postgres createdb -O sigd sigd_toamasina
-- Exécution : psql -h localhost -U sigd -d sigd_toamasina -f database/schema.sql
-- Choix : latitude/longitude en DOUBLE PRECISION (WGS84 / EPSG:4326) + contraintes CHECK.
-- PostGIS (geometry Point) reste une évolution possible pour les analyses spatiales avancées.
DROP TABLE IF EXISTS infrastructures, fokontany, categories, users CASCADE;

CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL DEFAULT 'utilisateur' CHECK (role IN ('admin','utilisateur')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE categories (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE fokontany (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(150) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE infrastructures (
  id SERIAL PRIMARY KEY,
  nom VARCHAR(200) NOT NULL,
  category_id INTEGER NOT NULL REFERENCES categories(id) ON DELETE RESTRICT,
  fokontany_id INTEGER REFERENCES fokontany(id) ON DELETE SET NULL,
  type VARCHAR(100),
  description TEXT,
  adresse VARCHAR(255),
  latitude DOUBLE PRECISION NOT NULL CHECK (latitude BETWEEN -90 AND 90),
  longitude DOUBLE PRECISION NOT NULL CHECK (longitude BETWEEN -180 AND 180),
  etat VARCHAR(20) NOT NULL DEFAULT 'bon' CHECK (etat IN ('bon','moyen','mauvais','hors_service')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
-- Anti-doublon : même nom (insensible à la casse) dans la même catégorie
CREATE UNIQUE INDEX ux_infra_nom_cat ON infrastructures (LOWER(nom), category_id);
CREATE INDEX ix_infra_category ON infrastructures(category_id);
CREATE INDEX ix_infra_fokontany ON infrastructures(fokontany_id);
CREATE INDEX ix_infra_etat ON infrastructures(etat);
