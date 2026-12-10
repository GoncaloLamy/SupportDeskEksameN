import mongoose from "mongoose";

const DEFAULT_MONGODB_URI = "mongodb://localhost:27017/supportdesk";

async function connectDB(uri = DEFAULT_MONGODB_URI) {
  await mongoose.connect(uri);
}

export default connectDB;
