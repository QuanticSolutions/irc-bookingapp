const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  db.query("INSERT INTO pricing_tiers SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM pricing_tiers", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM pricing_tiers WHERE id = ?`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ message: "Pricing Tier not found" });
    res.json(result[0]);
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { price, name } = req.body;

  const sql = `UPDATE pricing_tiers SET price = ?, name = ? WHERE id = ?`;

  db.query(sql, [price, name, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Pricing Tier updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM pricing_tiers WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Pricing Tier deleted successfully!" });
  });
});

module.exports = router;
