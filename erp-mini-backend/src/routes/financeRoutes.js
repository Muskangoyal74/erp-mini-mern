const router = require('express').Router();
router.get('/transactions', (req, res) => res.json({ message: 'list transactions' }));
router.post('/transactions', (req, res) => res.json({ message: 'create transaction' }));
module.exports = router;
