const express = require("express");
const db = require("./db");

const router = express.Router();

// Updated to handle userID for reporting
router.post("/add_Item", (req, res) => {
  const { type, description, photo, userID } = req.body;
  // Ensure table supports userID col
  const q = "INSERT INTO items (type, description, photo, userID) VALUES (?,?,?,?)";
  db.query(q, [type, description, photo, userID], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    return res.json(data);
  });
});

// Updated to JOIN with users table to get the finder's phone number
router.get("/items", (req, res) => {
  const q = `
    SELECT items.*, users.phone 
    FROM items 
    LEFT JOIN users ON items.userID = users.userID
  `;
  db.query(q, (err, data) => {
    if (err) {
      console.log(err);
      return res.status(500).json(err);
    }
    return res.json(data);
  });
});

// Request ownership: mark an item as 'requested'
router.post('/request_ownership', (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: 'Missing id' });

  const q = 'UPDATE items SET ownership = ? WHERE itemID = ?';
  db.query(q, ['requested', id], (err, result) => {
    if (err) {
      console.error('request_ownership error:', err);
      return res.status(500).json(err);
    }
    return res.json({ message: 'Ownership requested' });
  });
});

// Request ownership: mark an item as 'requested'
router.post('/request_ownership', (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: 'Missing id' });

  const q = 'UPDATE items SET ownership = ? WHERE itemID = ?';
  db.query(q, ['requested', id], (err, result) => {
    if (err) {
      console.error('request_ownership error:', err);
      return res.status(500).json(err);
    }
    return res.json({ message: 'Ownership requested' });
  });
});

// Delete item (used when accepting ownership)
router.post('/delete_Item', (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ message: 'Missing id' });

  const q = 'DELETE FROM items WHERE itemID = ?';
  db.query(q, [id], (err, result) => {
    if (err) {
      console.error('delete_Item error:', err);
      return res.status(500).json(err);
    }
    return res.json({ message: 'Item deleted' });
  });
});
router.delete("/items/:id", (req, res) => {
  const itemId = req.params.id;
  const q = "DELETE FROM items WHERE itemID = ?";
    db.query(q, [itemId], (err, data) => {
    if (err) {
      console.error(err);
      return res.status(500).json(err);
    }
    return res.json(data);;
  });
});

module.exports = router;