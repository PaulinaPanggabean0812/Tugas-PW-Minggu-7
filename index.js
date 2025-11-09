import express from "express";
import mysql from "mysql2";

const app = express();

// CONNECT TO DATABASE
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",    // sesuaikan
  database: "db_toko"
});

db.connect((err) => {
  if (err) {
    console.error("Error connecting to MySQL:", err);
    return;
  }
  console.log("Connected to MySQL database.");
});

// ✅ SERVE STATIC FILE
app.use(express.static("public"));


// ✅ ROUTE 1 — GET SEMUA CUSTOMER
app.get("/db/customers", (req, res) => {
  db.query("SELECT * FROM customers", (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows);
  });
});


// ✅ ROUTE 2 — GET CUSTOMER BY ID
app.get("/db/customers/:id", (req, res) => {
  const id = req.params.id;

  db.query("SELECT * FROM customers WHERE cust_id = ?", [id], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(rows[0] || null);
  });
});


// ✅ JALANKAN SERVER
app.listen(3000, () => {
  console.log("Server running at http://127.0.0.1:3000/");
});

app.get("/db/customers", (req, res) => {
  db.query("SELECT * FROM customers", (err, rows) => {
    res.json(rows);
  });
});