const router = require('express').Router();

const Product = require('../models/Product');
const { auth, adminOnly } = require('../middlewares/auth');

// getAll
router.get('/', async (req, res) => {
    res.json(await Product.find());
});

// ADD
router.post('/', auth, adminOnly, async (req, res) => {
    res.json(await Product.create(req.body));
});

// Update
router.put('/:id', auth, adminOnly, async (req, res) => {
    res.json(await Product.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

// delete
router.delete('/:id', auth, adminOnly, async (req, res) => {
    res.json(await Product.findByIdAndDelete(req.params.id));
});

module.exports = router;