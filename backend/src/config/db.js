import mongoose from "mongoose";

let dbConnected = false;

export const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
    });
    console.log("MongoDB Connected");
    dbConnected = true;
  } catch (e) {
    console.warn(
      "MongoDB connection failed, using in-memory storage:",
      e.message,
    );
    dbConnected = false;
  }
};

export const isDbConnected = () => dbConnected;
