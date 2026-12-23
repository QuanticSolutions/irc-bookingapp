const express = require("express");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const db = require("../database/connection.js"); 
const router = express.Router();

const SECRET_KEY = "bbc7abe730d3192c59f9142be3d947e04c826878de3963ec3898f1355c9ea9a53a0f70e5506a8d17ae92455c5a2edd2ead230c18c4c399ea3e7637bd87fba6e3";


router.post("/login", (req, res) => {
    const { userName, password } = req.body;

    if (!userName || !password) {
        return res.status(400).json({ error: "Username and password are required." });
    }

    const sql = "SELECT * FROM users WHERE userName = ?";
    db.query(sql, [userName], (err, results) => {
        if (err) {
            return res.status(500).json({ error: "Database error", details: err });
        }

        if (results.length === 0) {
            return res.status(401).json({ error: "Invalid username or password." });
        }

        const user = results[0];
  
        if (password != user.password) return res.status(401).json({ error: "Invalid password" });
        const token = jwt.sign({ id: user._id, role: user.role }, SECRET_KEY, { expiresIn: "1h" });
        res.json({ token, role: user.role, userName : user.userName });
    });
});

module.exports = router;
