import { Router } from "express";
import { listNotifications, markAllRead, markRead } from "../controllers/notificationController.js";
import authenticate from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/", asyncHandler(listNotifications));
router.patch("/read-all", asyncHandler(markAllRead));
router.patch("/:id/read", asyncHandler(markRead));
export default router;
