import { useEffect, useState } from "react";
import "./Medications.css";

function AvailableMedicines() {

  const [medicines, setMedicines] = useState([]);
  const [newMed, setNewMed] = useState("");

  useEffect(() => {
    fetchMedicines();
  }, []);

  function fetchMedicines() {
    fetch("http://localhost:5000/api/available-medicines")
      .then(res => res.json())
      .then(data => setMedicines(data));
  }

  async function handleAdd() {
    if (!newMed) return;

    await fetch("http://localhost:5000/api/available-medicines", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newMed })
    });

    setNewMed("");
    fetchMedicines();
  }

  async function handleDelete(id) {
    await fetch(`http://localhost:5000/api/available-medicines/${id}`, {
      method: "DELETE"
    });

    fetchMedicines();
  }

  return (
    <div className="card">

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          placeholder="New Medicine Name"
          value={newMed}
          onChange={(e) => setNewMed(e.target.value)}
          className="form-input"
        />

        <button className="primary-btn" onClick={handleAdd}>
          Add
        </button>
      </div>

      {medicines.map((med) => (
        <div key={med._id} className="list-item">
          {med.name}

          <button
            className="delete-btn"
            onClick={() => handleDelete(med._id)}
          >
            Delete
          </button>
        </div>
      ))}

    </div>
  );
}

export default AvailableMedicines;