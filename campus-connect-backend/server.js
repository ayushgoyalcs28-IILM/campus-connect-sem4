require("dotenv").config();

const express = require("express");
const cors = require("cors");

// DB Connection
const db = require("./config/db");

// Routes
const userRoutes = require("./routes/userRoutes");
const connectionRoutes = require("./routes/connectionRoutes"); // ✅ NEW
const postRoutes = require("./routes/postRoutes");
const messageRoutes = require("./routes/messageRoutes");

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);
app.use("/api/connections", connectionRoutes); // ✅ NEW
app.use("/api/posts", postRoutes);
app.use("/api/messages", messageRoutes);

// Test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});