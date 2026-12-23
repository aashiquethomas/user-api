const { body, param, validationResult } = require('express-validator');
const ApiError = require('../utils/ApiError');

// Runs after the rules and stops the request if any of them failed
const check = (req, res, next) => {
  const result = validationResult(req);
  if (result.isEmpty()) return next();
  const errors = result.array().map((e) => ({ field: e.path, message: e.msg }));
  next(new ApiError(400, 'Validation failed', errors));
};

const name = () =>
  body('name').isString().withMessage('Name is required').bail()
    .trim().notEmpty().withMessage('Name is required');

const email = () =>
  body('email').isString().withMessage('Email is required').bail()
    .trim().isEmail().withMessage('Invalid email format').toLowerCase();

const password = () =>
  body('password').isString().withMessage('Password is required').bail()
    .isLength({ min: 6, max: 72 }).withMessage('Password must be 6 to 72 characters');

exports.register = [name(), email(), password(), check];

exports.login = [
  email(),
  body('password').isString().notEmpty().withMessage('Password is required'),
  check,
];

exports.update = [
  name().optional(),
  email().optional(),
  password().optional(),
  check,
];

exports.id = [param('id').isMongoId().withMessage('Invalid user id'), check];
