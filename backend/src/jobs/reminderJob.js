import cron from "node-cron";
import User from "../models/User.js";
import Habit from "../models/Habit.js";
import HabitMember from "../models/HabitMember.js";
import HabitLog from "../models/HabitLog.js";
import Notification from "../models/Notification.js";
import { emitToUser } from "../services/socket.js";
import { sendReminderEmail } from "../services/email.js";

export function startReminderJob() {
  return cron.schedule("0 19 * * *", async () => {
    const date = new Date().toISOString().slice(0, 10);
    const users = await User.find().select("_id");
    for (const user of users) {
      const membership = await HabitMember.find({ user: user._id }).select("habit");
      const habits = await Habit.find({ _id: { $in: membership.map(({ habit }) => habit) }, archived: false });
      const pending = [];
      for (const habit of habits) {
        if (!(await HabitLog.exists({ habit: habit._id, user: user._id, date }))) pending.push(habit);
      }
      if (pending.length) {
        const notification = await Notification.create({ user: user._id, type: "reminder", title: "A little nudge", message: `You have ${pending.length} habit${pending.length === 1 ? "" : "s"} left to check in today.` });
        emitToUser(user._id, "notification", notification);
        try {
          await sendReminderEmail(user.email, pending[0].title);
        } catch (error) {
          console.error("Unable to send reminder email:", error.message);
        }
      }
    }
  });
}
