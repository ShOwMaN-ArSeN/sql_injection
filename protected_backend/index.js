const express = require('express');
const bodyParser = require('body-parser');
const { Pool } = require('pg');
require('dotenv').config();
const cors = require('cors');
const rateLimit = require('express-rate-limit');

const app = express();
const port = 3000;

app.use(bodyParser.json());
app.use(cors());

const loginLimiter = rateLimit({
  windowMs: 60 * 1000,   
  max: 3,               
  message: { success: false},

  handler: (req, res, next) => {
    console.log(`Превышен лимит запросов от IP: ${req.ip}`);
    res.status(444).json({ success: false, message: "Попробуйте позже" });
  }
});

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PG_PORT,
});

app.post('/login', loginLimiter, async (req, res) => {
  const { email, password } = req.body;

  const forbidden = /['";\-]{1}|OR\s+1=1|UNION|SELECT|INSERT|UPDATE|DELETE|DROP/i;

  if (forbidden.test(email) || forbidden.test(password)) {
    console.log(`Возможная SQL-инъекция, email="${email}", password="${password}"`);
    return res.status(455).json({ success: false, message: "Введите корректные данных" });
  }

  try {
    const sql = "SELECT * FROM users WHERE email = $1 AND password = $2";
    const result = await pool.query(sql, [email, password]);

    if (result.rows.length > 0) {
      res.json({
        success: true,
        user: result.rows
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