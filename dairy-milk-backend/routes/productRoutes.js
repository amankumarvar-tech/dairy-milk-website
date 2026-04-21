const express = require("express");
const router = express.Router();
const {
  getAllProducts,
  getProduct,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
} = require("../controllers/productController");
const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/",    getAllProducts);
router.get("/:id", getProduct);

router.post("/",    protect, adminOnly, createProduct);
router.put("/:id",  protect, adminOnly, updateProduct);
router.delete("/:id", protect, adminOnly, deleteProduct);

router.post("/:id/review", protect, addReview);

module.exports = router;
