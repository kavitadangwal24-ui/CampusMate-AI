
import express from "express";

import {
  saveAptitudeResult,
  getAptitudeHistory
} from "../controllers/aptitudeController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.post("/", saveAptitudeResult);
router.get("/history", getAptitudeHistory);

export default router;
