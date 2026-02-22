import { NavLink, Outlet } from "react-router-dom";
import { useState } from "react";
import "./Medications.css";

function MedicationsPage() {

  const [allotted, setAllotted] = useState([]);

  function addAllotted(item) {
    setAllotted((prev) => [...prev, item]);
  }

  function deleteAllotted(index) {
    setAllotted((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div className="med-page">

      <div className="med-header">
        <h2 className="med-title">Medication Management</h2>

        <div className="med-tabs">
          <NavLink to="/medications" end className="med-tab">
            Allotted
          </NavLink>

          <NavLink to="/medications/allot" className="med-tab">
            Allot Medicine
          </NavLink>

          <NavLink to="/medications/available" className="med-tab">
            Available Medicines
          </NavLink>
        </div>
      </div>

      <div className="med-content">
        <Outlet
          context={{
            allotted,
            addAllotted,
            deleteAllotted,
            setAllotted
          }}
        />
      </div>

    </div>
  );
}

export default MedicationsPage;