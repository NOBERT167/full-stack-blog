import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://nobertlangat0_db_user:8FuVsX1Sqq0ospZC@blogcluster.iofkmxu.mongodb.net/?appName=BlogCluster",
    );
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

export default connectDb;
