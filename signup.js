const express = require("express");
const db = require("./db");

const router = express.Router();

const handleSignUp = (req, res) => {
  const { username, password, phone } = req.body;

  // basic validation
  if (!username || !password || !phone) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  // check if username exists
  const checkQuery = "SELECT 1 FROM users WHERE username = ?";
  db.query(checkQuery, [username], (err, result) => {
    if (err) {
      console.error("Signup - DB error (check):", err);
      return res.status(500).json({ message: "Database error" });
    }

    if (result.length > 0) {
      return res.status(409).json({ message: "Username already exists" });
    }

    // insert new user
    const insertQuery =
      "INSERT INTO users (username, password, phone) VALUES (?, ?, ?)";

    db.query(insertQuery, [username, password, phone], (err) => {
      if (err) {
        console.error("Signup - DB error (insert):", err);
        return res.status(500).json({ message: "Insert failed" });
      }

      res.status(201).json({ message: "User created successfully" });
    });
  });
};

router.post("/signup", handleSignUp);

module.exports = router;
