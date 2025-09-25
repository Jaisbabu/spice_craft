import express from "express";
import Category from "../../models/Category.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Get all categories (public)
router.get("/", async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new category (ADMIN only)
router.post("/", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const { name } = req.body;

    if (!name || name.trim() === "") {
      return res.status(400).json({ message: "Category name is required" });
    }

    // Prevent duplicate category
    const existingCategory = await Category.findOne({ name });
    if (existingCategory) {
      return res.status(409).json({ message: "Category already exists" });
    }

    const category = new Category({ name });
    const savedCategory = await category.save();
    res.status(201).json(savedCategory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;



// import express from "express";
// import Category from "../../models/Category.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Get all categories
// router.get("/", async (req, res) => {
//   const categories = await Category.find();
//   res.json(categories);
// });

// // Add category (ADMIN only)
// router.post("/", verifyToken, async (req, res) => {
//   if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });
//   const category = new Category(req.body);
//   await category.save();
//   res.status(201).json(category);
// });

// export default router;