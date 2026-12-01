import HabitMember from "../models/HabitMember.js";
import Habit from "../models/Habit.js";

export async function leaveHabit(req, res) {
  const habit = await Habit.findById(req.params.id);
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  if (habit.owner.toString() === req.user._id.toString()) return res.status(400).json({ message: "Owners cannot leave their own habit" });
  await HabitMember.deleteOne({ habit: habit._id, user: req.user._id });
  res.json({ message: "You left this habit" });
}
