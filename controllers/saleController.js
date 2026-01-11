const Sale = require("../models/Sale");
const Product = require("../models/Product");

// CREATE SALE (Admin & Staff)
exports.createSale = async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || products.length === 0) {
      return res.status(400).json({ message: "No products provided" });
    }

    let totalAmount = 0;

    // Check stock & calculate total
    for (let item of products) {
      const product = await Product.findById(item.product);

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      if (product.quantity < item.quantity) {
        return res
          .status(400)
          .json({ message: `Insufficient stock for ${product.name}` });
      }

      totalAmount += product.price * item.quantity;
    }

    // Deduct stock
    for (let item of products) {
      const product = await Product.findById(item.product);
      product.quantity -= item.quantity;
      await product.save();
    }

    // Create sale
    const sale = await Sale.create({
      products: products.map((item) => ({
        product: item.product,
        quantity: item.quantity,
        price: item.price || 0,
      })),
      totalAmount,
      soldBy: req.user.id,
    });

    res.status(201).json(sale);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET ALL SALES (Admin only)
exports.getSales = async (req, res) => {
  try {
    const sales = await Sale.find()
      .populate("products.product", "name price")
      .populate("soldBy", "name email")
      .sort({ createdAt: -1 });

    res.json(sales);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
