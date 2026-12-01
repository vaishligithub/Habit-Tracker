import { createServer } from "node:http";
import app from "./app.js";
import connectDB from "./config/db.js";
import { env } from "./config/env.js";
import { startReminderJob } from "./jobs/reminderJob.js";
import { setSocket } from "./services/socket.js";

async function start() {
  await connectDB();
  const server = createServer(app);
  setSocket(server);
  startReminderJob();
  server.listen(env.port, () => console.log(`HabitSync API listening on port ${env.port}`));
}

start().catch((error) => {
  console.error("Unable to start HabitSync API:", error.message);
  process.exit(1);
});
