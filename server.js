// Load environment variables from .env FIRST, before anything else uses them
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");
const errorHandler = require("./middleware/errorHandler");

// 1. Connect to MongoDB
connectDB();

// 2. Create the Express app
const app = express();

// 3. Middleware (runs on every request, in order)
app.use(
  cors({
    origin: process.env.FRONTEND_URL, // only this origin is allowed to call the API
  })
);
app.use(express.json()); // lets us read JSON data sent in request bodies (req.body)

// 4. Routes
app.get("/", (req, res) => {
  res.json({ message: "Portfolio backend API is running" });
});

app.use("/api/contact", contactRoutes);

// 5. Handle requests to routes that don't exist
app.use((req, res) => {
  res.status(404).json({ success: false, message: "Route not found" });
});

// 6. Centralized error handler - must be registered LAST
app.use(errorHandler);

// 7. Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
