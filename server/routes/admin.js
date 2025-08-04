const express = require('express');
const { findUserById, setAdmin } = require('../models/user');
const { authGuard, adminGuard } = require('../middleware/auth');
const pool = require('../db');

const router = express.Router();

// Make another user an admin
router.post('/make-admin/:id', authGuard, adminGuard, async (req, res) => {
  try {
    const { id } = req.params;
    await setAdmin(id);
    res.json({ message: 'User promoted to admin' });
  } catch (err) {
    res.status(500).json({ message: 'Failed to promote user', error: err.message });
  }
});

// Get user by ID (admin only)
router.get('/user/:id', authGuard, adminGuard, async (req, res) => {
  try {
    const { id } = req.params;
    const user = await findUserById(id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin, avatar: user.avatar });
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch user', error: err.message });
  }
});

// Get all users (admin only)
router.get('/users', authGuard, adminGuard, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT id, name, email, isAdmin FROM users');
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch users', error: err.message });
  }
});

module.exports = router; 