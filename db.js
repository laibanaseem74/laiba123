const mongoose = require("mongoose");

// This function connects to MongoDB using the connection string in .env.
// It's called once when the server starts (see server.js).
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // If the database won't connect, there's no point running the server -
    // exit immediately so the problem is obvious instead of failing silently later.
    process.exit(1);
  }
};

module.exports = connectDB;
