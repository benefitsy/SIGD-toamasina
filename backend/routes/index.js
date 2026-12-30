const router = require('express').Router();
const C = require('../controllers');
const M = require('../models');
const V = require('../validators');
const { auth, adminOnly } = require('../middlewares/auth');

router.post('/auth/login', V.login, C.login);
router.get('/auth/profile', auth, C.profile);

router.get('/infrastructures', auth, C.infra.list);
router.get('/infrastructures/export/csv', auth, C.infra.csv);
router.get('/infrastructures/:id', auth, C.infra.get);
router.post('/infrastructures', auth, adminOnly, V.infra, C.infra.create);
router.put('/infrastructures/:id', auth, adminOnly, V.infra, C.infra.update);
router.delete('/infrastructures/:id', auth, adminOnly, C.infra.remove);

for (const [path, model] of [['categories', M.categories], ['fokontany', M.fokontany]]) {
  const h = C.crud(model);
  router.get(`/${path}`, auth, h.list);
  router.post(`/${path}`, auth, adminOnly, V.ref, h.create);
  router.put(`/${path}/:id`, auth, adminOnly, V.ref, h.update);
  router.delete(`/${path}/:id`, auth, adminOnly, h.remove);
}

router.get('/statistics/dashboard', auth, C.stats.dashboard);
router.get('/statistics/categories', auth, C.stats.categories);
router.get('/statistics/fokontany', auth, C.stats.fokontany);
router.get('/statistics/etat', auth, C.stats.etat);

router.get('/users', auth, adminOnly, C.users.list);
router.post('/users', auth, adminOnly, V.user, C.users.create);
router.put('/users/:id', auth, adminOnly, V.user, C.users.update);
router.delete('/users/:id', auth, adminOnly, C.users.remove);
module.exports = router;
