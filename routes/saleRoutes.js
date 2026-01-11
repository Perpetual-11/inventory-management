const express = require("express");
const { createSale, getSales } = require("../controllers/saleController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// Admin & Staff
router.post("/", protect, createSale);

// Admin only
router.get("/", protect, adminOnly, getSales);

module.exports = router;
