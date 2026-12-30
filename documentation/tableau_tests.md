# Tableau de tests — à remplir APRÈS exécution réelle

| Fonctionnalité | Cas de test | Résultat attendu | Résultat obtenu | Statut |
|---|---|---|---|---|
| Connexion | Identifiants valides | Accès au tableau de bord | | À exécuter |
| Connexion | Mot de passe erroné | Message d'erreur, pas de session | | À exécuter |
| Routes protégées | Accès à /infrastructures sans token | Redirection vers /login | | À exécuter |
| Rôles | Utilisateur appelle POST /api/infrastructures | 403 | | À exécuter |
| Ajout | Infrastructure valide | Enregistrement + visible sur la carte | | À exécuter |
| Doublon | Même nom, même catégorie | 409 | | À exécuter |
| Validation | Latitude = 200 | 400 | | À exécuter |
| Modification | Changer l'état | Valeur mise à jour, updated_at modifié | | À exécuter |
| Suppression | Confirmer | Ligne supprimée | | À exécuter |
| Recherche / filtres | Nom, catégorie, fokontany, état | Résultats filtrés | | À exécuter |
| Carte | Marqueur à la position enregistrée | Position correcte (vérifier avec QGIS/GPS) | | À exécuter |
| Statistiques | Comparer aux COUNT SQL | Valeurs identiques | | À exécuter |
| Export CSV | Télécharger | Fichier lisible, colonnes correctes | | À exécuter |
| Responsive | Mobile / tablette / ordinateur | Interface utilisable | | À exécuter |
