const pool = require('../config/db');
const { validationResult } = require('express-validator');
const { getPagination } = require('../utils/pagination');

async function list(req, res) {
  const { limit, offset, page } = getPagination(req);

  const [[countRow]] = await pool.query('SELECT COUNT(*) AS cnt FROM tutors');
  const [rows] = await pool.query(
    `SELECT id, first_name, last_name, expertise, hourly_rate
       FROM tutors
      ORDER BY id DESC
      LIMIT ? OFFSET ?`,
    [limit, offset]
  );

  res.json({ page, limit, total: countRow.cnt, items: rows });
}

async function details(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query('SELECT * FROM tutors WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });

  const [sessions] = await pool.query(
    `SELECT s.id, s.scheduled_at, s.status,
            CONCAT(st.first_name,' ',st.last_name) AS student_name
       FROM sessions s
       JOIN students st ON st.id = s.student_id
      WHERE s.tutor_id = ?
      ORDER BY s.scheduled_at DESC
      LIMIT 20`,
    [id]
  );

  res.json({ ...rows[0], sessions });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { user_id = null, first_name, last_name, expertise, hourly_rate } = req.body;
  const [r] = await pool.query(
    'INSERT INTO tutors(user_id, first_name, last_name, expertise, hourly_rate) VALUES (?,?,?,?,?)',
    [user_id, first_name, last_name, expertise, hourly_rate]
  );

  const [created] = await pool.query('SELECT * FROM tutors WHERE id=?', [r.insertId]);
  res.status(201).json(created[0]);
}

async function update(req, res) {
  const id = Number(req.params.id);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { user_id = null, first_name, last_name, expertise, hourly_rate } = req.body;
  await pool.query(
    'UPDATE tutors SET user_id=?, first_name=?, last_name=?, expertise=?, hourly_rate=? WHERE id=?',
    [user_id, first_name, last_name, expertise, hourly_rate, id]
  );

  const [rows] = await pool.query('SELECT * FROM tutors WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
}

async function remove(req, res) {
  const id = Number(req.params.id);
  const [r] = await pool.query('DELETE FROM tutors WHERE id=?', [id]);
  if (r.affectedRows === 0) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
}

module.exports = { list, details, create, update, remove };
