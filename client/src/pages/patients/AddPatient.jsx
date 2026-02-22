import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./patients.css";

function AddPatientPage() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    age: "",
    gender: "Male",
    status: "Stable",
    medication: "",
    notes: ""
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSave() {
    if (!form.name || !form.age) {
      alert("Please fill required fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/patients", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      if (!response.ok) {
        throw new Error("Failed to save patient");
      }

      navigate("/patients");

    } catch (error) {
      console.error(error);
      alert("Error saving patient");
    }
  }

  return (
    <div className="add-patient-card">

      <h2 className="add-patient-title">Add New Patient</h2>

      <div className="add-group">
        <label className="add-label">Patient Name</label>
        <input
          name="name"
          className="add-input"
          value={form.name}
          onChange={handleChange}
        />
      </div>

      <div className="add-group">
        <label className="add-label">Age</label>
        <input
          name="age"
          type="number"
          className="add-input"
          value={form.age}
          onChange={handleChange}
        />
      </div>

      <div className="add-group">
        <label className="add-label">Gender</label>
        <select
          name="gender"
          className="add-input"
          value={form.gender}
          onChange={handleChange}
        >
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
      </div>

      <div className="add-group">
        <label className="add-label">Patient Status</label>
        <select
          name="status"
          className="add-input"
          value={form.status}
          onChange={handleChange}
        >
          <option>Stable</option>
          <option>Moderate</option>
          <option>Critical</option>
        </select>
      </div>

      <div className="add-group">
        <label className="add-label">Medication</label>
        <input
          name="medication"
          className="add-input"
          value={form.medication}
          onChange={handleChange}
        />
      </div>

      <div className="add-group">
        <label className="add-label">Clinical Notes</label>
        <textarea
          name="notes"
          className="add-input"
          value={form.notes}
          onChange={handleChange}
        />
      </div>

      <button className="add-btn" onClick={handleSave}>
        Save Patient
      </button>

    </div>
  );
}

export default AddPatientPage;