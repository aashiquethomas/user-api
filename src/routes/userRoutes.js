const router = require('express').Router();
const validate = require('../middleware/validate');
const { protect, selfOnly } = require('../middleware/auth');
const users = require('../controllers/userController');

router.post('/', validate.register, users.createUser); // register (public)

router.use(protect); // everything below needs a token

router.get('/', users.getUsers);
router.get('/:id', validate.id, users.getUser);
router.put('/:id', validate.id, selfOnly, validate.update, users.updateUser);
router.delete('/:id', validate.id, selfOnly, users.deleteUser);

module.exports = router;
