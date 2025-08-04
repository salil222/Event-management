const pool = require('../db');
const bcrypt = require('bcryptjs');

const SALT_ROUNDS = 10;

async function createUser({ name, email, password, isAdmin = 0, avatar = null, isVerified = 0 }) {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  const [result] = await pool.query(
    'INSERT INTO users (name, email, password, isAdmin, avatar, isVerified) VALUES (?, ?, ?, ?, ?, ?)',
    [name, email, hashedPassword, isAdmin, avatar, isVerified]
  );
  return result.insertId;
}

async function findUserByEmail(email) {
  const [rows] = await pool.query('SELECT * FROM users WHERE email = ?', [email]);
  return rows[0];
}

async function findUserById(id) {
  const [rows] = await pool.query('SELECT * FROM users WHERE id = ?', [id]);
  return rows[0];
}

async function setVerified(email) {
  await pool.query('UPDATE users SET isVerified = 1 WHERE email = ?', [email]);
}

async function setAdmin(id) {
  await pool.query('UPDATE users SET isAdmin = 1 WHERE id = ?', [id]);
}

module.exports = {
  createUser,
  findUserByEmail,
  findUserById,
  setVerified,
  setAdmin,
}; 