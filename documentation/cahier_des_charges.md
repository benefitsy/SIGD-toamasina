# Cahier des charges — SIGD TOAMASINA

**Titre** : Conception et développement d'une application Web SIG pour la gestion et la localisation des infrastructures publiques — Cas de la Commune Urbaine de Toamasina (Atsinanana, Madagascar).

## 1. Problématique
Comment une application Web SIG peut-elle améliorer la gestion, la visualisation et la localisation des infrastructures publiques de la Commune Urbaine de Toamasina ?

## 2. Objectifs
Général : concevoir et développer une application Web SIG pour gérer, visualiser, rechercher et localiser les infrastructures publiques.
Spécifiques : identifier les besoins ; collecter et organiser les données ; concevoir la base ; développer l'interface ; intégrer la carte ; recherche/filtres ; statistiques ; mise à jour des informations.

## 3. Hypothèses (à évaluer sur résultats réels)
H1 centralisation en base → meilleure gestion ; H2 carte interactive → meilleure localisation ; H3 recherche/filtres/statistiques → meilleure aide à la décision.

## 4. Besoins fonctionnels
| Code | Besoin | Rôle | Statut dans le code |
|---|---|---|---|
| F1 | Authentification JWT, déconnexion, routes protégées | tous | implémenté |
| F2 | CRUD infrastructures + validation + anti-doublon | admin | implémenté |
| F3 | Recherche et filtres (nom, catégorie, type, fokontany, état) | tous | implémenté |
| F4 | Carte Leaflet/OSM, marqueurs par catégorie, popups, filtres, masquage | tous | implémenté |
| F5 | Sélection des coordonnées sur la carte | admin | implémenté |
| F6 | Tableau de bord et statistiques (catégorie, fokontany, état) | tous | implémenté |
| F7 | Export CSV | tous | implémenté |
| F8 | Gestion utilisateurs et rôles | admin | implémenté |
| F9 | Gestion catégories et fokontany (ajout/suppression ; modification via API) | admin | partiel |
| F10 | Page détails d'une infrastructure | tous | non implémenté (popup carte) |

## 5. Besoins non fonctionnels
Sécurité (bcrypt, JWT, requêtes paramétrées, CORS restreint, helmet) ; responsive (Bootstrap) ; maintenabilité (MVC) ; attribution OSM obligatoire ; sauvegarde via `pg_dump`.

## 6. Contraintes de données
Aucune donnée inventée : écoles, centres de santé, noms, coordonnées, limites de fokontany et statistiques doivent provenir de sources documentées (origine, date, méthode, système de coordonnées, limites).

## 7. API REST
Voir `backend/routes/index.js` (auth, infrastructures, categories, fokontany, statistics, users).
