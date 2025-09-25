import express from "express";
import Transaction from "../../models/Transaction.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Create a transaction (CUSTOMER only)
router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const transaction = new Transaction({
      ...req.body,
      user: req.user.id
    });
    const savedTransaction = await transaction.save();
    res.status(201).json(savedTransaction);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get all transactions (ADMIN only)
router.get("/", checkToken(["ADMIN"]), async (req, res) => {
  try {
    const transactions = await Transaction.find().populate("user order");
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get transactions for logged-in customer
router.get("/my", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user.id }).populate("order");
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;








// import express from "express";
// import Transaction from "../../models/Transaction.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Create transaction
// router.post("/", verifyToken, async (req, res) => {
//   const transaction = new Transaction({ ...req.body, user: req.user.id });
//   await transaction.save();
//   res.status(201).json(transaction);
// });

// // Get transactions (ADMIN only)
// router.get("/", verifyToken, async (req, res) => {
//   if (req.user.role !== "ADMIN") return res.status(403).json({ message: "Access denied" });
//   const transactions = await Transaction.find().populate("user").populate("order");
//   res.json(transactions);
// });

// export default router;