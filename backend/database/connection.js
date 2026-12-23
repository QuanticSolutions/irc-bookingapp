const mysql = require("mysql2");

const pool = mysql.createPool({
  connectionLimit: 2,
  host: 'localhost',
  user: 'quanticsols_booking',
  password: 'bookingadmin123',
  database: 'quanticsols_bookingsystem',
  port: 3306
});

module.exports = pool; 