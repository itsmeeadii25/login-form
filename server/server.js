import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

// --- Connect to MongoDB ---
mongoose.connect("mongodb://127.0.0.1:27017/simpleAuth");

// --- User Schema ---
const UserSchema = new mongoose.Schema({
  fullName: String,
  email: String,
  phone: String,
  username: String,
  password: String
});
const User = mongoose.model("User", UserSchema);

// --- Register API ---
app.post("/register", async (req, res) => {
  const { fullName, email, phone, username, password } = req.body;
  const hashed = await bcrypt.hash(password, 10);
  await User.create({ fullName, email, phone, username, password: hashed });
  res.json({ message: "User registered" });
});

// --- Login API ---
app.post("/login", async (req, res) => {
  const { username, password } = req.body;
  const user = await User.findOne({ username });
  if (!user) return res.status(400).json({ message: "User not found" });

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) return res.status(400).json({ message: "Wrong password" });

  const token = jwt.sign({ id: user._id, username: user.username }, "secret123");
  res.json({ token, username: user.username });
});

// --- Welcome API ---
app.get("/welcome", (req, res) => {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "No token" });

  try {
    const decoded = jwt.verify(auth.split(" ")[1], "secret123");
    res.json({ username: decoded.username });
  } catch {
    res.status(401).json({ message: "Invalid token" });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
