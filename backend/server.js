require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const db = require('./config/db');
const { notFound, errorHandler } = require('./middlewares/errorHandler');

if (!process.env.JWT_SECRET) { console.error('JWT_SECRET manquant dans .env'); process.exit(1); }
const app = express();
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());
app.use(morgan('dev'));
app.get('/api/health', (req, res) => res.json({ status: 'ok', application: 'SIGD TOAMASINA API' }));
app.use('/api', require('./routes'));
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, async () => {
  console.log(`API : http://localhost:${PORT}`);
  try { await db.query('SELECT 1'); console.log('PostgreSQL : connexion réussie'); }
  catch (e) { console.warn('PostgreSQL : connexion impossible ->', e.message); }
});
