
const express = require("express");
const dotenv = require("dotenv");
dotenv.config();

const connectDB = require("./config/db");

const app = express()
app.use(express.json());

// Connect DB
connectDB();

// Routes
const authRoutes = require("./routes/auth");
const todoRoutes = require("./routes/todo");

app.use("/auth", authRoutes);
app.use("/todos", todoRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
