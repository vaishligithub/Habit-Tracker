import nodemailer from "nodemailer";
import { env } from "../config/env.js";

export async function sendReminderEmail(to, habitTitle) {
  if (!env.emailHost || !env.emailUser || !env.emailPassword) return false;
  const transport = nodemailer.createTransport({
    host: env.emailHost, port: env.emailPort, secure: env.emailPort === 465,
    auth: { user: env.emailUser, pass: env.emailPassword }
  });
  await transport.sendMail({
    from: env.emailUser, to, subject: `A gentle reminder: ${habitTitle}`,
    text: `Take a moment to check in on your habit: ${habitTitle}.`
  });
  return true;
}
