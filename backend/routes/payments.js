const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  db.query("INSERT INTO payments SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM payments", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM payments WHERE invoice = ?`;
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: "Database Error", details: err });

    if (result.length === 0) {
      return res.status(404).json({ message: "No payments found for this event" });
    }
    res.json(result);
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { invoice, mode, type, date, amount } = req.body;

  const sql = `UPDATE payments SET invoice = ?, mode = ?, type = ?, date = ?, amount = ? WHERE id = ?`;

  db.query(sql, [invoice, mode, type, date, amount, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Payment updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM payments WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Payment deleted successfully!" });
  });
});


module.exports = router;
