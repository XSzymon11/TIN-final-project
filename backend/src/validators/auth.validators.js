const { body } = require('express-validator');

const registerValidator = [
  body('email').isEmail().withMessage('Invalid email'),
  body('password').isLength({ min: 8 }).withMessage('Password too short (min 8)'),
  body('role').optional().isIn(['STUDENT','TUTOR']).withMessage('Invalid role'),
  body('firstName').isLength({ min: 2 }).withMessage('firstName required'),
  body('lastName').isLength({ min: 2 }).withMessage('lastName required')
];

const loginValidator = [
  body('email').isEmail(),
  body('password').isLength({ min: 1 })
];

module.exports = { registerValidator, loginValidator };
