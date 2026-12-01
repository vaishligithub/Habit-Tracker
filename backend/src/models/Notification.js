import mongoose from "mongoose";

const notificationSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  type: { type: String, enum: ["reminder", "invite", "streak", "system"], default: "system" },
  title: { type: String, required: true, maxlength: 100 },
  message: { type: String, required: true, maxlength: 300 },
  read: { type: Boolean, default: false },
  link: { type: String, default: "" }
}, { timestamps: true });

export default mongoose.model("Notification", notificationSchema);
