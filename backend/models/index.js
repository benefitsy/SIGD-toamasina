const db = require('../config/db');
const BASE = `SELECT i.*, c.nom AS categorie, f.nom AS fokontany
  FROM infrastructures i JOIN categories c ON c.id = i.category_id
  LEFT JOIN fokontany f ON f.id = i.fokontany_id`;
const vals = (d) => [d.nom.trim(), d.category_id, d.fokontany_id || null, d.type || null,
  d.description || null, d.adresse || null, d.latitude, d.longitude, d.etat || 'bon'];

exports.infra = {
  async list(q) {
    const w = [], p = [];
    if (q.q) { p.push(`%${q.q}%`); w.push(`i.nom ILIKE $${p.length}`); }
    for (const [k, col] of [['category_id', 'i.category_id'], ['fokontany_id', 'i.fokontany_id'], ['etat', 'i.etat'], ['type', 'i.type']])
      if (q[k]) { p.push(q[k]); w.push(`${col} = $${p.length}`); }
    return (await db.query(`${BASE}${w.length ? ' WHERE ' + w.join(' AND ') : ''} ORDER BY i.nom`, p)).rows;
  },
  get: async (id) => (await db.query(`${BASE} WHERE i.id = $1`, [id])).rows[0],
  create: async (d) => (await db.query(
    `INSERT INTO infrastructures(nom,category_id,fokontany_id,type,description,adresse,latitude,longitude,etat)
     VALUES($1,$2,$3,$4,$5,$6,$7,$8,$9) RETURNING id`, vals(d))).rows[0],
  update: async (id, d) => (await db.query(
    `UPDATE infrastructures SET nom=$1,category_id=$2,fokontany_id=$3,type=$4,description=$5,adresse=$6,
     latitude=$7,longitude=$8,etat=$9,updated_at=NOW() WHERE id=$10 RETURNING id`, [...vals(d), id])).rows[0],
  remove: async (id) => (await db.query('DELETE FROM infrastructures WHERE id=$1', [id])).rowCount,
};

exports.users = {
  byEmail: async (e) => (await db.query('SELECT * FROM users WHERE email=$1', [e])).rows[0],
  byId: async (id) => (await db.query('SELECT id,nom,email,role,created_at FROM users WHERE id=$1', [id])).rows[0],
  list: async () => (await db.query('SELECT id,nom,email,role,created_at FROM users ORDER BY nom')).rows,
  create: async (d, hash) => (await db.query(
    'INSERT INTO users(nom,email,password,role) VALUES($1,$2,$3,$4) RETURNING id,nom,email,role', [d.nom, d.email, hash, d.role])).rows[0],
  update: async (id, d, hash) => (await db.query(
    `UPDATE users SET nom=$1,email=$2,role=$3${hash ? ',password=$5' : ''} WHERE id=$4 RETURNING id,nom,email,role`,
    hash ? [d.nom, d.email, d.role, id, hash] : [d.nom, d.email, d.role, id])).rows[0],
  remove: async (id) => (await db.query('DELETE FROM users WHERE id=$1', [id])).rowCount,
};

const ref = (t) => ({ // t provient uniquement de constantes internes (jamais de l'utilisateur)
  list: async () => (await db.query(`SELECT * FROM ${t} ORDER BY nom`)).rows,
  create: async (d) => (await db.query(`INSERT INTO ${t}(nom,description) VALUES($1,$2) RETURNING *`, [d.nom.trim(), d.description || null])).rows[0],
  update: async (id, d) => (await db.query(`UPDATE ${t} SET nom=$1,description=$2 WHERE id=$3 RETURNING *`, [d.nom.trim(), d.description || null, id])).rows[0],
  remove: async (id) => (await db.query(`DELETE FROM ${t} WHERE id=$1`, [id])).rowCount,
});
exports.categories = ref('categories');
exports.fokontany = ref('fokontany');

const rows = async (sql) => (await db.query(sql)).rows;
exports.stats = {
  total: async () => (await db.query('SELECT COUNT(*)::int AS total FROM infrastructures')).rows[0].total,
  categories: () => rows(`SELECT c.id, c.nom, COUNT(i.id)::int AS total FROM categories c
    LEFT JOIN infrastructures i ON i.category_id = c.id GROUP BY c.id ORDER BY c.nom`),
  fokontany: () => rows(`SELECT COALESCE(f.nom,'Non renseigné') AS nom, COUNT(*)::int AS total
    FROM infrastructures i LEFT JOIN fokontany f ON f.id = i.fokontany_id GROUP BY f.nom ORDER BY total DESC`),
  etat: () => rows('SELECT etat AS nom, COUNT(*)::int AS total FROM infrastructures GROUP BY etat ORDER BY total DESC'),
};
