
import express from "express";

import {
  getRoadmap,
  updateRoadmap
} from "../controllers/roadmapController.js";

import protect from "../middleware/authMiddleware.js";

const router = express.Router();

router.use(protect);

router.get("/", getRoadmap);
router.put("/", updateRoadmap);

export default router;
