import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export default function generateToken(userId) {
  if (!env.jwtSecret) throw new Error("JWT_SECRET must be configured");
  return jwt.sign({ sub: userId.toString() }, env.jwtSecret, { expiresIn: "7d" });
}
