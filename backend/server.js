import express from "express";
import cors from "cors";
import mongoose from "./db/db.js";
import routes from "./routes/index.js";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: "./.env" });

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded files
app.use("/uploads", express.static(path.join(process.cwd(), "public/uploads")));

// Use all routes under /api
app.use("/api", routes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`App is running @http://localhost:${PORT}/`);
});






// import express from "express";
// import cors from "cors";
// import mongoose from "./db/db.js";
// import routes from "./routes/index.js";
// import dotenv from "dotenv";

// dotenv.config({ path: "./.env" });

// const app = express();

// app.use(cors());
// app.use(express.json());
// app.use(express.static("public"));

// app.use(routes);

// app.listen(process.env.PORT, () => {
//   console.log(`App is running @http://localhost:${process.env.PORT}/`);
// });
