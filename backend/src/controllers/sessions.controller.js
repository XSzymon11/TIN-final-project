const pool = require('../config/db');
const { validationResult } = require('express-validator');
const { getPagination } = require('../utils/pagination');

function normalizeMySqlDatetime(value) {
    if (!value) return null;

    let s = String(value).trim();

    s = s.replace('Z', '');

    if (s.includes('.')) s = s.split('.')[0];

    if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(s)) {
        s += ':00';
    }

    s = s.replace('T', ' ');

    if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}$/.test(s)) {
        s += ':00';
    }

    return s;
}

async function getStudentIdForUser(userId) {
    const [st] = await pool.query('SELECT id FROM students WHERE user_id=?', [userId]);
    return st.length ? st[0].id : null;
}

async function getTutorIdForUser(userId) {
    const [t] = await pool.query('SELECT id FROM tutors WHERE user_id=?', [userId]);
    return t.length ? t[0].id : null;
}

async function list(req, res) {
    const { limit, offset, page } = getPagination(req);
    const role = req.user?.role;

    let where = '';
    const params = [];

    if (role === 'STUDENT') {
        where = 'WHERE st.user_id = ?';
        params.push(req.user.id);
    } else if (role === 'TUTOR') {
        where = 'WHERE t.user_id = ?';
        params.push(req.user.id);
    } else if (role === 'ADMIN') {
        where = '';
    } else {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const status = req.query.status;
    if (status) {
        where += (where ? ' AND' : 'WHERE') + ' s.status = ?';
        params.push(status);
    }

    const [[countRow]] = await pool.query(
        `SELECT COUNT(*) AS cnt
       FROM sessions s
       JOIN students st ON st.id = s.student_id
       JOIN tutors t    ON t.id  = s.tutor_id
       ${where}`,
        params
    );

    const [rows] = await pool.query(
        `SELECT s.id, s.scheduled_at, s.status,
            CONCAT(st.first_name,' ',st.last_name) AS student_name,
            CONCAT(t.first_name,' ',t.last_name)  AS tutor_name,
            IFNULL(SUM(ss.final_price), 0) AS total_price
       FROM sessions s
       JOIN students st ON st.id = s.student_id
       JOIN tutors t    ON t.id  = s.tutor_id
       LEFT JOIN session_subjects ss ON ss.session_id = s.id
       ${where}
      GROUP BY s.id
      ORDER BY s.scheduled_at DESC
      LIMIT ? OFFSET ?`,
        [...params, limit, offset]
    );

    res.json({ page, limit, total: countRow.cnt, items: rows });
}

async function details(req, res) {
    const id = Number(req.params.id);
    const role = req.user?.role;

    const [rows] = await pool.query(
        `SELECT s.*,
            st.user_id AS student_user_id,
            t.user_id  AS tutor_user_id,
            st.first_name AS student_first_name, st.last_name AS student_last_name, st.student_no,
            t.first_name  AS tutor_first_name,   t.last_name  AS tutor_last_name,   t.expertise, t.hourly_rate
       FROM sessions s
       JOIN students st ON st.id = s.student_id
       JOIN tutors t    ON t.id  = s.tutor_id
      WHERE s.id = ?`,
        [id]
    );

    if (!rows.length) return res.status(404).json({ message: 'Not found' });

    if (role === 'STUDENT' && rows[0].student_user_id !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (role === 'TUTOR' && rows[0].tutor_user_id !== req.user.id) {
        return res.status(403).json({ message: 'Forbidden' });
    }
    if (role !== 'ADMIN' && role !== 'STUDENT' && role !== 'TUTOR') {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    const [subjects] = await pool.query(
        `SELECT sub.id, sub.name, sub.level, sub.base_price,
            ss.hours, ss.final_price
       FROM session_subjects ss
       JOIN subjects sub ON sub.id = ss.subject_id
      WHERE ss.session_id = ?`,
        [id]
    );

    const { student_user_id, tutor_user_id, ...rest } = rows[0];
    res.json({ ...rest, subjects });
}

async function create(req, res) {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const role = req.user.role;

    let {
        student_id,
        tutor_id,
        scheduled_at,
        scheduledAt,
        status = 'BOOKED',
        notes = null,
        subjects = []
    } = req.body;

    const rawScheduled = scheduled_at ?? scheduledAt;
    const normalizedScheduled = normalizeMySqlDatetime(rawScheduled);

    if (!normalizedScheduled) {
        return res.status(400).json({ message: 'scheduled_at is required' });
    }

    if (role === 'STUDENT') {
        const stId = await getStudentIdForUser(req.user.id);
        if (!stId) return res.status(400).json({ message: 'No student profile' });
        student_id = stId;
    } else if (role !== 'ADMIN') {
        return res.status(403).json({ message: 'Forbidden' });
    }

    const [r] = await pool.query(
        'INSERT INTO sessions(student_id, tutor_id, scheduled_at, status, notes) VALUES (?,?,?,?,?)',
        [student_id, tutor_id, normalizedScheduled, status, notes]
    );

    const sessionId = r.insertId;

    if (Array.isArray(subjects)) {
        for (const item of subjects) {
            const [subRows] = await pool.query('SELECT base_price FROM subjects WHERE id=?', [item.subject_id]);
            if (!subRows.length) continue;

            const hours = Number(item.hours || 1);
            const finalPrice = Number(subRows[0].base_price) * hours;

            await pool.query(
                'INSERT INTO session_subjects(session_id, subject_id, hours, final_price) VALUES (?,?,?,?)',
                [sessionId, item.subject_id, hours, finalPrice]
            );
        }
    }

    res.status(201).json({ id: sessionId });
}

async function update(req, res) {
    const id = Number(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const role = req.user.role;
    const { scheduled_at, scheduledAt, status, notes, subjects } = req.body;

    const rawScheduled = scheduled_at ?? scheduledAt;
    const normalizedScheduled = rawScheduled ? normalizeMySqlDatetime(rawScheduled) : null;

    if (role === 'TUTOR') {
        const tutorId = await getTutorIdForUser(req.user.id);
        if (!tutorId) return res.status(400).json({ message: 'No tutor profile' });

        const [own] = await pool.query('SELECT id FROM sessions WHERE id=? AND tutor_id=?', [id, tutorId]);
        if (!own.length) return res.status(403).json({ message: 'Forbidden' });

        await pool.query(
            'UPDATE sessions SET status=COALESCE(?,status), notes=COALESCE(?,notes) WHERE id=?',
            [status ?? null, notes ?? null, id]
        );
    }

    else if (role === 'STUDENT') {
        const stId = await getStudentIdForUser(req.user.id);
        if (!stId) return res.status(400).json({ message: 'No student profile' });

        const [own] = await pool.query('SELECT id FROM sessions WHERE id=? AND student_id=?', [id, stId]);
        if (!own.length) return res.status(403).json({ message: 'Forbidden' });

        if (status !== 'CANCELLED') {
            return res.status(403).json({ message: 'Student can only cancel session' });
        }
        await pool.query('UPDATE sessions SET status=? WHERE id=?', ['CANCELLED', id]);
    }

    else if (role === 'ADMIN') {
        await pool.query(
            `UPDATE sessions
          SET scheduled_at = COALESCE(?, scheduled_at),
              status       = COALESCE(?, status),
              notes        = COALESCE(?, notes)
        WHERE id=?`,
            [normalizedScheduled ?? null, status ?? null, notes ?? null, id]
        );

        if (Array.isArray(subjects)) {
            await pool.query('DELETE FROM session_subjects WHERE session_id=?', [id]);

            for (const item of subjects) {
                const [subRows] = await pool.query('SELECT base_price FROM subjects WHERE id=?', [item.subject_id]);
                if (!subRows.length) continue;

                const hours = Number(item.hours || 1);
                const finalPrice = Number(subRows[0].base_price) * hours;

                await pool.query(
                    'INSERT INTO session_subjects(session_id, subject_id, hours, final_price) VALUES (?,?,?,?)',
                    [id, item.subject_id, hours, finalPrice]
                );
            }
        }
    } else {
        return res.status(401).json({ message: 'Unauthorized' });
    }

    res.json({ ok: true });
}

async function remove(req, res) {
    const id = Number(req.params.id);
    const role = req.user.role;

    if (role !== 'ADMIN') return res.status(403).json({ message: 'Forbidden' });

    const [r] = await pool.query('DELETE FROM sessions WHERE id=?', [id]);
    if (r.affectedRows === 0) return res.status(404).json({ message: 'Not found' });

    res.status(204).send();
}

module.exports = { list, details, create, update, remove };
