import express from "express";
import { login, me, sendSignupOtp, verifySignupOtp } from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/signup/send-otp", sendSignupOtp);
router.post("/signup/verify", verifySignupOtp);
router.post("/login", login);
router.get("/me", authMiddleware, me);

export default router;
