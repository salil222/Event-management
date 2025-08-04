const express = require('express');
const multer = require('multer');
const path = require('path');
const { createBooking, getBookingsByUser, getAllBookings, deleteBooking } = require('../models/booking');
const { authGuard, adminGuard } = require('../middleware/auth');

const router = express.Router();

// Multer setup for image upload
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

// Create booking
router.post('/', authGuard, upload.single('image'), async (req, res) => {
  try {
    const { type, date, guests, address, phone } = req.body;
    const image = req.file ? req.file.filename : null;
    const bookingId = await createBooking({
      userId: req.user.id,
      type,
      date,
      guests,
      address,
      phone,
      image,
    });
    res.status(201).json({ message: 'Booking created', bookingId });
  } catch (err) {
    res.status(500).json({ message: 'Booking failed', error: err.message });
  }
});

// Get bookings for user
router.get('/my', authGuard, async (req, res) => {
  try {
    const bookings = await getBookingsByUser(req.user.id);
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch bookings', error: err.message });
  }
});

// Admin: get all bookings
router.get('/all', authGuard, adminGuard, async (req, res) => {
  try {
    const bookings = await getAllBookings();
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch all bookings', error: err.message });
  }
});

// Delete booking (admin only)
router.delete('/:id', authGuard, adminGuard, async (req, res) => {
  try {
    const { id } = req.params;
    const success = await deleteBooking(id);
    if (!success) {
      return res.status(404).json({ message: 'Booking not found' });
    }
    res.json({ message: 'Booking deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to delete booking', error: err.message });
  }
});

module.exports = router; 