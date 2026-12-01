import mongoose from "mongoose";

const habitSchema = new mongoose.Schema({
  owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true, trim: true, maxlength: 80 },
  description: { type: String, trim: true, maxlength: 240, default: "" },
  frequency: { type: String, enum: ["daily", "weekly"], default: "daily" },
  daysOfWeek: [{ type: Number, min: 0, max: 6 }],
  color: { type: String, match: /^#[0-9a-f]{6}$/i, default: "#6d5dfc" },
  inviteCode: { type: String, unique: true, sparse: true },
  archived: { type: Boolean, default: false }
}, { timestamps: true });

export default mongoose.model("Habit", habitSchema);
