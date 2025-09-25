import express from "express";
import multer from "multer";
import path from "path";
import fs from "fs";
import checkToken from "../../middleware/checkToken.js";

const router = express.Router();

// Ensure uploads folder exists
const uploadDir = "public/uploads";
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Multer storage configuration
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

// File filter to allow only images
const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png|gif/;
  const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mimetype = allowedTypes.test(file.mimetype);

  if (extname && mimetype) {
    cb(null, true);
  } else {
    cb(new Error("Only image files are allowed"));
  }
};

// Upload product images (ADMIN only)
router.post(
  "/product",
  checkToken(["ADMIN"]),
  multer({ 
    storage, 
    fileFilter,
    limits: { fileSize: 5 * 1024 * 1024 } // current limit: 5MB
    // To increase size, change the number, e.g., 10 * 1024 * 1024 for 10MB
  }).single("image"),
  (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ message: "No file uploaded" });
      res.status(201).json({ url: `/uploads/${req.file.filename}` });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

// Upload user avatar (CUSTOMER only)
router.post(
  "/avatar",
  checkToken(["CUSTOMER"]),
  multer({ 
    storage, 
    fileFilter,
    limits: { fileSize: 2 * 1024 * 1024 } // current limit: 2MB
    // To increase size, change the number, e.g., 5 * 1024 * 1024 for 5MB
  }).single("image"),
  (req, res) => {
    try {
      if (!req.file) return res.status(400).json({ message: "No file uploaded" });
      res.status(201).json({ url: `/uploads/${req.file.filename}` });
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }
);

export default router;





// import express from "express";
// import multer from "multer";
// import path from "path";
// import checkToken from "../../middleware/checkToken.js";

// const router = express.Router();

// // Configure multer for file uploads
// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, "public/uploads"); // make sure this folder exists
//   },
//   filename: function (req, file, cb) {
//     cb(null, Date.now() + path.extname(file.originalname));
//   }
// });

// const upload = multer({ storage });

// // Upload product images (ADMIN only)
// router.post("/product", checkToken(["ADMIN"]), upload.single("image"), (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });
//     res.status(201).json({ url: `/uploads/${req.file.filename}` });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// // Upload user avatar (CUSTOMER only)
// router.post("/avatar", checkToken(["CUSTOMER"]), upload.single("image"), (req, res) => {
//   try {
//     if (!req.file) return res.status(400).json({ message: "No file uploaded" });
//     res.status(201).json({ url: `/uploads/${req.file.filename}` });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// export default router;





// import express from "express";
// import multer from "multer";
// import path from "path";

// const router = express.Router();

// const storage = multer.diskStorage({
//   destination: (req, file, cb) => cb(null, "public/images"),
//   filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
// });

// const upload = multer({ storage });

// router.post("/", upload.single("image"), (req, res) => {
//   res.json({ imageUrl: `/images/${req.file.filename}` });
// });

// export default router;