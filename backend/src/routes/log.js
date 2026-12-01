import { Router } from "express";
import { listLogs, setLogStatus, toggleLog } from "../controllers/logController.js";
import authenticate from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";

const router = Router();
router.use(authenticate);
router.get("/:habitId", asyncHandler(listLogs));
router.post("/:habitId", asyncHandler(toggleLog));
router.put("/:habitId", asyncHandler(setLogStatus));
export default router;
