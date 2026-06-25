const router = require('express').Router();
const ctrl = require('../controllers/students.controller');
const { studentCreateUpdate } = require('../validators/students.validators');
const { authRequired } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.get('/', authRequired, requireRole('ADMIN'), ctrl.list);
router.get('/:id', authRequired, requireRole('ADMIN'), ctrl.details);
router.post('/', authRequired, requireRole('ADMIN'), studentCreateUpdate, ctrl.create);
router.put('/:id', authRequired, requireRole('ADMIN'), studentCreateUpdate, ctrl.update);
router.delete('/:id', authRequired, requireRole('ADMIN'), ctrl.remove);

module.exports = router;
