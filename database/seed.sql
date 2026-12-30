-- Catégories (structurelles, définies par le cahier des charges)
INSERT INTO categories(nom, description) VALUES
 ('Établissement scolaire','Écoles, collèges, lycées, enseignement supérieur'),
 ('Centre de santé','Centres de santé, hôpitaux, cliniques'),
 ('Bâtiment administratif','Administration communale, bureaux, services publics');

-- DONNÉES DE DÉMONSTRATION : FICTIVES. Noms et coordonnées sont des PLACEHOLDERS.
-- À SUPPRIMER avant la saisie des données réelles : DELETE FROM infrastructures WHERE nom LIKE '[DEMO]%';
INSERT INTO infrastructures(nom, category_id, type, description, adresse, latitude, longitude, etat) VALUES
 ('[DEMO] École exemple', 1, 'École primaire', 'DEMO - donnée fictive', 'Adresse fictive', -18.1500, 49.4000, 'bon'),
 ('[DEMO] Centre de santé exemple', 2, 'Centre de santé de base', 'DEMO - donnée fictive', 'Adresse fictive', -18.1400, 49.3900, 'moyen'),
 ('[DEMO] Bureau administratif exemple', 3, 'Bureaux administratifs', 'DEMO - donnée fictive', 'Adresse fictive', -18.1450, 49.3950, 'bon');
-- Les fokontany ne sont PAS pré-remplis : à importer depuis une source officielle documentée.
