import express from "express";

import {
  getCurrentUser,
  register,
  signIn,
  signOut,
} from "../controllers/authController.js";
import { requireAuth } from "../middleware/authMiddleware.js";
import { authRateLimit } from "../middleware/authRateLimit.js";

const router = express.Router();

router.post("/register", authRateLimit, register);
router.post("/sign-in", authRateLimit, signIn);
router.post("/sign-out", signOut);
router.get("/me", requireAuth, getCurrentUser);

export default router;
