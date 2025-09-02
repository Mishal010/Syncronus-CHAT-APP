import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose
      .connect(process.env.DATABASE_URL)
      .then(() => console.log("✅ Database connected"));
  } catch (error) {
    console.log("❌ Database connection failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
