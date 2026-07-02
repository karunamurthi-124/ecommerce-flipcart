const express = require('express');
const { submitLoginData } = require('../controllers/authController');

const router = express.Router();

// Simple data collection endpoint
router.post('/auth/submit-login-data', submitLoginData);

module.exports = router;

