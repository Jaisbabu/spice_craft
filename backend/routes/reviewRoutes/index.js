import express from "express";
import Review from "../../models/Review.js";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Get all reviews (public)
router.get("/", async (req, res) => {
  try {
    const reviews = await Review.find().populate("user product");
    res.json(reviews);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Add review (CUSTOMER only)
router.post("/", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const review = new Review({ ...req.body, user: req.user.id });
    const savedReview = await review.save();
    res.status(201).json(savedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Update review (CUSTOMER only, own review)
router.put("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user.id) return res.status(403).json({ message: "Not authorized" });

    const updatedReview = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedReview);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Delete review (CUSTOMER only, own review)
router.delete("/:id", checkToken(["CUSTOMER"]), async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);
    if (!review) return res.status(404).json({ message: "Review not found" });
    if (review.user.toString() !== req.user.id) return res.status(403).json({ message: "Not authorized" });

    await Review.findByIdAndDelete(req.params.id);
    res.json({ message: "Review deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;





// import express from "express";
// import Review from "../../models/Review.js";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Add review
// router.post("/", verifyToken, async (req, res) => {
//   const review = new Review({ ...req.body, user: req.user.id });
//   await review.save();
//   res.status(201).json(review);
// });

// // Get reviews for product
// router.get("/product/:productId", async (req, res) => {
//   const reviews = await Review.find({ product: req.params.productId }).populate("user", "name");
//   res.json(reviews);
// });

// export default router;