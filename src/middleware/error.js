const sendResponse = require('../utils/sendResponse');

exports.notFound = (req, res) => sendResponse(res, 404, 'Route not found');

// Centralized error handler: must have 4 parameters
exports.errorHandler = (err, req, res, next) => {
  let status = err.status || 500;
  let message = err.message;

  if (err.code === 11000) {
    status = 400;
    message = 'Email already registered';
  } else if (err.name === 'ValidationError' || err.name === 'CastError') {
    status = 400;
  }

  if (status === 500) {
    console.error(err);
    message = 'Server error';
  }

  sendResponse(res, status, message, err.data || null);
};
