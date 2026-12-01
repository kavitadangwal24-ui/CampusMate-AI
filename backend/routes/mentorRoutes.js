
import express from "express";
import { askMentor } from "../controllers/mentorController.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// AI STUDY MENTOR
router.post("/ask", protect, askMentor);

export default router;
