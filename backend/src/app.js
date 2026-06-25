const express = require('express');
const cors = require('cors');

const { notFound, errorHandler } = require('./middleware/error.middleware');

const app = express();

app.use((req, res, next) => {
  const ip = (req.ip || '').replace('::ffff:', '');
  const host = (req.hostname || '').toLowerCase();

  const isLocalIp = ip === '127.0.0.1' || ip === '::1';
  const isLocalHost = host === 'localhost' || host === '127.0.0.1' || host === '::1';

  if (!isLocalIp && !isLocalHost) {
    return res.status(403).json({ message: 'This API is available only on localhost.' });
  }
  next();
});

app.use(cors({
  origin: (origin, cb) => {
    if (!origin) return cb(null, true); // curl/postman

    try {
      const u = new URL(origin);
      const ok =
        u.hostname === 'localhost' ||
        u.hostname === '127.0.0.1' ||
        u.hostname === '::1';

      if (ok) return cb(null, true);
      return cb(new Error('CORS blocked (localhost only).'));
    } catch {
      if (origin === 'null') return cb(null, true);
      return cb(new Error('CORS blocked (invalid Origin).'));
    }
  },
  credentials: true
}));

app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ ok: true, app: 'TutorHub API' });
});

app.use('/api/auth', require('./routes/auth.routes'));
app.use('/api/subjects', require('./routes/subjects.routes'));
app.use('/api/sessions', require('./routes/sessions.routes'));
app.use('/api/students', require('./routes/students.routes'));
app.use('/api/tutors', require('./routes/tutors.routes'));

app.use(notFound);
app.use(errorHandler);

module.exports = app;
