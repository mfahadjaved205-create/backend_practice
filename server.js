
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const userRoutes = require("./routes/userRoutes");
const adminMiddleware = require("./middleware/adminMiddleware");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");
const errorMiddleware = require("./middleware/errorMiddleware");
const authMiddleware = require("./middleware/authMiddleware");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Management Backend is Running");
});

// Routes
app.use("/students", studentRoutes);
app.use("/api/auth", authRoutes);

// Error Middleware - always after routes

app.get("/profile", authMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Welcome to your profile",
        user: req.user
    });

});


app.get("/admin", authMiddleware, adminMiddleware, (req, res) => {

    res.status(200).json({
        success: true,
        message: "Welcome Admin! You have full access."
    });

});

app.use("/api/users", userRoutes);

app.use(errorMiddleware);

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();
