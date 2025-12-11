const router = require('express').Router();
// Example minimal CRUD stubs
router.get('/', (req, res) => res.json({ message: 'list products' }));
router.post('/', (req, res) => res.json({ message: 'create product' }));
router.get('/:id', (req, res) => res.json({ message: 'get product' }));
router.put('/:id', (req, res) => res.json({ message: 'update product' }));
router.delete('/:id', (req, res) => res.json({ message: 'delete product' }));
module.exports = router;
