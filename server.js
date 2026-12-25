// File Path: server.js
require("dotenv").config();
const express = require("express");
const path = require("path");
const helmet = require("helmet");
const session = require("express-session");

const authRoutes = require("./src/routes/authRoutes");
const opportunityRoutes = require("./src/routes/opportunityRoutes");
const studentRoutes = require("./src/routes/studentRoutes");
const adminRoutes = require("./src/routes/adminRoutes");

const app = express();
const PORT = Number(process.env.PORT) || 3000;

// Security & Body Parsers
app.use(helmet());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session Configuration
app.use(session({
    secret: process.env.SESSION_SECRET || "findopportunity_super_secret_key",
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: false, // Set to true in production with HTTPS
        httpOnly: true,
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    }
}));

// Serve Static Frontend Pages
app.use(express.static(path.join(__dirname, "public")));

// API Routers
app.use("/api/auth", authRoutes);
app.use("/api/opportunities", opportunityRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/admin", adminRoutes);

// Health Check Endpoint
app.get("/api/health", (req, res) => {
    res.json({ success: true, message: "FindOpportunity backend is running securely." });
});

// Start Server
app.listen(PORT, () => {
    console.log(`FindOpportunity server running at http://localhost:${PORT}`);
});