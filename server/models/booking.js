const pool = require('../db');

async function createBooking({ userId, type, date, guests, address, phone, image }) {
  const [result] = await pool.query(
    'INSERT INTO bookings (userId, type, date, guests, address, phone, image) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [userId, type, date, guests, address, phone, image]
  );
  return result.insertId;
}

async function getBookingsByUser(userId) {
  const [rows] = await pool.query('SELECT * FROM bookings WHERE userId = ? ORDER BY date DESC', [userId]);
  return rows;
}

async function getAllBookings() {
  const [rows] = await pool.query('SELECT * FROM bookings ORDER BY date DESC');
  return rows;
}

async function deleteBooking(bookingId) {
  const [result] = await pool.query('DELETE FROM bookings WHERE id = ?', [bookingId]);
  return result.affectedRows > 0;
}

module.exports = {
  createBooking,
  getBookingsByUser,
  getAllBookings,
  deleteBooking,
}; 