require("dotenv").config();
const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
    cors: { origin: "*" },
});

const allowedOrigins = [
  "https://bookingsystem.quanticsols.com",
  "http://localhost:5173",
];

app.use(cors({
  origin: function (origin, callback) {
    if (!origin) return callback(null, true);
    if (allowedOrigins.includes(origin)) {
      return callback(null, true);
    } else {
      return callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
}));

app.use(express.json());

const db = mysql.createPool({
  connectionLimit: 2,
  host: 'localhost',
  user: 'quanticsols_booking',
  password: 'bookingadmin123',
  database: 'quanticsols_bookingsystem',
  port: 3306
});

app.post("/notifications", (req, res) => {
    const { user_id, created_by, event_id } = req.body;

    const query = "INSERT INTO notifications (user_id, created_by, event_id) VALUES (?, ?, ?)";
    db.query(query, [user_id, created_by, event_id], (err, result) => {
        if (err) return res.status(500).json({ error: err });

        console.log("New Notification:", event_id);

        io.emit("new_notification", { id: result.insertId, user_id, event_id });

        res.status(201).json({ message: "Notification created" });
    });
});

app.put('/notifications/:id', (req, res) => {
    const { id } = req.params;
    console.log(id)
    const query = 'UPDATE notifications SET is_read = TRUE WHERE id = ?';
    db.query(query, [id], (err, result) => {
        if (err) return res.status(500).json({ message: 'Error updating notification' });
        res.json({ message: 'Notification marked as read' });
    });
});


app.get("/notifications", (req, res) => {
    db.query("SELECT * FROM notifications ORDER BY created_at DESC", (err, results) => {
        if (err) return res.status(500).json({ error: err });
        res.json(results);
    });
});

io.on("connection", (socket) => {
    console.log("User Connected:", socket.id);

    socket.on("new_notification", (notification) => {
        io.emit("new_notification", notification);
    });

    socket.on("disconnect", () => {
        console.log("User Disconnected:", socket.id);
    });
});

server.listen(5000);
