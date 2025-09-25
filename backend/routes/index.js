import express from "express";
import productRoutes from "./productRoutes/index.js";
import categoryRoutes from "./categoryRoutes/index.js";
import userRoutes from "./userRoutes/index.js";
import orderRoutes from "./orderRoutes/index.js";
import cartRoutes from "./cartRoutes/index.js";
import reviewRoutes from "./reviewRoutes/index.js";
import transactionRoutes from "./transactionRoutes/index.js";
import uploadRoutes from "./uploadRoutes/index.js";

const router = express.Router();

// Health check
router.get("/health", (req, res) => {
  res.json({ message: "API is running!" });
});

// Use routes
router.use("/products", productRoutes);
router.use("/categories", categoryRoutes);
router.use("/users", userRoutes);
router.use("/orders", orderRoutes);
router.use("/cart", cartRoutes);
router.use("/reviews", reviewRoutes);
router.use("/transactions", transactionRoutes);
router.use("/upload", uploadRoutes);

export default router;





// import express from "express";
// import productRoutes from "./productRoutes/index.js";
// import categoryRoutes from "./categoryRoutes/index.js";
// import userRoutes from "./userRoutes/index.js";
// import orderRoutes from "./orderRoutes/index.js";
// import cartRoutes from "./cartRoutes/index.js";
// import reviewRoutes from "./reviewRoutes/index.js";
// import transactionRoutes from "./transactionRoutes/index.js";
// import uploadRoutes from "./uploadRoutes/index.js";

// const router = express.Router();

// router.use("/products", productRoutes);
// router.use("/categories", categoryRoutes);
// router.use("/users", userRoutes);
// router.use("/orders", orderRoutes);
// router.use("/cart", cartRoutes);
// router.use("/reviews", reviewRoutes);
// router.use("/transactions", transactionRoutes);
// router.use("/upload", uploadRoutes);

// export default router;



// import express from "express";
// import productRoutes from "./productRoutes/index.js";
// import categoryRoutes from "./categoryRoutes/index.js";
// import userRoutes from "./userRoutes/index.js";
// import orderRoutes from "./orderRoutes/index.js";

// const router = express.Router();

// router.use("/products", productRoutes);
// router.use("/categories", categoryRoutes);
// router.use("/users", userRoutes);
// router.use("/orders", orderRoutes);

// export default router;

