const Product = require("../models/Product");

// @desc   Get All Products
// @route  GET /api/products
// @access Public
exports.getAllProducts = async (req, res) => {
  try {
    const { category, tag, search, sort, page = 1, limit = 10 } = req.query;

    let query = {};

    if (category) query.category = category;
    if (tag)      query.tag = tag;
    if (search)   query.name = { $regex: search, $options: "i" };

    let sortOption = { createdAt: -1 };
    if (sort === "price-low")  sortOption = { price: 1 };
    if (sort === "price-high") sortOption = { price: -1 };
    if (sort === "rating")     sortOption = { rating: -1 };

    const skip = (page - 1) * limit;
    const total = await Product.countDocuments(query);

    const products = await Product.find(query)
      .sort(sortOption)
      .skip(skip)
      .limit(Number(limit));

    res.json({
      success: true,
      count:   products.length,
      total,
      currentPage: Number(page),
      totalPages:  Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Get Single Product
// @route  GET /api/products/:id
// @access Public
exports.getProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate(
      "reviews.user",
      "name"
    );
    if (!product) {
      return res.status(404).json({ success: false, message: "Product nahi mila" });
    }
    res.json({ success: true, product });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Create Product (Admin)
// @route  POST /api/products
// @access Private/Admin
exports.createProduct = async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json({
      success: true,
      message: "Product create ho gaya!",
      product,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc   Update Product (Admin)
// @route  PUT /api/products/:id
// @access Private/Admin
exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!product) {
      return res.status(404).json({ success: false, message: "Product nahi mila" });
    }
    res.json({ success: true, message: "Product update ho gaya!", product });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc   Delete Product (Admin)
// @route  DELETE /api/products/:id
// @access Private/Admin
exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.id);
    if (!product) {
      return res.status(404).json({ success: false, message: "Product nahi mila" });
    }
    res.json({ success: true, message: "Product delete ho gaya!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc   Add Review
// @route  POST /api/products/:id/review
// @access Private
exports.addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ success: false, message: "Product nahi mila" });
    }

    // Check if already reviewed
    const alreadyReviewed = product.reviews.find(
      (r) => r.user.toString() === req.user.id.toString()
    );
    if (alreadyReviewed) {
      return res.status(400).json({
        success: false,
        message: "Aap pehle se review kar chuke hain",
      });
    }

    product.reviews.push({
      user:    req.user.id,
      name:    req.user.name,
      rating:  Number(rating),
      comment,
    });

    product.updateRating();
    await product.save();

    res.status(201).json({ success: true, message: "Review add ho gaya!" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
