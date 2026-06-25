const pool = require('../config/db');
const { validationResult } = require('express-validator');
const { getPagination } = require('../utils/pagination');

async function list(req, res) {
  const { limit, offset, page } = getPagination(req);

  const [[countRow]] = await pool.query('SELECT COUNT(*) AS cnt FROM subjects');
  const [rows] = await pool.query(
    'SELECT id, name, level, base_price FROM subjects ORDER BY id DESC LIMIT ? OFFSET ?',
    [limit, offset]
  );

  res.json({ page, limit, total: countRow.cnt, items: rows });
}

async function details(req, res) {
  const id = Number(req.params.id);
  const [rows] = await pool.query('SELECT * FROM subjects WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });

  // pokaż powiązane sesje
  const [sessions] = await pool.query(
    `SELECT s.id, s.scheduled_at, s.status,
            CONCAT(st.first_name,' ',st.last_name) AS student_name,
            CONCAT(t.first_name,' ',t.last_name) AS tutor_name,
            ss.hours, ss.final_price
       FROM session_subjects ss
       JOIN sessions s ON s.id = ss.session_id
       JOIN students st ON st.id = s.student_id
       JOIN tutors t ON t.id = s.tutor_id
      WHERE ss.subject_id = ?
      ORDER BY s.scheduled_at DESC
      LIMIT 20`,
    [id]
  );

  res.json({ ...rows[0], sessions });
}

async function create(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, level = 'BASIC', base_price } = req.body;
  const [r] = await pool.query(
    'INSERT INTO subjects(name, level, base_price) VALUES (?,?,?)',
    [name, level, base_price]
  );

  const [created] = await pool.query('SELECT * FROM subjects WHERE id=?', [r.insertId]);
  res.status(201).json(created[0]);
}

async function update(req, res) {
  const id = Number(req.params.id);
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

  const { name, level, base_price } = req.body;
  await pool.query(
    'UPDATE subjects SET name=?, level=?, base_price=? WHERE id=?',
    [name, level, base_price, id]
  );

  const [rows] = await pool.query('SELECT * FROM subjects WHERE id=?', [id]);
  if (!rows.length) return res.status(404).json({ message: 'Not found' });
  res.json(rows[0]);
}

async function remove(req, res) {
  const id = Number(req.params.id);
  const [r] = await pool.query('DELETE FROM subjects WHERE id=?', [id]);
  if (r.affectedRows === 0) return res.status(404).json({ message: 'Not found' });
  res.status(204).send();
}

module.exports = { list, details, create, update, remove };
