import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully!');
    return true;
  } catch (error) {
    console.error('MongoDB connection failed:', error.message);
    console.log('Server will continue without database');
    return false;
  }
};

export default connectDB;
