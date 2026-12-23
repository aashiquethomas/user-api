const router = require('express').Router();
const validate = require('../middleware/validate');
const { login } = require('../controllers/authController');

router.post('/login', validate.login, login);

module.exports = router;
