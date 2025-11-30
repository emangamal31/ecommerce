const Order = require("../models/order");

// Create Order
exports.createOrder = async (req, res) => {
  try {
    const newOrder = await Order.create({
      user: req.user._id,     // ربط اليوزر بالأوردر
      products: req.body.products,
      totalPrice: req.body.totalPrice,
      status: "pending",
    });

    res.json({ message: "Order created", order: newOrder });
  } catch (err) {
    res.status(500).json({ message: "Error creating order", error: err });
  }
};

// Get all orders for logged-in user
exports.getUserOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate("products.product");

    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: "Error fetching orders", error: err });
  }
};

// Get all orders (Admin)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product");

    res.json({ orders });
  } catch (err) {
    res.status(500).json({ message: "Error fetching all orders", error: err });
  }
};

// Update order status (Admin)
exports.updateOrderStatus = async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );

    res.json({ message: "Status updated", order: updatedOrder });
  } catch (err) {
    res.status(500).json({ message: "Error updating status", error: err });
  }
};

// Delete order (Admin)
exports.deleteOrder = async (req, res) => {
  try {
    await Order.findByIdAndDelete(req.params.id);

    res.json({ message: "Order deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting order", error: err });
  }
};