const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");
const projectRoutes = require("./routes/projectroute");
const commentRoutes = require("./routes/commentRoutes");

const app = express(); // ✅ create app FIRST

connectDB();

// middlewares
app.use(cors());
app.use(express.json());

// routes
app.use("/api/projects", projectRoutes);
app.use("/api/comments", commentRoutes);

// server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});