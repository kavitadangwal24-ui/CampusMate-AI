
import express from "express";

import {
  saveInterview,
  getInterviewHistory,
  generateInterviewFeedback
} from "../controllers/interviewController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", saveInterview);
router.get("/history", getInterviewHistory);
router.post("/feedback", generateInterviewFeedback);

export default router;
