const mysql = require("mysql2");
const db = mysql.createConnection({
  host: "maglev.proxy.rlwy.net",
  user: "root",
  password: "YnlQJuCYgmDKySJeDfPHFjRBqPerFirb",
  database: "railway",
  port: 25692,
});

db.connect((err) => {
  if (err) throw err;
  console.log("MySQL Connected...");
});

module.exports = db;