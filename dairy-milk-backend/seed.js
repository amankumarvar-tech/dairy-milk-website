const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const Product = require("./models/Product");

const products = [
  {
    name: "Dairy Milk Silk",
    description: "Ultra smooth, melt-in-mouth chocolate with the finest cocoa beans from around the world.",
    price: 99,
    weight: "160g",
    category: "milk-chocolate",
    tag: "BESTSELLER",
    emoji: "🍫",
    color: "#6B2D0E",
    stock: 100,
  },
  {
    name: "Dairy Milk Crackle",
    description: "Irresistible milk chocolate with crispy rice puffs for a satisfying crunch.",
    price: 60,
    weight: "94g",
    category: "milk-chocolate",
    tag: "CRUNCHY",
    emoji: "🍬",
    color: "#8B1A1A",
    stock: 80,
  },
  {
    name: "Dairy Milk Fruit & Nut",
    description: "Classic milk chocolate loaded with juicy raisins and wholesome roasted almonds.",
    price: 75,
    weight: "123g",
    category: "milk-chocolate",
    tag: "CLASSIC",
    emoji: "🍇",
    color: "#4A2C6E",
    stock: 90,
  },
  {
    name: "Dairy Milk Caramel",
    description: "Silky milk chocolate filled with golden, flowing caramel.",
    price: 85,
    weight: "120g",
    category: "milk-chocolate",
    tag: "NEW",
    emoji: "🍮",
    color: "#7A4A00",
    stock: 70,
  },
  {
    name: "Dairy Milk Oreo",
    description: "Milk chocolate merged with crunchy Oreo cookie pieces.",
    price: 110,
    weight: "150g",
    category: "milk-chocolate",
    tag: "TRENDING",
    emoji: "🍪",
    color: "#1C1C1C",
    stock: 60,
  },
  {
    name: "Dairy Milk Dark",
    description: "Rich, intense dark chocolate for true connoisseurs.",
    price: 95,
    weight: "130g",
    category: "dark-chocolate",
    tag: "PREMIUM",
    emoji: "❤️",
    color: "#2D1B00",
    stock: 50,
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB Connected!");

    await Product.deleteMany({});
    console.log("Old products deleted!");

    await Product.insertMany(products);
    console.log("Sample products added!");

    process.exit(0);
  } catch (error) {
    console.error("Seed error:", error.message);
    process.exit(1);
  }
};

seedDB();
