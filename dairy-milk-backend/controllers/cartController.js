const Cart = require("../models/Cart");
const Product = require("../models/Product");

// @desc   Get My Cart
// @route  GET /api/cart
// @access Private
exports.getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user.id }).populate(
      "items.product",
      "name price emoji isAvailable stock"
    );

    if (!cart) {
      cart = { items: [], totalPrice: 0, totalItems: 0 };
    }

    res.json({ success: true, cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Add Item to Cart
// @route  POST /api/cart/add
// @access Private
exports.addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product nahi mila" });
    }
    if (!product.isAvailable || product.stock < quantity) {
      return res.status(400).json({ success: false, message: "Product available nahi hai" });
    }

    let cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      cart = new Cart({ user: req.user.id, items: [] });
    }

    // Check if item already in cart
    const existingIndex = cart.items.findIndex(
      (item) => item.product.toString() === productId
    );

    if (existingIndex >= 0) {
      cart.items[existingIndex].quantity += Number(quantity);
    } else {
      cart.items.push({
        product:  productId,
        name:     product.name,
        price:    product.price,
        quantity: Number(quantity),
        emoji:    product.emoji,
      });
    }

    await cart.save();
    res.json({ success: true, message: "Cart mein add ho gaya!", cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update Cart Item Quantity
// @route  PUT /api/cart/update/:productId
// @access Private
exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await Cart.findOne({ user: req.user.id });

    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart nahi mila" });
    }

    const itemIndex = cart.items.findIndex(
      (item) => item.product.toString() === req.params.productId
    );

    if (itemIndex < 0) {
      return res.status(404).json({ success: false, message: "Item cart mein nahi hai" });
    }

    if (quantity <= 0) {
      cart.items.splice(itemIndex, 1);
    } else {
      cart.items[itemIndex].quantity = Number(quantity);
    }

    await cart.save();
    res.json({ success: true, message: "Cart update ho gaya!", cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Remove Item from Cart
// @route  DELETE /api/cart/remove/:productId
// @access Private
exports.removeFromCart = async (req, res) => {
  try {
    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart) {
      return res.status(404).json({ success: false, message: "Cart nahi mila" });
    }

    cart.items = cart.items.filter(
      (item) => item.product.toString() !== req.params.productId
    );

    await cart.save();
    res.json({ success: true, message: "Item remove ho gaya!", cart });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Clear Cart
// @route  DELETE /api/cart/clear
// @access Private
exports.clearCart = async (req, res) => {
  try {
    await Cart.findOneAndUpdate(
      { user: req.user.id },
      { items: [], totalPrice: 0, totalItems: 0 }
    );
    res.json({ success: true, message: "Cart clear ho gaya!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
