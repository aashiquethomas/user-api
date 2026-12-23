const jwt = require('jsonwebtoken');
const ApiError = require('../utils/ApiError');

// Requires header:  Authorization: Bearer <token>
exports.protect = (req, res, next) => {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) return next(new ApiError(401, 'Token missing'));

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch {
    next(new ApiError(401, 'Invalid or expired token'));
  }
};

// Users may only change their own account
exports.selfOnly = (req, res, next) => {
  if (req.user.id !== req.params.id) {
    return next(new ApiError(403, 'You can only change your own account'));
  }
  next();
};
