const express = require('express');
const router  = express.Router();
const controller = require('../controllers/registrationController');

router.post('/', controller.registerUser);

module.exports = router;
