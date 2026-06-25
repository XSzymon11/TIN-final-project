const router = require('express').Router();
const ctrl = require('../controllers/tutors.controller');
const { tutorCreateUpdate } = require('../validators/tutors.validators');
const { authOptional, authRequired } = require('../middleware/auth.middleware');
const { requireRole } = require('../middleware/role.middleware');

router.get('/', authOptional, ctrl.list);
router.get('/:id', authOptional, ctrl.details);

router.post('/', authRequired, requireRole('ADMIN'), tutorCreateUpdate, ctrl.create);
router.put('/:id', authRequired, requireRole('ADMIN'), tutorCreateUpdate, ctrl.update);
router.delete('/:id', authRequired, requireRole('ADMIN'), ctrl.remove);

module.exports = router;
