const router = require('express').Router();
const Cart = require('../models/Cart');
const { auth } = require('../middlewares/auth');

router.post('/add', auth, async (req, res) => {
    const { productId } = req.body;
    let cart = await Cart.findOne({ userId: req.user.id });

    if (!cart) cart = await Cart.create({ userId: req.user.id, items: [] });

    cart.items.push({ productId, qty: 1 });
    await cart.save();

    res.json(cart); 
});

module.exports = router;
