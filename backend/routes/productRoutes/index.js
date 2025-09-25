import express from "express";
import Product from "../../models/Product.js";
import Category from "../../models/Category.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Get all products (public)
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().populate("category");
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get product by ID (public)
router.get("/:id", async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate("category");
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add new product (ADMIN only)
router.post("/", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const { name, price, category, description, image } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ message: "Name, price and category are required" });
    }

    // Check if category exists
    const categoryExists = await Category.findById(category);
    if (!categoryExists) {
      return res.status(404).json({ message: "Category not found" });
    }

    const newProduct = new Product({ name, price, category, description, image });
    const savedProduct = await newProduct.save();
    res.status(201).json(savedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update product (ADMIN only)
router.put("/:id", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete product (ADMIN only)
router.delete("/:id", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
 






// import express from "express";
// import Product from "../../models/Product.js";
// import checkToken from "../../middleware/checkToken.js"; // your middleware

// const router = express.Router();

// // Get all products (public)
// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find().populate("category");
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get product by ID (public)
// router.get("/:id", async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id).populate("category");
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Add new product (ADMIN only)
// router.post("/", checkToken(["ADMIN"]), async (req, res) => {
//   try {
//     const newProduct = new Product(req.body);
//     const savedProduct = await newProduct.save();
//     res.status(201).json(savedProduct);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update product (ADMIN only)
// router.put("/:id", checkToken(["ADMIN"]), async (req, res) => {
//   try {
//     const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
//     res.json(updatedProduct);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Delete product (ADMIN only)
// router.delete("/:id", checkToken(["ADMIN"]), async (req, res) => {
//   try {
//     const deletedProduct = await Product.findByIdAndDelete(req.params.id);
//     if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Product deleted" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;




// import express from "express";
// import Product from "../../models/Product.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Get all products
// router.get("/", async (req, res) => {
//   try {
//     const products = await Product.find().populate("category");
//     res.json(products);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get product by ID
// router.get("/:id", async (req, res) => {
//   try {
//     const product = await Product.findById(req.params.id).populate("category");
//     if (!product) return res.status(404).json({ message: "Product not found" });
//     res.json(product);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Add new product (ADMIN only)
// router.post("/", verifyToken, async (req, res) => {
//   try {
//     if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });
    
//     const newProduct = new Product(req.body);
//     const savedProduct = await newProduct.save();
//     res.status(201).json(savedProduct);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update product (ADMIN only)
// router.put("/:id", verifyToken, async (req, res) => {
//   try {
//     if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });

//     const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedProduct) return res.status(404).json({ message: "Product not found" });
//     res.json(updatedProduct);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Delete product (ADMIN only)
// router.delete("/:id", verifyToken, async (req, res) => {
//   try {
//     if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });

//     const deletedProduct = await Product.findByIdAndDelete(req.params.id);
//     if (!deletedProduct) return res.status(404).json({ message: "Product not found" });
//     res.json({ message: "Product deleted" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;


// import express from "express";
// import Product from "../../models/Product.js";

// const router = express.Router();

// // Get all products
// router.get("/", async (req, res) => {
//   const products = await Product.find().populate("category");
//   res.json(products);
// });

// // Get product by ID
// router.get("/:id", async (req, res) => {
//   const product = await Product.findById(req.params.id).populate("category");
//   res.json(product);
// });

// // Add new product
// router.post("/", async (req, res) => {
//   const newProduct = new Product(req.body);
//   const savedProduct = await newProduct.save();
//   res.status(201).json(savedProduct);
// });

// // Update product
// router.put("/:id", async (req, res) => {
//   const updatedProduct = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
//   res.json(updatedProduct);
// });

// // Delete product
// router.delete("/:id", async (req, res) => {
//   await Product.findByIdAndDelete(req.params.id);
//   res.json({ message: "Product deleted" });
// });

// export default router;