require('dotenv').config();
const express = require('express');
const { Pool } = require('pg');
const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Database (Postgres)
const connectionString = process.env.DATABASE_URL;
if (!connectionString) {
  console.error('❌ DATABASE_URL not set. See README and .env.example');
  process.exit(1);
}
const pool = new Pool({
  connectionString,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

// Initialize table if not exists
const init = async () => {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS lagu (
      id SERIAL PRIMARY KEY,
      judul TEXT NOT NULL,
      lirik TEXT NOT NULL
    );
  `);
};
init().catch(err => { console.error('Init DB error', err); process.exit(1); });

// Routes
app.get('/', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM lagu ORDER BY id DESC');
  res.render('index', { lagu: rows });
});

app.get('/add', (req, res) => res.render('add'));

app.post('/add', async (req, res) => {
  try {
    const judul = (req.body.judul || '').toString().toUpperCase();
    const lirik = (req.body.lirik || '').toString().toUpperCase();
    await pool.query('INSERT INTO lagu (judul, lirik) VALUES ($1, $2)', [judul, lirik]);
    res.redirect('/');
  } catch (e) { console.error(e); res.status(500).send('Server error'); }
});

app.get('/view/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM lagu WHERE id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).send('Not found');
  res.render('view', { lagu: rows[0] });
});

app.get('/edit/:id', async (req, res) => {
  const { rows } = await pool.query('SELECT * FROM lagu WHERE id = $1', [req.params.id]);
  if (!rows[0]) return res.status(404).send('Not found');
  res.render('edit', { lagu: rows[0] });
});

app.put('/edit/:id', async (req, res) => {
  try {
    const judul = (req.body.judul || '').toString().toUpperCase();
    const lirik = (req.body.lirik || '').toString().toUpperCase();
    await pool.query('UPDATE lagu SET judul=$1, lirik=$2 WHERE id=$3', [judul, lirik, req.params.id]);
    res.redirect('/');
  } catch (e) { console.error(e); res.status(500).send('Server error'); }
});

app.delete('/delete/:id', async (req, res) => {
  await pool.query('DELETE FROM lagu WHERE id = $1', [req.params.id]);
  res.redirect('/');
});

app.listen(PORT, () => console.log(`🚀 Server listening on http://localhost:${PORT}`));