import express from "express";
import Cart from "../../models/Cart.js";
import Product from "../../models/Product.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Add to cart (CUSTOMER only)
router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const { product, quantity } = req.body;

    if (!product || !quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid product or quantity" });
    }

    // Check if product exists
    const existingProduct = await Product.findById(product);
    if (!existingProduct) {
      return res.status(404).json({ message: "Product not found" });
    }

    // Check if item already in cart
    let cartItem = await Cart.findOne({ user: req.user.id, product });
    if (cartItem) {
      // Update quantity
      cartItem.quantity += quantity;
    } else {
      cartItem = new Cart({ user: req.user.id, product, quantity });
    }

    const savedItem = await cartItem.save();
    res.status(201).json(savedItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get customer's cart
router.get("/", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const cart = await Cart.find({ user: req.user.id }).populate("product");
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update cart item quantity (CUSTOMER only)
router.put("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const { quantity } = req.body;

    if (!quantity || quantity <= 0) {
      return res.status(400).json({ message: "Invalid quantity" });
    }

    const updatedItem = await Cart.findByIdAndUpdate(
      req.params.id,
      { quantity },
      { new: true }
    );

    if (!updatedItem) return res.status(404).json({ message: "Cart item not found" });
    res.json(updatedItem);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete cart item (CUSTOMER only)
router.delete("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const deletedItem = await Cart.findByIdAndDelete(req.params.id);
    if (!deletedItem) return res.status(404).json({ message: "Cart item not found" });
    res.json({ message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;





// import express from "express";
// import Cart from "../../models/Cart.js";
// import checkToken from "../../middleware/checkToken.js";

// const router = express.Router();

// // Add to cart (CUSTOMER only)
// router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const cartItem = new Cart({ ...req.body, user: req.user.id });
//     const savedItem = await cartItem.save();
//     res.status(201).json(savedItem);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get customer's cart
// router.get("/", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const cart = await Cart.find({ user: req.user.id }).populate("product");
//     res.json(cart);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Update cart item quantity (CUSTOMER only)
// router.put("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const updatedItem = await Cart.findByIdAndUpdate(req.params.id, req.body, { new: true });
//     if (!updatedItem) return res.status(404).json({ message: "Cart item not found" });
//     res.json(updatedItem);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Delete cart item (CUSTOMER only)
// router.delete("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
//   try {
//     const deletedItem = await Cart.findByIdAndDelete(req.params.id);
//     if (!deletedItem) return res.status(404).json({ message: "Cart item not found" });
//     res.json({ message: "Item removed from cart" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;







// import express from "express";
// import Cart from "../../models/Cart.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Get user's cart
// router.get("/", verifyToken, async (req, res) => {
//   const cart = await Cart.findOne({ user: req.user.id }).populate("items.product");
//   res.json(cart);
// });

// // Add to cart
// router.post("/add", verifyToken, async (req, res) => {
//   const { productId, quantity } = req.body;
//   let cart = await Cart.findOne({ user: req.user.id });
//   if (!cart) cart = new Cart({ user: req.user.id, items: [] });

//   const index = cart.items.findIndex(i => i.product.toString() === productId);
//   if (index > -1) cart.items[index].quantity += quantity;
//   else cart.items.push({ product: productId, quantity });

//   await cart.save();
//   res.json(cart);
// });

// // Remove from cart
// router.post("/remove", verifyToken, async (req, res) => {
//   const { productId } = req.body;
//   let cart = await Cart.findOne({ user: req.user.id });
//   cart.items = cart.items.filter(i => i.product.toString() !== productId);
//   await cart.save();
//   res.json(cart);
// });

// export default router;