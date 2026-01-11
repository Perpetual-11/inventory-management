const express = require("express");
const {
  createSupplier,
  getSuppliers,
  updateSupplier,
  deleteSupplier,
} = require("../controllers/supplierController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin only
router.post("/", protect, adminOnly, createSupplier);
router.put("/:id", protect, adminOnly, updateSupplier);
router.delete("/:id", protect, adminOnly, deleteSupplier);

// Admin & Staff
router.get("/", protect, getSuppliers);

module.exports = router;
