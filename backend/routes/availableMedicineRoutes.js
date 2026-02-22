import express from "express";
import {
  getAvailable,
  addAvailable,
  deleteAvailable
} from "../controllers/availableMedicineController.js";

const router = express.Router();

router.get("/", getAvailable);
router.post("/", addAvailable);
router.delete("/:id", deleteAvailable);

export default router;