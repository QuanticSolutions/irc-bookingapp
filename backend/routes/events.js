const express = require("express");
const db = require("../database/connection");

const router = express.Router();

router.post("/", (req, res) => {
  const { newEvent, discounts } = req.body;
  const invoiceQuery = "SELECT MAX(invoice) AS lastInvoice FROM events";

  db.query(invoiceQuery, (err, invoiceResult) => {
    if (err) {
      console.error("Error fetching last invoice:", err);
      return res.status(500).json({ error: "Database Error", details: err });
    }

    const lastInvoice = invoiceResult[0]?.lastInvoice || 0;
    newEvent.invoice = lastInvoice + 1;

    newEvent.paid = newEvent.payment1 || 0;

    if (newEvent.cnic) {
      newEvent.cnic = `${newEvent.cnic.slice(0, 5)}-${newEvent.cnic.slice(5, 12)}-${newEvent.cnic.slice(12)}`;
    }
    if (newEvent.number) {
      newEvent.number = `${newEvent.number.slice(0, 4)}-${newEvent.number.slice(4)}`;
    }

    db.query("INSERT INTO events SET ?", newEvent, (err, eventResult) => {
      if (err) {
        console.error("Database Insert Error:", err);
        return res.status(500).json({ error: "Database Error", details: err });
      }

      const eventId = eventResult.insertId;
      const invoice = newEvent.invoice;

      const insertDiscounts = () => {
        if (!discounts || discounts.length === 0) {
          return res.json({ id: eventId, ...newEvent, discounts: [] });
        }

        const discountPromises = discounts
          .filter(discount => discount.value)
          .map(discount => {
            return new Promise((resolve, reject) => {
              const eventDiscount = { event_id: eventId, discount_id: discount.id };
              db.query("INSERT INTO event_discounts SET ?", eventDiscount, (err, result) => {
                if (err) reject(err);
                else resolve({ id: result.insertId, ...eventDiscount });
              });
            });
          });

        Promise.all(discountPromises)
          .then(discountResults => {
            res.json({ id: eventId, ...newEvent, discounts: discountResults });
          })
          .catch(error => {
            console.error("Discount Insertion Error:", error);
            res.status(500).json({ error: "Discount Insertion Error", details: error });
          });
      };

      if (newEvent.payment1 > 0) {
        const paymentData = {
          invoice: invoice,
          mode: newEvent.paymentMethod1 || "cash",
          type: newEvent.paymentType1 || "advance",
          date: new Date().toISOString().split("T")[0],
          amount: newEvent.payment1,
          title: newEvent.title
        };

        db.query("INSERT INTO payments SET ?", paymentData, (err, paymentResult) => {
          if (err) {
            console.error("Payment Insert Error:", err);
            return res.status(500).json({ error: "Payment Insertion Error", details: err });
          }
          insertDiscounts();
        });
      } else {
        insertDiscounts();
      }
    });
  });
});

router.get("/", (req, res) => {
  db.query("SELECT * FROM events ORDER BY invoice DESC;", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

router.get("/:id", (req, res) => {
  const { id } = req.params;
  const sql = `SELECT * FROM events WHERE id = ?`;

  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json(err);
    if (result.length === 0) return res.status(404).json({ message: "Event not found" });
    res.json(result[0]);
  });
});


router.put("/:id", (req, res) => {
  const { id } = req.params;
  const { newEvent, discounts } = req.body;

  newEvent.paid =
    Number(newEvent.payment1 || 0) +
    Number(newEvent.payment2 || 0) +
    Number(newEvent.payment3 || 0) +
    Number(newEvent.payment4 || 0);

  if (newEvent.cnic) {
    newEvent.cnic = `${newEvent.cnic.slice(0, 5)}-${newEvent.cnic.slice(5, 12)}-${newEvent.cnic.slice(12)}`;
  }
  if (newEvent.number) {
    newEvent.number = `${newEvent.number.slice(0, 4)}-${newEvent.number.slice(4)}`;
  }

  const fetchPreviousPaymentsQuery = `SELECT payment1, payment2, payment3, payment4, invoice, title FROM events WHERE id = ?`;

  db.query(fetchPreviousPaymentsQuery, [id], (err, results) => {
    if (err) {
      console.error("Error fetching previous event payments:", err);
      return res.status(500).json({ error: "Failed to fetch previous event payments", details: err });
    }

    if (results.length === 0) {
      return res.status(404).json({ error: "Event not found" });
    }

    const previousPayments = results[0];
    const invoice = previousPayments.invoice;
    const paymentInserts = [];

    const paymentFields = ["payment1", "payment2", "payment3", "payment4"];
    paymentFields.forEach((field, index) => {
      const newValue = Number(newEvent[field] || 0);
      const oldValue = Number(previousPayments[field] || 0);

      if (newValue > 0 && newValue !== oldValue) {
        paymentInserts.push([
          invoice,
          newEvent[`paymentMethod${index + 1}`] || "cash",
          newEvent[`paymentType${index + 1}`] || "advance",
          new Date().toISOString().split("T")[0],
          newValue,
          newEvent.title
        ]);
      }
    });

    const updateEventQuery = `
      UPDATE events 
      SET invoice = ?, title = ?, name = ?, email = ?, address = ?, people = ?, date = ?, eventType = ?, 
          cnic = ?, location = ?, number = ?, speaker = ?, start = ?, end = ?, amount = ?, 
          payment1 = ?, payment2 = ?, payment3 = ?, payment4 = ?, 
          paymentMethod1 = ?, paymentMethod2 = ?, paymentMethod3 = ?, paymentMethod4 = ?, 
          paymentType1 = ?, paymentType2 = ?, paymentType3 = ?, paymentType4 = ?, 
          created_by = ?, paid = ?, discount = ?, ref = ?, reason = ?
      WHERE id = ?`;

    db.query(
      updateEventQuery,
      [
        newEvent.invoice, newEvent.title, newEvent.name, newEvent.email, newEvent.address,
        newEvent.people, newEvent.date, newEvent.eventType, newEvent.cnic, newEvent.location,
        newEvent.number, newEvent.speaker, newEvent.start, newEvent.end, newEvent.amount,
        newEvent.payment1, newEvent.payment2, newEvent.payment3, newEvent.payment4,
        newEvent.paymentMethod1, newEvent.paymentMethod2, newEvent.paymentMethod3, newEvent.paymentMethod4,
        newEvent.paymentType1, newEvent.paymentType2, newEvent.paymentType3, newEvent.paymentType4,
        newEvent.created_by, newEvent.paid, newEvent.discount, newEvent.ref, newEvent.reason,
        id
      ],
      (err, result) => {
        if (err) {
          console.error("Event Update Error:", err);
          return res.status(500).json({ error: "Event update failed", details: err });
        }

        const insertPayments = () => {
          if (paymentInserts.length > 0) {
            const insertPaymentQuery = `
              INSERT INTO payments (invoice, mode, type, date, amount, title) VALUES ?
            `;

            db.query(insertPaymentQuery, [paymentInserts], (err, paymentResult) => {
              if (err) {
                console.error("Payment Insert Error:", err);
                return res.status(500).json({ error: "Payment Insertion Error", details: err });
              }
              handleDiscounts();
            });
          } else {
            handleDiscounts();
          }
        };

        const handleDiscounts = () => {
          db.query("SELECT discount_id FROM event_discounts WHERE event_id = ?", [id], (err, existingDiscounts) => {
            if (err) {
              return res.status(500).json({ error: "Failed to fetch existing discounts", details: err });
            }

            const existingDiscountIds = existingDiscounts.map(d => d.discount_id);

            // Adding new discounts (value == true)
            const newDiscountsToAdd = discounts.filter(d => d.value && !existingDiscountIds.includes(d.id));
            // Removing discounts (value == false)
            const discountsToRemove = existingDiscountIds.filter(id => !discounts.some(d => d.id === id && d.value));

            // Add new discounts
            if (newDiscountsToAdd.length > 0) {
              const insertDiscounts = newDiscountsToAdd.map(d => [id, d.id]);
              db.query("INSERT INTO event_discounts (event_id, discount_id) VALUES ?", [insertDiscounts], (err, insertResult) => {
                if (err) {
                  return res.status(500).json({ error: "Failed to insert new discounts", details: err });
                }
              });
            }

            // Remove old discounts (where value == false)
            if (discountsToRemove.length > 0) {
              db.query("DELETE FROM event_discounts WHERE event_id = ? AND discount_id IN (?)", [id, discountsToRemove], (err, deleteResult) => {
                if (err) {
                  return res.status(500).json({ error: "Failed to remove old discounts", details: err });
                }
              });
            }

            res.json({ message: "Event updated successfully!" });
          });
        };

        insertPayments(); 
      }
    );
  });
});

router.delete("/:id", (req, res) => {
  db.query("DELETE FROM events WHERE id = ?", [req.params.id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ message: "Event deleted successfully!" });
  });
});

module.exports = router;
