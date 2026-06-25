const { body } = require('express-validator');

const tutorCreateUpdate = [
  body('user_id').optional({ nullable: true }).isInt().withMessage('user_id must be int'),
  body('first_name').isLength({ min: 2 }).withMessage('first_name required'),
  body('last_name').isLength({ min: 2 }).withMessage('last_name required'),
  body('expertise').isLength({ min: 2 }).withMessage('expertise required'),
  body('hourly_rate').isFloat({ min: 0 }).withMessage('hourly_rate must be >= 0')
];

module.exports = { tutorCreateUpdate };
