const jwt = require('jsonwebtoken');
const env = require('../config/env');

function authRequired(req, res, next) {
    const header = req.headers.authorization || '';
    const [type, token] = header.split(' ');
    if (type !== 'Bearer' || !token) return res.status(401).json({ message: 'Unauthorized' });

    try {
        req.user = jwt.verify(token, env.JWT_SECRET);
        next();
    } catch {
        return res.status(401).json({ message: 'Unauthorized' });
    }
}

function authOptional(req, res, next) {
    const header = req.headers.authorization || '';
    const [type, token] = header.split(' ');
    if (type === 'Bearer' && token) {
        try { req.user = jwt.verify(token, env.JWT_SECRET); } catch {}
    }
    next();
}

module.exports = { authRequired, authOptional };
