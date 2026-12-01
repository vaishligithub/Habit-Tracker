import dotenv from "dotenv";

dotenv.config();

export const env = {
  port: Number(process.env.PORT) || 5000,
  mongoUri: process.env.MONGO_URI,
  jwtSecret: process.env.JWT_SECRET,
  clientUrl: process.env.CLIENT_URL || "http://localhost:5173",
  emailHost: process.env.SMTP_HOST,
  emailPort: Number(process.env.SMTP_PORT) || 587,
  emailUser: process.env.SMTP_USER,
  emailPassword: process.env.SMTP_PASS
};

if (!env.jwtSecret && process.env.NODE_ENV === "production") {
  throw new Error("JWT_SECRET must be configured in production");
}
