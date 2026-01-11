const Product = require("../models/Product");
const Category = require("../models/Category");
const Supplier = require("../models/Supplier");
const Sale = require("../models/Sale");

exports.getDashboardStats = async (req, res) => {
  try {
    const totalProducts = await Product.countDocuments();
    const totalCategories = await Category.countDocuments();
    const totalSuppliers = await Supplier.countDocuments();
    const totalSales = await Sale.countDocuments();

    const revenueResult = await Sale.aggregate([
      { $group: { _id: null, totalRevenue: { $sum: "$totalAmount" } } },
    ]);

    const totalRevenue =
      revenueResult.length > 0 ? revenueResult[0].totalRevenue : 0;

    const lowStockProducts = await Product.find({ quantity: { $lte: 5 } })
      .select("name quantity")
      .sort({ quantity: 1 });

    res.json({
      totalProducts,
      totalCategories,
      totalSuppliers,
      totalSales,
      totalRevenue,
      lowStockProducts,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
