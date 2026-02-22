import { useEffect, useState } from "react";
import "./discharge.css";

function DischargeList() {

  const [discharges, setDischarges] = useState([]);

  useEffect(() => {
    fetchDischarges();
  }, []);

  function fetchDischarges() {
    fetch("http://localhost:5000/api/discharge")
      .then(res => res.json())
      .then(data => setDischarges(data))
      .catch(err => console.error(err));
  }

  async function handleDelete(id) {
    try {
      await fetch(`http://localhost:5000/api/discharge/${id}`, {
        method: "DELETE"
      });

      fetchDischarges();
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="card">

      {discharges.length === 0 ? (
        <p>No discharged patients yet.</p>
      ) : (
        discharges.map((d) => (
          <div key={d._id} className="patient-item">

            <div className="patient-header">
              <div className="patient-name">
                {d.name}
              </div>

              <button
                className="delete-btn"
                onClick={() => handleDelete(d._id)}
              >
                Delete
              </button>
            </div>

            <div className="patient-meta">Date: {d.date}</div>
            <div className="patient-meta">Guardian: {d.guardian}</div>
            <div className="patient-meta">Doctor: {d.doctor}</div>
            <div className="patient-meta">Nurse: {d.nurse}</div>
            <div className="patient-meta">Time: {d.time}</div>

          </div>
        ))
      )}

    </div>
  );
}

export default DischargeList;