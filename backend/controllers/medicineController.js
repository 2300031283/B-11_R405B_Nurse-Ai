import Medicine from "../models/Medicine.js";

export const getMedicines = async (req, res) => {
  const medicines = await Medicine.find();
  res.json(medicines);
};

export const addMedicine = async (req, res) => {
  const newMed = new Medicine(req.body);
  const saved = await newMed.save();
  res.status(201).json(saved);
};

export const deleteMedicine = async (req, res) => {
  await Medicine.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};