const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  db.query("INSERT INTO discounts SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM discounts", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM discounts WHERE id = ?`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ message: "Discount not found" });
    res.json(result[0]);
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { discountName, discountPrice } = req.body;

  const sql = `UPDATE discounts SET discountName = ?, discountPrice = ? WHERE id = ?`;

  db.query(sql, [discountName, discountPrice, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Discount updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
    db.query("DELETE FROM discounts WHERE id = ?", [req.params.id], (err) => {
      if (err) return res.status(500).json(err);
      res.json({ message: "Discount deleted successfully!" });
    });
});

module.exports = router;
