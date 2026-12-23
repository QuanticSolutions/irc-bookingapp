const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  db.query("INSERT INTO venues SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM venues", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM venues WHERE id = ?`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ message: "Venue not found" });
    res.json(result[0]);
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { venue } = req.body;

  const sql = `UPDATE venues SET venue = ? WHERE id = ?`;

  db.query(sql, [venue, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Venue updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM venues WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Venue deleted successfully!" });
  });
});

module.exports = router;
