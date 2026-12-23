const express = require('express');
const cors = require('cors');
const app = express();


const allowedOrigins = [
  "https://bookingsystem.quanticsols.com",
  "http://localhost:5175",
];

const corsOptions = {
  origin: function (origin, callback) {
    if (!origin || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      callback(new Error("Not allowed by CORS"));
    }
  },
  credentials: true
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/events", require('./routes/events.js'));
app.use("/discounts", require('./routes/discounts.js'));
app.use("/event_discounts", require('./routes/event_discounts.js'));
app.use("/users", require('./routes/users.js'));
app.use("/pricing_tiers", require('./routes/price.js'));
app.use("/venues", require('./routes/venues.js'));
app.use("/payments", require('./routes/payments.js'));
app.use("/auth", require('./routes/auth.js'));

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
