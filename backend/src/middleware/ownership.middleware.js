const pool = require('../config/db');

async function canAccessSession(req, res, next) {
  const sessionId = Number(req.params.id);
  if (!sessionId) return res.status(400).json({ message: 'Invalid id' });

  const role = req.user?.role;
  if (role === 'ADMIN') return next();

  const [rows] = await pool.query(
    `SELECT s.id,
            st.user_id AS student_user_id,
            t.user_id AS tutor_user_id
       FROM sessions s
       JOIN students st ON st.id = s.student_id
       JOIN tutors t    ON t.id  = s.tutor_id
      WHERE s.id = ?`,
    [sessionId]
  );

  if (rows.length === 0) return res.status(404).json({ message: 'Not found' });

  const row = rows[0];
  if (role === 'STUDENT' && row.student_user_id === req.user.id) return next();
  if (role === 'TUTOR' && row.tutor_user_id === req.user.id) return next();

  return res.status(403).json({ message: 'Forbidden' });
}

module.exports = { canAccessSession };
