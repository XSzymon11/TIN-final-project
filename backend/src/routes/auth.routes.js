const router = require('express').Router();
const { register, login, me } = require('../controllers/auth.controller');
const { registerValidator, loginValidator } = require('../validators/auth.validators');
const { authOptional, authRequired } = require('../middleware/auth.middleware');

router.post('/register', registerValidator, register);
router.post('/login', loginValidator, login);
router.get('/me', authOptional, me);
router.get('/me/secure', authRequired, me);

module.exports = router;
