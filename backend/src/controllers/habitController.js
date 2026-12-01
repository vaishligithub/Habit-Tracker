import Habit from "../models/Habit.js";
import HabitLog from "../models/HabitLog.js";
import HabitMember from "../models/HabitMember.js";
import inviteCode from "../utils/inviteCode.js";

const serializeHabit = (habit) => ({ ...habit.toObject(), id: habit._id.toString() });

export async function listHabits(req, res) {
  const memberships = await HabitMember.find({ user: req.user._id }).select("habit");
  const ids = memberships.map(({ habit }) => habit);
  const habits = await Habit.find({ $or: [{ owner: req.user._id }, { _id: { $in: ids } }], archived: false }).sort({ createdAt: -1 });
  const logs = await HabitLog.find({
    user: req.user._id,
    habit: { $in: habits.map(({ _id }) => _id) },
    $or: [{ status: "complete" }, { status: { $exists: false } }]
  }).select("habit date").lean();
  const byHabit = new Map();
  logs.forEach((log) => {
    const key = log.habit.toString();
    byHabit.set(key, [...(byHabit.get(key) || []), log.date]);
  });
  res.json({ habits: habits.map((habit) => ({ ...serializeHabit(habit), completions: byHabit.get(habit.id) || [] })) });
}

export async function createHabit(req, res) {
  const { title, description = "", frequency = "daily", daysOfWeek = [], color = "#6d5dfc" } = req.body;
  if (!title?.trim()) return res.status(400).json({ message: "Habit title is required" });
  const habit = await Habit.create({ owner: req.user._id, title, description, frequency, daysOfWeek, color });
  await HabitMember.create({ habit: habit._id, user: req.user._id, role: "owner" });
  res.status(201).json({ habit: serializeHabit(habit) });
}

export async function getHabit(req, res) {
  const habit = await Habit.findById(req.params.id);
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  const member = await HabitMember.exists({ habit: habit._id, user: req.user._id });
  if (!member) return res.status(403).json({ message: "You do not have access to this habit" });
  res.json({ habit: serializeHabit(habit) });
}

export async function updateHabit(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, owner: req.user._id });
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  for (const key of ["title", "description", "frequency", "daysOfWeek", "color", "archived"]) {
    if (req.body[key] !== undefined) habit[key] = req.body[key];
  }
  await habit.save();
  res.json({ habit: serializeHabit(habit) });
}

export async function deleteHabit(req, res) {
  const habit = await Habit.findOneAndDelete({ _id: req.params.id, owner: req.user._id });
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  await Promise.all([HabitLog.deleteMany({ habit: habit._id }), HabitMember.deleteMany({ habit: habit._id })]);
  res.json({ message: "Habit deleted" });
}

export async function createInvite(req, res) {
  const habit = await Habit.findOne({ _id: req.params.id, owner: req.user._id });
  if (!habit) return res.status(404).json({ message: "Habit not found" });
  habit.inviteCode = inviteCode();
  await habit.save();
  res.status(201).json({ inviteCode: habit.inviteCode, inviteUrl: `${process.env.CLIENT_URL || "http://localhost:5173"}/join/${habit.inviteCode}` });
}

export async function joinHabit(req, res) {
  const habit = await Habit.findOne({ inviteCode: req.body.inviteCode || req.params.code, archived: false });
  if (!habit) return res.status(404).json({ message: "Invite code is invalid or expired" });
  await HabitMember.updateOne({ habit: habit._id, user: req.user._id }, { $setOnInsert: { role: "member" } }, { upsert: true });
  res.status(200).json({ habit: serializeHabit(habit) });
}

export async function habitMembers(req, res) {
  const member = await HabitMember.exists({ habit: req.params.id, user: req.user._id });
  if (!member) return res.status(403).json({ message: "You do not have access to this habit" });
  const members = await HabitMember.find({ habit: req.params.id }).populate("user", "name email");
  res.json({ members: members.map(({ user, role, joinedAt }) => ({ user, role, joinedAt })) });
}
