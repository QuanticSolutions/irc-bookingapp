const express = require("express");
const db = require("../database/connection");

const router = express.Router();


router.post("/", (req, res) => {
  db.query("INSERT INTO event_discounts SET ?", req.body, (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ id: result.insertId, ...req.body });
  });
});


router.get("/", (req, res) => {
  db.query("SELECT * FROM event_discounts", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;

  const eventDiscountsSql = `SELECT discount_id FROM event_discounts WHERE event_id = ?`;

  db.query(eventDiscountsSql, [id], (err, eventDiscountsResult) => {
    if (err) return res.status(500).json({ error: "Failed to fetch event discounts", details: err });

    const eventDiscountIds = eventDiscountsResult.map(d => d.discount_id);

    const allDiscountsSql = `SELECT id, discountName, discountPrice, value FROM discounts`;

    db.query(allDiscountsSql, (err, allDiscountsResult) => {
      if (err) return res.status(500).json({ error: "Failed to fetch all discounts", details: err });

      const formattedDiscounts = allDiscountsResult.map(discount => ({
        id: discount.id,
        discountName: discount.discountName,
        discountPrice: discount.discountPrice,
        value: eventDiscountIds.includes(discount.id)
      }));

      res.json(formattedDiscounts);
    });
  });
});

router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { event_id, discount_id } = req.body;

  const sql = `UPDATE event_discounts SET event_id = ?, discount_id = ? WHERE id = ?`;

  db.query(sql, [event_id, discount_id, id], (err, result) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Event-Discount mapping updated successfully!" });
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM event_discounts WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Event discount deleted successfully!" });
  });
});

module.exports = router;
