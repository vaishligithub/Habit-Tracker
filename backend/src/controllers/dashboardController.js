import Habit from "../models/Habit.js";
import HabitMember from "../models/HabitMember.js";
import HabitLog from "../models/HabitLog.js";

export async function dashboard(req, res) {
  const memberships = await HabitMember.find({ user: req.user._id }).select("habit");
  const habits = await Habit.find({ $or: [{ owner: req.user._id }, { _id: { $in: memberships.map(({ habit }) => habit) } }], archived: false }).lean();
  const ids = habits.map(({ _id }) => _id);
  const today = new Date().toISOString().slice(0, 10);
  const monday = new Date();
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  const weekStart = monday.toISOString().slice(0, 10);
  const logs = await HabitLog.find({ user: req.user._id, habit: { $in: ids } }).select("habit date status").lean();
  const completedLogs = logs.filter((log) => !log.status || log.status === "complete");
  const completedToday = completedLogs.filter(({ date }) => date === today).length;
  const completedThisWeek = completedLogs.filter(({ date }) => date >= weekStart && date <= today).length;
  const weekly = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(monday);
    date.setDate(monday.getDate() + index);
    const key = date.toISOString().slice(0, 10);
    return { date: key, label: date.toLocaleDateString("en", { weekday: "short" }), count: completedLogs.filter(({ date: d }) => d === key).length };
  });
  res.json({ stats: { totalHabits: habits.length, completedToday, completedThisWeek, totalCompletions: completedLogs.length, weeklyGoal: habits.length * 7, completionRate: habits.length ? Math.round((completedToday / habits.length) * 100) : 0 }, weekly, recentLogs: logs.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10) });
}
