import mongoose from "mongoose"

const MONGO_URL = "mongodb://localhost:27017/mydb"

const connectDb = async () => {
  try {
    await mongoose.connect(MONGO_URL);
    console.log("MongoDB connected successfully");
  } catch (err) {
    console.error("MongoDB connection error:", err);
  }
}

export default connectDb