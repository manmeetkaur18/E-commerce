import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";
import router from "./routes/index.js";

dotenv.config();
const app = express();

// ✅ CORS FIX: Handles PUT/DELETE + Cookies properly
app.use(cors({
    origin: process.env.FRONTEND_URL || "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"]
}));

// ✅ Required for form-data if uploading images later
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// ✅ Cookies must be parsed BEFORE using auth tokens
app.use(cookieParser());

// ✅ Global API path
app.use("/api", router);

// ✅ Default error response for unknown routes
app.use("*", (req, res) => {
    res.status(404).json({
        message: "Route not found",
        success: false,
        error: true
    });
});

const PORT = process.env.PORT || 8080;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Connected to DB")
        console.log(`Server running at http://localhost:${PORT}`)
        console.log(`Allowed frontend: ${process.env.FRONTEND_URL}`)
    });
}).catch(err => {
    console.error("DB Connection Failed:", err.message);
});
