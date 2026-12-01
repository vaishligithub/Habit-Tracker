import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

const publicUser = (user) => ({ id: user._id.toString(), name: user.name, email: user.email, timezone: user.timezone });

export async function register(req, res) {
  const { name, email, password } = req.body;
  if (!name?.trim() || !email || !password) return res.status(400).json({ message: "Name, email, and password are required" });
  if (password.length < 8) return res.status(400).json({ message: "Password must be at least 8 characters" });
  const user = await User.create({ name, email, password });
  res.status(201).json({ token: generateToken(user._id), user: publicUser(user) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  const user = await User.findOne({ email: String(email || "").toLowerCase().trim() }).select("+password");
  if (!user || !(await user.comparePassword(String(password || "")))) return res.status(401).json({ message: "Email or password is incorrect" });
  res.json({ token: generateToken(user._id), user: publicUser(user) });
}

export function me(req, res) {
  res.json({ user: publicUser(req.user) });
}

export async function updateProfile(req, res) {
  const user = await User.findById(req.user._id);
  if (req.body.name?.trim()) user.name = req.body.name.trim();
  if (req.body.timezone) user.timezone = req.body.timezone;
  await user.save();
  res.json({ user: publicUser(user) });
}
