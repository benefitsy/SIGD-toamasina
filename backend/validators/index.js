const { body, validationResult } = require('express-validator');
const check = (req, res, next) => {
  const e = validationResult(req);
  if (!e.isEmpty()) return res.status(400).json({ message: e.array()[0].msg, errors: e.array() });
  next();
};
exports.login = [body('email').isEmail().withMessage('Email invalide'), body('password').notEmpty().withMessage('Mot de passe requis'), check];
exports.infra = [
  body('nom').trim().notEmpty().withMessage('Le nom est requis'),
  body('category_id').isInt({ min: 1 }).withMessage('Catégorie requise'),
  body('latitude').isFloat({ min: -90, max: 90 }).withMessage('Latitude invalide'),
  body('longitude').isFloat({ min: -180, max: 180 }).withMessage('Longitude invalide'),
  body('etat').optional().isIn(['bon', 'moyen', 'mauvais', 'hors_service']).withMessage('État invalide'),
  check,
];
exports.ref = [body('nom').trim().notEmpty().withMessage('Le nom est requis'), check];
exports.user = [
  body('nom').trim().notEmpty().withMessage('Le nom est requis'),
  body('email').isEmail().withMessage('Email invalide'),
  body('role').isIn(['admin', 'utilisateur']).withMessage('Rôle invalide'),
  body('password').optional({ values: 'falsy' }).isLength({ min: 8 }).withMessage('Mot de passe : 8 caractères minimum'),
  check,
];
