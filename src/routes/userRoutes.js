const express = require('express');
const { register, login, refresh } = require('../controllers/userController');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.post('/token/refresh', refresh);

module.exports = router;