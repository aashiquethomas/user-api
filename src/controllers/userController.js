const { matchedData } = require('express-validator');
const User = require('../models/User');
const ApiError = require('../utils/ApiError');
const sendResponse = require('../utils/sendResponse');

const findUser = async (id) => {
  const user = await User.findById(id);
  if (!user) throw new ApiError(404, 'User not found');
  return user;
};

exports.createUser = async (req, res) => {
  // matchedData keeps only the validated fields
  const user = await User.create(matchedData(req, { locations: ['body'] }));
  sendResponse(res, 201, 'User created successfully', user);
};

exports.getUsers = async (req, res) => {
  const users = await User.find();
  sendResponse(res, 200, 'Users fetched successfully', users);
};

exports.getUser = async (req, res) => {
  const user = await findUser(req.params.id);
  sendResponse(res, 200, 'User fetched successfully', user);
};

exports.updateUser = async (req, res) => {
  const user = await findUser(req.params.id);
  user.set(matchedData(req, { locations: ['body'] }));
  await user.save(); // save() runs the password hashing hook
  sendResponse(res, 200, 'User updated successfully', user);
};

exports.deleteUser = async (req, res) => {
  const user = await findUser(req.params.id);
  await user.deleteOne();
  sendResponse(res, 200, 'User deleted successfully');
};
