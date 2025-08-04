const express = require('express');
const { findUserById } = require('../models/user');
const { authGuard } = require('../middleware/auth');
const multer = require('multer');
const path = require('path');
const pool = require('../db');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '../uploads'));
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + '-' + file.originalname);
  },
});
const upload = multer({ storage });

const router = express.Router();

// Get user profile
router.get('/profile', authGuard, async (req, res) => {
  const user = await findUserById(req.user.id);
  if (!user) return res.status(404).json({ message: 'User not found' });
  res.json({ id: user.id, name: user.name, email: user.email, isAdmin: user.isAdmin, avatar: user.avatar });
});

// Update user profile (name, avatar)
router.put('/profile', authGuard, upload.single('avatar'), async (req, res) => {
  const { name } = req.body;
  let avatar = null;
  if (req.file) avatar = req.file.filename;
  try {
    let sql = 'UPDATE users SET name = ?';
    let params = [name];
    if (avatar) {
      sql += ', avatar = ?';
      params.push(avatar);
    }
    sql += ' WHERE id = ?';
    params.push(req.user.id);
    await pool.query(sql, params);
    res.json({ message: 'Profile updated', avatar });
  } catch (err) {
    res.status(500).json({ message: 'Update failed' });
  }
});

module.exports = router; 