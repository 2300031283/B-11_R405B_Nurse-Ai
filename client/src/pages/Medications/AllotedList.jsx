import { useEffect, useState } from "react";
import "./Medications.css";

function AllottedList() {

  const [medicines, setMedicines] = useState([]);

  useEffect(() => {
    fetchMedicines();
  }, []);

  function fetchMedicines() {
    fetch("http://localhost:5000/api/medicines")
      .then(res => res.json())
      .then(data => setMedicines(data))
      .catch(err => console.error(err));
  }

  async function handleDelete(id) {
    await fetch(`http://localhost:5000/api/medicines/${id}`, {
      method: "DELETE"
    });

    fetchMedicines();
  }

  return (
    <div className="card">

      {medicines.length === 0 ? (
        <p>No medicines allotted yet.</p>
      ) : (
        medicines.map((item) => (
          <div key={item._id} className="list-item">

            <div className="med-header">
              <strong>{item.patient}</strong>

              <button
                className="delete-btn"
                onClick={() => handleDelete(item._id)}
              >
                Delete
              </button>
            </div>

            <div className="med-meta">
              Medicine: {item.medicine}
            </div>

            <div className="med-meta">
              Time: {item.time}
            </div>

          </div>
        ))
      )}

    </div>
  );
}

export default AllottedList;