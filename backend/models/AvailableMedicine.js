import mongoose from "mongoose";

const availableMedicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true }
  },
  { timestamps: true }
);

export default mongoose.model("AvailableMedicine", availableMedicineSchema);