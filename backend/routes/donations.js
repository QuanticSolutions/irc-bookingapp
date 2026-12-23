const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  db.query("INSERT INTO donations SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM donations", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM donations WHERE id = ?", [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ message: "Donation not found" });
    res.json(result[0]);
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { first, last, email, phone, amount, note } = req.body;

  const sql = `
    UPDATE donations SET 
      first = ?, 
      last = ?, 
      email = ?, 
      phone = ?, 
      amount = ?, 
      note = ?
    WHERE id = ?
  `;

  db.query(sql, [first, last, email, phone, amount, note, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Donation updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM donations WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Donation deleted successfully!" });
  });
});

module.exports = router;
