// Usage : node scripts/createAdmin.js "Nom" email@exemple.mg "MotDePasse8+"
require('dotenv').config();
const bcrypt = require('bcryptjs');
const db = require('../config/db');
(async () => {
  const [nom, email, password] = process.argv.slice(2);
  if (!nom || !email || !password || password.length < 8) { console.error('Usage : node scripts/createAdmin.js "Nom" email "MotDePasse(8+)"'); process.exit(1); }
  const hash = await bcrypt.hash(password, 10);
  await db.query(`INSERT INTO users(nom,email,password,role) VALUES($1,$2,$3,'admin')
    ON CONFLICT (email) DO UPDATE SET password=EXCLUDED.password, role='admin'`, [nom, email, hash]);
  console.log('Administrateur créé / mis à jour :', email);
  await db.pool.end();
})().catch((e) => { console.error(e.message); process.exit(1); });
