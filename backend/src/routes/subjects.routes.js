const router = require('express').Router();
const ctrl = require('../controllers/subjects.controller');
const { subjectCreateUpdate } = require('../validators/subjects.validators');
const { authOptional, authRequired } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.get('/', authOptional, ctrl.list);
router.get('/:id', authOptional, ctrl.details);

router.post('/', authRequired, requireRole('ADMIN'), subjectCreateUpdate, ctrl.create);
router.put('/:id', authRequired, requireRole('ADMIN'), subjectCreateUpdate, ctrl.update);
router.delete('/:id', authRequired, requireRole('ADMIN'), ctrl.remove);

module.exports = router;
