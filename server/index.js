require("dotenv").config();
const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const cookieParser = require("cookie-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// middleware
app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(cookieParser());

// test route
app.get("/", (req, res) => {
  res.send("🚀 Housing MVP backend is running!");
});

// auth routes (placeholder)
app.post("/signup", (req, res) => {
  res.json({ message: "Signup route will go here" });
});

app.post("/login", (req, res) => {
  res.json({ message: "Login route will go here" });
});
app.get('/health', (req, res) => {
  res.json({ ok: true });
});


app.listen(PORT, '0.0.0.0', () => {
  console.log(`✅ Server running on port ${PORT}`);
});

