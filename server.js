const errorMiddleware = require("./middleware/errorMiddleware");
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Student Management Backend is Running");
});

const PORT = process.env.PORT || 5000;

const startServer = async () => {
    await connectDB();
const studentRoutes = require("./routes/studentRoutes");

app.use("/students", studentRoutes);

app.use(errorMiddleware);

    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
};

startServer();