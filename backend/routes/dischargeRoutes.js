import express from "express";
import {
  getDischarges,
  addDischarge,
  deleteDischarge
} from "../controllers/dischargeController.js";

const router = express.Router();

router.get("/", getDischarges);
router.post("/", addDischarge);
router.delete("/:id", deleteDischarge);

export default router;