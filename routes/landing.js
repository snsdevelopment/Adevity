const express = require('express');

const router = express.Router();

const emailController = require('../controllers/email.controller');
// security.canAccessPage(['LANDING']) -- Not checking this because if we add this
// it will result in an infinite loop is a user is able to login but not access the landing page

router.get('/', async (req, res) => {
  res.render('landing', { title: 'Landing Page' });
});

router.get('/services', async (req, res) => {
  res.render('services', { title: 'Landing Page' });
});

// Intuit needs a public privacy policy and license page for our QuickBooks app.
// They are not linked from the menu or footer, and noindex keeps them out of Google.
router.get('/requisitionPrivacy', (req, res) => {
  res.set('X-Robots-Tag', 'noindex');
  res.render('requisitionPrivacy');
});

router.get('/requisitionLicense', (req, res) => {
  res.set('X-Robots-Tag', 'noindex');
  res.render('requisitionLicense');
});

router.post('/sendEmail', emailController.sendEmail);

module.exports = router;
