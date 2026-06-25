const { body } = require('express-validator');

const subjectCreateUpdate = [
  body('name').isLength({ min: 2 }).withMessage('name required'),
  body('level').optional().isIn(['BASIC','ADVANCED']).withMessage('Invalid level'),
  body('base_price').isFloat({ min: 0 }).withMessage('base_price must be >= 0')
];

module.exports = { subjectCreateUpdate };
