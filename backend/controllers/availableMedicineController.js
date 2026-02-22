import AvailableMedicine from "../models/AvailableMedicine.js";

export const getAvailable = async (req, res) => {
  const meds = await AvailableMedicine.find().sort({ createdAt: -1 });
  res.json(meds);
};

export const addAvailable = async (req, res) => {
  const med = new AvailableMedicine({ name: req.body.name });
  const saved = await med.save();
  res.status(201).json(saved);
};

export const deleteAvailable = async (req, res) => {
  await AvailableMedicine.findByIdAndDelete(req.params.id);
  res.json({ message: "Deleted" });
};