const Order = require("../models/Order");
const Cart = require("../models/Cart");
const Product = require("../models/Product");

// @desc   Place New Order
// @route  POST /api/orders
// @access Private
exports.placeOrder = async (req, res) => {
  try {
    const { shippingAddress, paymentMethod } = req.body;

    const cart = await Cart.findOne({ user: req.user.id });
    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ success: false, message: "Cart khali hai!" });
    }

    const itemsPrice    = cart.totalPrice;
    const shippingPrice = itemsPrice > 499 ? 0 : 49;
    const totalPrice    = itemsPrice + shippingPrice;

    const order = await Order.create({
      user: req.user.id,
      orderItems: cart.items.map((item) => ({
        product:  item.product,
        name:     item.name,
        price:    item.price,
        quantity: item.quantity,
        emoji:    item.emoji,
      })),
      shippingAddress,
      paymentMethod: paymentMethod || "COD",
      itemsPrice,
      shippingPrice,
      totalPrice,
    });

    // Reduce stock
    for (const item of cart.items) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    // Clear cart after order
    await Cart.findOneAndUpdate(
      { user: req.user.id },
      { items: [], totalPrice: 0, totalItems: 0 }
    );

    res.status(201).json({
      success: true,
      message: "Order place ho gaya! Aapka chocolate aa raha hai 🍫",
      order,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get My Orders
// @route  GET /api/orders/my
// @access Private
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .populate("orderItems.product", "name emoji")
      .sort({ createdAt: -1 });

    res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get Single Order
// @route  GET /api/orders/:id
// @access Private
exports.getOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate("user", "name email")
      .populate("orderItems.product", "name emoji");

    if (!order) {
      return res.status(404).json({ success: false, message: "Order nahi mila" });
    }

    // Only owner or admin can view
    if (
      order.user._id.toString() !== req.user.id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ success: false, message: "Access nahi hai" });
    }

    res.json({ success: true, order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get All Orders (Admin)
// @route  GET /api/orders
// @access Private/Admin
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .sort({ createdAt: -1 });

    const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

    res.json({ success: true, count: orders.length, totalRevenue, orders });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Update Order Status (Admin)
// @route  PUT /api/orders/:id/status
// @access Private/Admin
exports.updateOrderStatus = async (req, res) => {
  try {
    const { orderStatus } = req.body;
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ success: false, message: "Order nahi mila" });
    }

    order.orderStatus = orderStatus;
    if (orderStatus === "delivered") {
      order.deliveredAt    = Date.now();
      order.paymentStatus  = "paid";
      order.paidAt         = Date.now();
    }

    await order.save();
    res.json({ success: true, message: "Order status update ho gaya!", order });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
