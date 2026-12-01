import HabitLog from "../models/HabitLog.js";

export async function getStreak(habitId, userId, today = new Date()) {
  const dates = await HabitLog.find({
    habit: habitId,
    user: userId,
    $or: [{ status: "complete" }, { status: { $exists: false } }]
  }).distinct("date");
  const completed = new Set(dates);
  let cursor = new Date(today);
  cursor.setHours(0, 0, 0, 0);
  let key = cursor.toISOString().slice(0, 10);
  if (!completed.has(key)) cursor.setDate(cursor.getDate() - 1);
  let streak = 0;
  while (completed.has(cursor.toISOString().slice(0, 10))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

export default getStreak;
