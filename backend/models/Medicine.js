import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema(
  {
    patient: String,
    medicine: String,
    time: String
  },
  { timestamps: true }
);

export default mongoose.model("Medicine", medicineSchema);