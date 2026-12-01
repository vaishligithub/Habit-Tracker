import mongoose from "mongoose";

const habitMemberSchema = new mongoose.Schema({
  habit: { type: mongoose.Schema.Types.ObjectId, ref: "Habit", required: true, index: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  role: { type: String, enum: ["owner", "member"], default: "member" },
  joinedAt: { type: Date, default: Date.now }
}, { timestamps: true });
habitMemberSchema.index({ habit: 1, user: 1 }, { unique: true });

export default mongoose.model("HabitMember", habitMemberSchema);
