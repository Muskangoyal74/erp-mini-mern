const router = require('express').Router();
router.get('/', (req, res) => res.json({ message: 'list employees' }));
router.post('/', (req, res) => res.json({ message: 'create employee' }));
module.exports = router;
