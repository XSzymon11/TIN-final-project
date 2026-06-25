const { body } = require('express-validator');

const studentCreateUpdate = [
  body('user_id').optional({ nullable: true }).isInt().withMessage('user_id must be int'),
  body('first_name').isLength({ min: 2 }).withMessage('first_name required'),
  body('last_name').isLength({ min: 2 }).withMessage('last_name required'),
  body('student_no').isLength({ min: 3 }).withMessage('student_no required'),
  body('birth_date').isISO8601().withMessage('birth_date must be date (YYYY-MM-DD)')
];

module.exports = { studentCreateUpdate };
