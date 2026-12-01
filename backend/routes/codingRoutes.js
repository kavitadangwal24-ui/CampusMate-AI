
import express from "express";

import {
  saveSubmission,
  getCodingHistory
} from "../controllers/codingController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// All coding routes require login
router.use(protect);

// Save coding submission
router.post("/", saveSubmission);

// Get coding history
router.get("/history", getCodingHistory);

export default router;
