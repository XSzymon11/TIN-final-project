const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator');
const env = require('../config/env');
const pool = require('../config/db');

function sign(user) {
  return jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    env.JWT_SECRET,
    { expiresIn: '8h' }
  );
}

async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password, role = 'STUDENT', firstName, lastName } = req.body;

  const safeRole = (role === 'TUTOR' || role === 'STUDENT') ? role : 'STUDENT';

  const [existing] = await pool.query('SELECT id FROM users WHERE email=?', [email]);
  if (existing.length) return res.status(409).json({ message: 'Email already used' });

  const hash = await bcrypt.hash(password, 10);
  const [result] = await pool.query(
    'INSERT INTO users(email, password_hash, role) VALUES (?,?,?)',
    [email, hash, safeRole]
  );

  const userId = result.insertId;

  if (safeRole === 'STUDENT') {
    const studentNo = `S${String(Date.now()).slice(-5)}`;
    await pool.query(
      'INSERT INTO students(user_id, first_name, last_name, student_no, birth_date) VALUES (?,?,?,?,?)',
      [userId, firstName, lastName, studentNo, '2000-01-01']
    );
  } else if (safeRole === 'TUTOR') {
    await pool.query(
      'INSERT INTO tutors(user_id, first_name, last_name, expertise, hourly_rate) VALUES (?,?,?,?,?)',
      [userId, firstName, lastName, 'Ogólne', 100.00]
    );
  }

  const [userRows] = await pool.query('SELECT id,email,role FROM users WHERE id=?', [userId]);
  const token = sign(userRows[0]);
  res.status(201).json({ token, user: userRows[0] });
}

async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { email, password } = req.body;

  const [rows] = await pool.query('SELECT id,email,role,password_hash FROM users WHERE email=?', [email]);
  if (!rows.length) return res.status(401).json({ message: 'Invalid credentials' });

  const user = rows[0];
  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) return res.status(401).json({ message: 'Invalid credentials' });

  const token = sign(user);
  res.json({ token, user: { id: user.id, email: user.email, role: user.role } });
}

async function me(req, res) {
  res.json({ user: req.user || null });
}

module.exports = { register, login, me };
