const express = require("express");
const path = require("path");
const router = express.Router();

router.get("/:invoiceId", (req, res) => {
  const invoiceId = req.params.invoiceId;
  const filePath = path.join(__dirname, "../invoices", `Invoice_${invoiceId}.pdf`);
  res.sendFile(filePath, (err) => {
    if (err) {
      res.status(404).json({ message: "Invoice not found" });
    }
  });
});

module.exports = router;

