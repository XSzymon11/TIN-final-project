function getPagination(req) {
    const page = Math.max(1, Number(req.query.page || 1));
    const limit = Math.min(50, Math.max(1, Number(req.query.limit || 10)));
    const offset = (page - 1) * limit;
    return { page, limit, offset };
}

module.exports = { getPagination };
