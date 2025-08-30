import express from "express";
import dotenv from "dotenv";
import connectDB from "./db/index.js"; // ✅ Correct import
import cookieParser from 'cookie-parser';
import cors from "cors";


dotenv.config();
const app = express();
app.use(express.json());

// Connect to DB
connectDB();

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

app.use(cors({
  origin: 'http://localhost:5173', // frontend URL
  credentials: true,               // allow cookies
}));

app.use(express.json());
app.use(cookieParser());

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
