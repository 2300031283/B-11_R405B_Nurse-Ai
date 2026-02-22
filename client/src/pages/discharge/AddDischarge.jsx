import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./discharge.css";

function AddDischarge() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    date: "",
    guardian: "",
    doctor: "",
    nurse: "",
    time: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave() {

    if (!form.name) {
      alert("Patient name required");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/discharge", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed to save discharge");
      }

      navigate("/discharge");

    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="page-container">
      <div className="form-card">
        <h2 className="form-title">Add Discharge Patient</h2>

        <input name="name" placeholder="Patient Name" className="form-input" onChange={handleChange} />
        <input type="date" name="date" className="form-input" onChange={handleChange} />
        <input name="guardian" placeholder="Guardian Name" className="form-input" onChange={handleChange} />
        <input name="doctor" placeholder="Shift Doctor" className="form-input" onChange={handleChange} />
        <input name="nurse" placeholder="Shift Nurse" className="form-input" onChange={handleChange} />
        <input type="time" name="time" className="form-input" onChange={handleChange} />

        <button className="primary-btn" onClick={handleSave}>
          Save Discharge
        </button>
      </div>
    </div>
  );
}

export default AddDischarge;