import express from "express";
import Order from "../../models/Order.js";
import Product from "../../models/Product.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Create order (CUSTOMER only)
router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const { products } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: "Products are required" });
    }

    // Optional: validate each product
    for (let item of products) {
      const exists = await Product.findById(item.product);
      if (!exists) {
        return res.status(404).json({ message: `Product not found: ${item.product}` });
      }
      if (!item.quantity || item.quantity <= 0) {
        return res.status(400).json({ message: `Invalid quantity for product: ${item.product}` });
      }
    }

    const order = new Order({ user: req.user.id, products });
    const savedOrder = await order.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all orders (ADMIN only)
router.get("/", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const orders = await Order.find().populate("user products.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get logged-in customer's orders
router.get("/my", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user.id }).populate("products.product");
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update order status (ADMIN only)
router.put("/:id", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const { status } = req.body;
    if (!status) return res.status(400).json({ message: "Status is required" });

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    ).populate("user products.product");

    if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;





// import express from "express";
// import Order from "../../models/Order.js";
// import checkToken from "../../middleware/checkToken.js";

// const router = express.Router();

// // Create order (CUSTOMER only)
// router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const order = new Order({ ...req.body, user: req.user.id });
//     const savedOrder = await order.save();
//     res.status(201).json(savedOrder);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get all orders (ADMIN only)
// router.get("/", checkToken(["ADMIN"]), async (req, res) => {
//   try {
//     const orders = await Order.find().populate("user products.product");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get logged-in customer's orders
// router.get("/my", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const orders = await Order.find({ user: req.user.id }).populate("products.product");
//     res.json(orders);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update order status (ADMIN only)
// router.put("/:id", checkToken(["ADMIN"]), async (req, res) => {
//   try {
//     const updatedOrder = await Order.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedOrder) return res.status(404).json({ message: "Order not found" });
//     res.json(updatedOrder);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;




// import express from "express";
// import Order from "../../models/Order.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Get all orders (ADMIN only)
// router.get("/", verifyToken, async (req, res) => {
//   if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });
//   const orders = await Order.find().populate("user").populate("products.product");
//   res.json(orders);
// });

// // Create new order
// router.post("/", verifyToken, async (req, res) => {
//   const order = new Order({ ...req.body, user: req.user.id });
//   await order.save();
//   res.status(201).json(order);
// });

// // Get orders for logged-in user
// router.get("/my", verifyToken, async (req, res) => {
//   const orders = await Order.find({ user: req.user.id }).populate("products.product");
//   res.json(orders);
// });

// export default router;