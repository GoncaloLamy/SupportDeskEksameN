import mongoose from "mongoose";

const DEFAULT_MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/supportdesk";

async function connectDB(uri = DEFAULT_MONGODB_URI) {
  if (mongoose.connection.readyState !== 1) {
    await mongoose.connect(uri);
  }
}

export default connectDB;
