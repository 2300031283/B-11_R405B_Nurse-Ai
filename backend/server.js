import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.js";

import patientRoutes from "./routes/patientRoutes.js";
import dischargeRoutes from "./routes/dischargeRoutes.js";
import aiRoutes from "./routes/aiRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";
import availableMedicineRoutes from "./routes/availableMedicineRoutes.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config();

connectDB();

const app = express();

// ✅ MIDDLEWARE FIRST
app.use(cors());
app.use(express.json());

// ✅ THEN ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/ai", aiRoutes);
app.use("/api/available-medicines", availableMedicineRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/discharge", dischargeRoutes);
app.use("/api/medicines", medicineRoutes);

app.get("/", (req, res) => {
  res.send("Backend is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});