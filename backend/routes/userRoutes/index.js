import express from "express";
import User from "../../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Signup (CUSTOMER by default)
router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, confirmPassword } = req.body;

    // Check if email already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(403).json({ message: "Email already registered" });

    // Password confirmation
    if (password !== confirmPassword)
      return res.status(403).json({ message: "Passwords do not match" });

    // Hash the password
    const hashed = await bcrypt.hash(password, 10);

    // Create user with default role CUSTOMER
    const user = new User({ name, email, password: hashed, role: "CUSTOMER" });
    await user.save();

    res.status(201).json({ message: "Signup successful" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Login
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(403).json({ message: "Invalid credentials" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(403).json({ message: "Invalid credentials" });

    // Sign JWT token with user id and role
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, {
      expiresIn: "7d",
    });

    res.json({ message: "Login successful", token, user: { id: user._id, name: user.name, role: user.role } });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Get user profile (CUSTOMER or ADMIN)
router.get("/profile/:id", checkToken(["CUSTOMER", "ADMIN"]), async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;




// import express from "express";
// import User from "../../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import checkToken from "../../middleware/checkToken.js";

// const router = express.Router();

// // Signup
// router.post("/signup", async (req, res) => {
//   try {
//     const { name, email, password, confirmPassword } = req.body;
//     const existingUser = await User.findOne({ email });
//     if (existingUser) return res.status(403).json({ message: "Email already registered" });
//     if (password !== confirmPassword) return res.status(403).json({ message: "Passwords do not match" });

//     const hashed = await bcrypt.hash(password, 10);
//     const user = new User({ name, email, password: hashed });
//     await user.save();

//     res.status(201).json({ message: "Signup successful" });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Login
// router.post("/login", async (req, res) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(403).json({ message: "Invalid credentials" });

//     const match = await bcrypt.compare(password, user.password);
//     if (!match) return res.status(403).json({ message: "Invalid credentials" });

//     const token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, { expiresIn: "7d" });
//     res.json({ message: "Login successful", token });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Get user profile (CUSTOMER or ADMIN)
// router.get("/profile/:id", checkToken(["CUSTOMER", "ADMIN"]), async (req, res) => {
//   try {
//     const user = await User.findById(req.params.id).select("-password");
//     if (!user) return res.status(404).json({ message: "User not found" });
//     res.json(user);
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;




// import express from "express";
// import User from "../../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";
// import verifyToken from "../../middleware/verifyToken.js";

// const router = express.Router();

// // Signup
// router.post("/signup", async (req, res) => {
//   const { name, email, password, confirmPassword } = req.body;
//   const existingUser = await User.findOne({ email });
//   if (existingUser) return res.status(403).json({ message: "Email already registered" });
//   if (password !== confirmPassword) return res.status(403).json({ message: "Passwords do not match" });

//   const hashed = await bcrypt.hash(password, 10);
//   const user = new User({ name, email, password: hashed });
//   await user.save();

//   res.status(201).json({ message: "Signup successful" });
// });

// // Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });
//   if (!user) return res.status(403).json({ message: "Invalid credentials" });

//   const match = await bcrypt.compare(password, user.password);
//   if (!match) return res.status(403).json({ message: "Invalid credentials" });

//   const token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, { expiresIn: "7d" });
//   res.json({ message: "Login successful", token });
// });

// // Get user profile
// router.get("/profile/:id", verifyToken, async (req, res) => {
//   const user = await User.findById(req.params.id).select("-password");
//   res.json(user);
// });

// export default router;



// import express from "express";
// import User from "../../models/User.js";
// import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// const router = express.Router();

// // Signup
// router.post("/signup", async (req, res) => {
//   const { name, email, password, confirmPassword } = req.body;

//   const existingUser = await User.findOne({ email });
//   if (existingUser) return res.status(403).json({ message: "Email already registered" });

//   if (password !== confirmPassword) return res.status(403).json({ message: "Passwords do not match" });

//   const hashedPassword = await bcrypt.hash(password, 10);
//   const newUser = new User({ name, email, password: hashedPassword });
//   await newUser.save();

//   res.status(201).json({ message: "Signup successful" });
// });

// // Login
// router.post("/login", async (req, res) => {
//   const { email, password } = req.body;
//   const user = await User.findOne({ email });
//   if (!user) return res.status(403).json({ message: "Invalid email or password" });

//   const isMatch = await bcrypt.compare(password, user.password);
//   if (!isMatch) return res.status(403).json({ message: "Invalid email or password" });

//   const token = jwt.sign({ id: user._id, role: user.role }, process.env.SECRET_KEY, { expiresIn: "7d" });
//   res.status(200).json({ message: "Login successful", token });
// });

// export default router;