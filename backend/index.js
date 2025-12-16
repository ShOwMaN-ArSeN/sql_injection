const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
require('dotenv').config();
const cors = require('cors');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(cors());

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const sql = `SELECT * FROM users WHERE email = '${email}' AND password = '${password}'`;

  try {
    const result = await pool.query(sql);

    if (result.rows.length > 0) {
      res.json({
        success: true,
        rows: result.rows
      });
    } else {
      res.json({ success: false });
    }
  } catch (err) {
    res.json({ success: false, error: err.message });
  }
});

app.listen(port, () => {
  console.log(`Сервер запущен на http://localhost:${port}`);
});