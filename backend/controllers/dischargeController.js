import Discharge from "../models/Discharge.js";

// GET
export const getDischarges = async (req, res) => {
  try {
    const discharges = await Discharge.find().sort({ createdAt: -1 });
    res.json(discharges);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch discharges" });
  }
};

// ADD
export const addDischarge = async (req, res) => {
  try {
    const newDischarge = new Discharge(req.body);
    const savedDischarge = await newDischarge.save();
    res.status(201).json(savedDischarge);
  } catch (error) {
    res.status(500).json({ message: "Failed to add discharge" });
  }
};

// DELETE
export const deleteDischarge = async (req, res) => {
  try {
    const deleted = await Discharge.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Discharge not found" });
    }

    res.json({ message: "Discharge deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Delete failed" });
  }
};