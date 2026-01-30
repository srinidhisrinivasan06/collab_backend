import mongoose from 'mongoose';

const connectDB = () => {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      console.log("✅ MongoDB connected successfully!");
    })
    .catch(err => {
      console.error("❌ MongoDB connection failed:", err.message);
      console.log("⚠️  Server will continue with in-memory storage");
    });
};

export default connectDB;
