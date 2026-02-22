import { useEffect, useState } from "react";
import "./patients.css";

function PatientsList() {

  const [patients, setPatients] = useState([]);

  useEffect(() => {
    fetchPatients();
  }, []);

  function fetchPatients() {
    fetch("http://localhost:5000/api/patients")
      .then(res => res.json())
      .then(data => setPatients(data))
      .catch(err => console.error(err));
  }

  async function handleDelete(id) {
    try {
      await fetch(`http://localhost:5000/api/patients/${id}`, {
        method: "DELETE"
      });

      fetchPatients(); // refresh list
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="card">

      {patients.length === 0 ? (
        <p className="empty-text">No patients added yet.</p>
      ) : (
        patients.map((patient) => (
          <div key={patient._id} className="patient-item">

            <div className="patient-header">
              <div className="patient-name">
                {patient.name} ({patient.age})
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDelete(patient._id)}
              >
                Delete
              </button>
            </div>

            <div className="patient-meta">
              Gender: {patient.gender} | Status: {patient.status}
            </div>

            <div className="patient-meta">
              Medication: {patient.medication || "—"}
            </div>

            <div className="patient-meta">
              Notes: {patient.notes || "—"}
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default PatientsList;