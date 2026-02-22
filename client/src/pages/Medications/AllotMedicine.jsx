import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Medications.css";

function AllotMedicine() {

  const navigate = useNavigate();

  const [patient, setPatient] = useState("");
  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("");

  async function handleSave() {

    if (!patient || !medicine || !time) return;

    await fetch("http://localhost:5000/api/medicines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ patient, medicine, time })
    });

    navigate("/medications");
  }

  return (
    <div className="form-card">
      <h3>Allot Medicine to Patient</h3>

      <input
        className="form-input"
        placeholder="Patient Name"
        value={patient}
        onChange={(e) => setPatient(e.target.value)}
      />

      <input
        className="form-input"
        placeholder="Medicine Name"
        value={medicine}
        onChange={(e) => setMedicine(e.target.value)}
      />

      <input
        type="time"
        className="form-input"
        value={time}
        onChange={(e) => setTime(e.target.value)}
      />

      <button className="primary-btn" onClick={handleSave}>
        Save
      </button>
    </div>
  );
}

export default AllotMedicine;