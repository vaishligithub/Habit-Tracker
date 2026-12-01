import mongoose from "mongoose";

const habitLogSchema = new mongoose.Schema({
  habit: { type: mongoose.Schema.Types.ObjectId, ref: "Habit", required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  date: { type: String, required: true, match: /^\d{4}-\d{2}-\d{2}$/ },
  status: { type: String, enum: ["complete", "partial", "failed"], default: "complete" },
  note: { type: String, maxlength: 240, default: "" }
}, { timestamps: true });
habitLogSchema.index({ habit: 1, user: 1, date: 1 }, { unique: true });

export default mongoose.model("HabitLog", habitLogSchema);
