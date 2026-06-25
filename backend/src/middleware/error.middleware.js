function notFound(req, res) {
    res.status(404).json({ message: 'Not found' });
}

function errorHandler(err, req, res, next) {
    console.error(err);

    if (err && typeof err.message === 'string' && err.message.includes('CORS blocked')) {
        return res.status(403).json({ message: 'CORS blocked (localhost only).' });
    }

    res.status(500).json({ message: 'Server error' });
}

module.exports = { notFound, errorHandler };
