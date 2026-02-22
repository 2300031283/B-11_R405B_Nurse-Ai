import mongoose from "mongoose";

const patientSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    age: { type: Number, required: true },
    gender: String,
    status: String,
    medication: String,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Patient", patientSchema);