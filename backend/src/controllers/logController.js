import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";
import HabitMember from "../models/HabitMember.js";
import { getStreak } from "../services/streak.js";

const isDate = (value) => /^\d{4}-\d{2}-\d{2}$/.test(value || "") && !Number.isNaN(Date.parse(`${value}T00:00:00Z`)) && new Date(`${value}T00:00:00Z`).toISOString().slice(0, 10) === value;

export async function listLogs(req, res) {
  const access = await HabitMember.exists({ habit: req.params.habitId, user: req.user._id });
  if (!access) return res.status(404).json({ message: "Habit not found" });
  const query = { habit: req.params.habitId, user: req.user._id };
  if (req.query.from || req.query.to) query.date = { ...(req.query.from ? { $gte: req.query.from } : {}), ...(req.query.to ? { $lte: req.query.to } : {}) };
  const logs = await HabitLog.find(query).sort({ date: -1 }).lean();
  res.json({ logs, completions: logs.map(({ date }) => date) });
}

export async function toggleLog(req, res) {
  const habit = await Habit.findById(req.params.habitId);
  const access = habit && await HabitMember.exists({ habit: habit._id, user: req.user._id });
  if (!access || habit.archived) return res.status(404).json({ message: "Habit not found" });
  const date = req.body.date || new Date().toISOString().slice(0, 10);
  if (!isDate(date)) return res.status(400).json({ message: "Date must be a valid YYYY-MM-DD value" });
  const existing = await HabitLog.findOne({ habit: habit._id, user: req.user._id, date });
  if (existing) {
    await existing.deleteOne();
    return res.json({ completed: false, date, streak: await getStreak(habit._id, req.user._id) });
  }
  await HabitLog.create({ habit: habit._id, user: req.user._id, date, status: "complete", note: req.body.note || "" });
  res.status(201).json({ completed: true, date, streak: await getStreak(habit._id, req.user._id) });
}

export async function setLogStatus(req, res) {
  const { status, date } = req.body || {};
  if (!["complete", "partial", "failed"].includes(status)) {
    return res.status(400).json({ message: "Status must be complete, partial, or failed" });
  }
  if (!isDate(date)) return res.status(400).json({ message: "Date must be a valid YYYY-MM-DD value" });

  const habit = await Habit.findById(req.params.habitId);
  const access = habit && await HabitMember.exists({ habit: habit._id, user: req.user._id });
  if (!access || habit.archived) return res.status(404).json({ message: "Habit not found" });

  const log = await HabitLog.findOneAndUpdate(
    { habit: habit._id, user: req.user._id, date },
    { $set: { status } },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  );
  res.json({ log });
}
