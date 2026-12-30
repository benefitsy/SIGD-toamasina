exports.notFound = (req, res) => res.status(404).json({ message: `Route introuvable : ${req.originalUrl}` });
exports.errorHandler = (err, req, res, next) => {
  if (err.code === '23505') return res.status(409).json({ message: 'Doublon : cet enregistrement existe déjà' });
  if (err.code === '23503') return res.status(409).json({ message: 'Opération impossible : des données liées existent' });
  if (err.code === '22P02') return res.status(400).json({ message: 'Format de données invalide' });
  console.error(err);
  res.status(err.status || 500).json({ message: 'Erreur interne du serveur' });
};
