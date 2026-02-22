import { Outlet, NavLink } from "react-router-dom";
import "./discharge.css";

function DischargePage() {

  return (
    <div>
      <h2>Discharge Management</h2>

      <div className="discharge-tabs">
        <NavLink to="/discharge" end className="tab">
          Discharge List
        </NavLink>

        <NavLink to="/discharge/add" className="tab">
          Add Discharge
        </NavLink>
      </div>

      <Outlet />
    </div>
  );
}

export default DischargePage;