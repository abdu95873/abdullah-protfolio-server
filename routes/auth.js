import { Router } from "express";
import { getMe, getSetupStatus, login, register } from "../controllers/authController.js";
import verifyToken from "../middleware/verifyToken.js";

const router = Router();

router.get("/setup-status", getSetupStatus);
router.post("/register", register);
router.post("/login", login);
router.get("/me", verifyToken, getMe);

export default router;
