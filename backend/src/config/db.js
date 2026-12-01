import mongoose from "mongoose";
import { env } from "./env.js";

export default async function connectDB() {
  if (!env.mongoUri) throw new Error("MONGO_URI must be set");
  await mongoose.connect(env.mongoUri);
  console.log("Connected to MongoDB");
}
