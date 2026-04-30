const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const morgan = require("morgan");
require("dotenv").config();
const cookieParser = require("cookie-parser");
const csrf = require("csurf");



const { authLimiter, apiLimiter } = require("./src/middleware/rateLimiter");

// ✅ Routes AFTER middleware
const authRoutes = require("./src/routes/authRoutes");
const profileRoutes = require("./src/routes/profileRoutes");

const app = express();



// ✅ Middleware FIRST
// app.use(cors());
app.use(cors({
  origin: "http://localhost:3000",
  credentials: true
}));
app.use(express.json());


app.use(cookieParser());
app.use(csrf({ cookie: true }));
app.use(morgan("dev"));


app.use("/auth", authLimiter, authRoutes);
app.use("/api", apiLimiter, profileRoutes);
app.get("/csrf-token", (req, res) => {
  res.json({ csrfToken: req.csrfToken() });
});

// DB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// Test route
app.get("/", (req, res) => {
  res.json({ message: "API is running" });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});