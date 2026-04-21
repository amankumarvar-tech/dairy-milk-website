const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    user:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name:    { type: String, required: true },
    rating:  { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    price: {
      type: Number,
      required: [true, "Price is required"],
      min: [0, "Price cannot be negative"],
    },
    weight: {
      type: String,
      required: [true, "Weight is required"],
    },
    category: {
      type: String,
      enum: ["milk-chocolate", "dark-chocolate", "white-chocolate", "gift-pack"],
      default: "milk-chocolate",
    },
    tag: {
      type: String,
      enum: ["BESTSELLER", "NEW", "TRENDING", "CLASSIC", "PREMIUM", "CRUNCHY"],
    },
    emoji: {
      type: String,
      default: "🍫",
    },
    color: {
      type: String,
      default: "#6B2D0E",
    },
    stock: {
      type: Number,
      required: true,
      default: 100,
      min: [0, "Stock cannot be negative"],
    },
    isAvailable: {
      type: Boolean,
      default: true,
    },
    reviews: [reviewSchema],
    rating: {
      type: Number,
      default: 0,
    },
    numReviews: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Update rating on save
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    this.numReviews = this.reviews.length;
    this.rating =
      this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length;
  }
};

module.exports = mongoose.model("Product", productSchema);
