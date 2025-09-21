const express = require('express');

const router = express.Router();
const emailController = require('../controllers/email.controller');

router.get('/', async (req, res) => {
  res.render('floorplan/floorplan', { title: 'Floor Plan - Coming Soon' });
});

router.post('/sendEmail', emailController.sendEmail);

module.exports = router;
