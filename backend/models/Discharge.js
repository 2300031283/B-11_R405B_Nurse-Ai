import mongoose from "mongoose";

const dischargeSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    date: String,
    guardian: String,
    doctor: String,
    nurse: String,
    time: String
  },
  { timestamps: true }
);

export default mongoose.model("Discharge", dischargeSchema);