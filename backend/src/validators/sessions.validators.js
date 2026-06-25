const { body } = require('express-validator');

const sessionCreate = [
  body('student_id').optional().isInt().withMessage('student_id must be int'),
  body('tutor_id').isInt().withMessage('tutor_id required'),
  body('scheduled_at').isISO8601().withMessage('scheduled_at must be ISO date-time'),
  body('status').optional().isIn(['BOOKED','DONE','CANCELLED']).withMessage('Invalid status'),
  body('notes').optional({ nullable: true }).isString(),
  body('subjects').optional().isArray().withMessage('subjects must be array'),
  body('subjects.*.subject_id').optional().isInt().withMessage('subject_id must be int'),
  body('subjects.*.hours').optional().isFloat({ min: 0.25 }).withMessage('hours must be >= 0.25')
];

const sessionUpdate = [
  body('scheduled_at').optional().isISO8601().withMessage('scheduled_at must be ISO date-time'),
  body('status').optional().isIn(['BOOKED','DONE','CANCELLED']).withMessage('Invalid status'),
  body('notes').optional({ nullable: true }).isString(),
  body('subjects').optional().isArray().withMessage('subjects must be array'),
  body('subjects.*.subject_id').optional().isInt().withMessage('subject_id must be int'),
  body('subjects.*.hours').optional().isFloat({ min: 0.25 }).withMessage('hours must be >= 0.25')
];

module.exports = { sessionCreate, sessionUpdate };
