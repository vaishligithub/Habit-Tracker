import { Router } from "express";
import { login, me, register, updateProfile } from "../controllers/authController.js";
import authenticate from "../middleware/auth.js";
import asyncHandler from "../middleware/asyncHandler.js";
import { body } from "express-validator";
import validate from "../middleware/validate.js";

const router = Router();
router.post("/register", body("name").trim().isLength({ min: 1, max: 60 }), body("email").isEmail(), body("password").isLength({ min: 8 }), validate, asyncHandler(register));
router.post("/login", asyncHandler(login));
router.get("/me", authenticate, me);
router.patch("/profile", authenticate, asyncHandler(updateProfile));
export default router;
