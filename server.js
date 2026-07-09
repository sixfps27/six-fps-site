const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const cookieParser = require("cookie-parser");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cookieParser());
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

const db = new sqlite3.Database("./database.db");

db.run(`
  CREATE TABLE IF NOT EXISTS visits (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    visitor_id TEXT UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

app.get("/api/visit", (req, res) => {
  let visitorId = req.cookies.visitor_id;

  if (!visitorId) {
    visitorId = Math.random().toString(36).substring(2) + Date.now();
    res.cookie("visitor_id", visitorId, {
      maxAge: 1000 * 60 * 60 * 24 * 365,
      httpOnly: true
    });
  }

  db.run(
    "INSERT OR IGNORE INTO visits (visitor_id) VALUES (?)",
    [visitorId],
    () => {
      db.get("SELECT COUNT(*) AS total FROM visits", (err, row) => {
        res.json({ total: row.total });
      });
    }
  );
});

app.listen(PORT, () => {
  console.log(`Site rodando em http://localhost:${PORT}`);
});