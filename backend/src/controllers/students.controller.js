const pool = require('../config/db');
const { validationResult } = require('express-validator');
const { getPagination } = require('../utils/pagination');

async function list(req, res) {
  const { limit, offset, page } = getPagination(req);

  const [[countRow]] = await pool.query('SELECT COUNT(*) AS cnt FROM students');
  const [rows] = await pool.query(
    `SELECT id, first_name, last_name, student_no, birth_date
       FROM students
      ORDER BY id DESC
      LIMIT ? OFFSET ?`,
    [limit, offset]
  );

  res.json({ page, limit, total: countRow.cnt, items: rows });
}

async function details(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query('SELECT * FROM students WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });

  const [sessions] = await pool.query(
    `SELECT s.id, s.scheduled_at, s.status,
            CONCAT(t.first_name,' ',t.last_name) AS tutor_name
       FROM sessions s
       JOIN tutors t ON t.id = s.tutor_id
      WHERE s.student_id = ?
      ORDER BY s.scheduled_at DESC
      LIMIT 20`,
    [id]
  );

  res.json({ ...rows[0], sessions });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { user_id = null, first_name, last_name, student_no, birth_date } = req.body;
  const [r] = await pool.query(
    'INSERT INTO students(user_id, first_name, last_name, student_no, birth_date) VALUES (?,?,?,?,?)',
    [user_id, first_name, last_name, student_no, birth_date]
  );

  const [created] = await pool.query('SELECT * FROM students WHERE id=?', [r.insertId]);
  res.status(201).json(created[0]);
}

async function update(req, res) {
  const id = Number(req.params.id);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { user_id = null, first_name, last_name, student_no, birth_date } = req.body;
  await pool.query(
    'UPDATE students SET user_id=?, first_name=?, last_name=?, student_no=?, birth_date=? WHERE id=?',
    [user_id, first_name, last_name, student_no, birth_date, id]
  );

  const [rows] = await pool.query('SELECT * FROM students WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
}

async function remove(req, res) {
  const id = Number(req.params.id);
  const [r] = await pool.query('DELETE FROM students WHERE id=?', [id]);
  if (r.affectedRows === 0) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
}

module.exports = { list, details, create, update, remove };
