const express = require("express");
const db = require("./db");

const router = express.Router();

router.post("/login", (req, res) => {
  console.log("Login request body:", req.body);

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ message: "Username or password missing" });
  }

  console.log("Executing DB query...");

  db.query(
    `SELECT userID, username, password, phone FROM users WHERE username = ?`,
    [username],
    (err, rows) => {
      if (err) {
        console.error("DB error:", err);
        return res.sendStatus(500);
      }

      console.log("DB result:", rows);

      if (!rows || rows.length === 0) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const user = rows[0];
      const dbPassword = user.password ?? user.Password;

      if (dbPassword !== password) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const id = user.userID ?? user.UserID ?? user.id ?? user.ID;
      const uname = user.username ?? user.Username ?? null;
      const phone = user.phone ?? user.Phone ?? null;

      const data = {
        id,
        username: uname,
        phone,
      };

      return res.json({ data });
    }
  );
});



module.exports = router;
