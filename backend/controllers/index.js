const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const M = require('../models');
const w = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const notFound = (res) => res.status(404).json({ message: 'Élément introuvable' });

exports.login = w(async (req, res) => {
  const u = await M.users.byEmail(req.body.email);
  if (!u || !(await bcrypt.compare(req.body.password, u.password)))
    return res.status(401).json({ message: 'Email ou mot de passe incorrect' });
  const token = jwt.sign({ id: u.id, role: u.role, nom: u.nom }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '8h' });
  res.json({ token, user: { id: u.id, nom: u.nom, email: u.email, role: u.role } });
});
exports.profile = w(async (req, res) => { const u = await M.users.byId(req.user.id); u ? res.json(u) : notFound(res); });

exports.infra = {
  list: w(async (req, res) => res.json(await M.infra.list(req.query))),
  get: w(async (req, res) => { const i = await M.infra.get(req.params.id); i ? res.json(i) : notFound(res); }),
  create: w(async (req, res) => { const r = await M.infra.create(req.body); res.status(201).json(await M.infra.get(r.id)); }),
  update: w(async (req, res) => { const r = await M.infra.update(req.params.id, req.body); r ? res.json(await M.infra.get(r.id)) : notFound(res); }),
  remove: w(async (req, res) => (await M.infra.remove(req.params.id)) ? res.json({ message: 'Supprimé' }) : notFound(res)),
  csv: w(async (req, res) => {
    const rows = await M.infra.list(req.query);
    const cols = ['id', 'nom', 'categorie', 'type', 'fokontany', 'adresse', 'latitude', 'longitude', 'etat', 'created_at'];
    const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
    const out = [cols.join(','), ...rows.map((r) => cols.map((c) => esc(r[c])).join(','))].join('\n');
    res.set({ 'Content-Type': 'text/csv; charset=utf-8', 'Content-Disposition': 'attachment; filename="infrastructures.csv"' }).send('\ufeff' + out);
  }),
};

exports.crud = (model) => ({
  list: w(async (req, res) => res.json(await model.list())),
  create: w(async (req, res) => res.status(201).json(await model.create(req.body))),
  update: w(async (req, res) => { const r = await model.update(req.params.id, req.body); r ? res.json(r) : notFound(res); }),
  remove: w(async (req, res) => (await model.remove(req.params.id)) ? res.json({ message: 'Supprimé' }) : notFound(res)),
});

exports.users = {
  list: w(async (req, res) => res.json(await M.users.list())),
  create: w(async (req, res) => {
    if (!req.body.password) return res.status(400).json({ message: 'Mot de passe requis' });
    res.status(201).json(await M.users.create(req.body, await bcrypt.hash(req.body.password, 10)));
  }),
  update: w(async (req, res) => {
    const h = req.body.password ? await bcrypt.hash(req.body.password, 10) : null;
    const r = await M.users.update(req.params.id, req.body, h); r ? res.json(r) : notFound(res);
  }),
  remove: w(async (req, res) => {
    if (+req.params.id === req.user.id) return res.status(400).json({ message: 'Vous ne pouvez pas supprimer votre propre compte' });
    (await M.users.remove(req.params.id)) ? res.json({ message: 'Supprimé' }) : notFound(res);
  }),
};

exports.stats = {
  dashboard: w(async (req, res) => res.json({
    total: await M.stats.total(), categories: await M.stats.categories(),
    fokontany: await M.stats.fokontany(), etat: await M.stats.etat(),
  })),
  categories: w(async (req, res) => res.json(await M.stats.categories())),
  fokontany: w(async (req, res) => res.json(await M.stats.fokontany())),
  etat: w(async (req, res) => res.json(await M.stats.etat())),
};
