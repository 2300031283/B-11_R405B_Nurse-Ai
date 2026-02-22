import { Outlet, NavLink } from "react-router-dom";
import { useState } from "react";
import "./patients.css";

function PatientsPage() {

  const [patients, setPatients] = useState([]);

  function addPatient(patient) {
    setPatients([...patients, patient]);
  }

  return (
    <div className="page-container">

      <h2 className="page-title">Patients Management</h2>

      <div className="tabs">
        <NavLink to="/patients" end className="tab">
          Patients List
        </NavLink>

        <NavLink to="/patients/add" className="tab">
          Add Patient
        </NavLink>
      </div>

      {/* Pass state using outlet context */}
      <Outlet context={{ patients, addPatient }} />

    </div>
  );
}

export default PatientsPage;