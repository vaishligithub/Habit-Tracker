import { Server } from "socket.io";
import jwt from "jsonwebtoken";
import { env } from "../config/env.js";

export function setSocket(server) {
  const io = new Server(server, { cors: { origin: process.env.CLIENT_URL || "http://localhost:5173" } });
  io.use((socket, next) => {
    try {
      const payload = jwt.verify(socket.handshake.auth?.token, env.jwtSecret);
      socket.data.userId = payload.sub;
      next();
    } catch {
      next(new Error("Authentication required"));
    }
  });
  io.on("connection", (socket) => socket.join(`user:${socket.data.userId}`));
  globalThis.__habitSyncIo = io;
  return io;
}

export function emitToUser(userId, event, payload) {
  globalThis.__habitSyncIo?.to(`user:${userId}`).emit(event, payload);
}
