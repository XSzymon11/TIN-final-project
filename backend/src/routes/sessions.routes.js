const router = require('express').Router();
const ctrl = require('../controllers/sessions.controller');
const { authRequired } = require('../middleware/auth.middleware');
const { canAccessSession } = require('../middleware/ownership.middleware');
const { sessionCreate, sessionUpdate } = require('../validators/sessions.validators');

router.get('/', authRequired, ctrl.list);
router.get('/:id', authRequired, canAccessSession, ctrl.details);

router.post('/', authRequired, sessionCreate, ctrl.create);
router.put('/:id', authRequired, canAccessSession, sessionUpdate, ctrl.update);
router.delete('/:id', authRequired, ctrl.remove);

module.exports = router;
