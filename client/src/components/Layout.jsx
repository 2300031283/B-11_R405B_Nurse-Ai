import React from "react";
import { Link, useLocation, Outlet } from "react-router-dom";
import { useUser } from "../context/UserContext";
import "./layout.css";

function Layout() {
  const location = useLocation();
  const { user } = useUser();

  const navItems = [
    { label: "Dashboard", path: "/" },
   

    // Patients
    { label: "Patients List", path: "/patients" },
    { label: "Add Patient", path: "/patients/add" },

    // Discharge
    { label: "Discharge List", path: "/discharge" },
    { label: "Add Discharge", path: "/discharge/add" },
  // ✅ Medications
  { label: "Medications", path: "/medications" },
  { label: "Allot Medicine", path: "/medications/allot" },
  { label: "Available Medicines", path: "/medications/available" },
    { label: "Settings", path: "/settings" }
  ];

  return (
    <div className="layout">

      {/* ===== SIDEBAR ===== */}
      <div className="sidebar">
        <div className="sidebar-header">
          <h2>NURSE AI</h2>
        </div>

        <div className="sidebar-nav">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={
                location.pathname === item.path
                  ? "nav-link active"
                  : "nav-link"
              }
            >
              {item.label}
            </Link>
          ))}
        </div>

        <div className="sidebar-footer">
          <button className="logout-btn">Sign Out</button>
        </div>
      </div>

      {/* ===== MAIN AREA ===== */}
      <div className="main">

        {/* HEADER */}
        <div className="header">
          <h3>
            {navItems.find(i =>
              location.pathname === i.path ||
              location.pathname.startsWith(i.path + "/")
            )?.label || "Dashboard"}
          </h3>

          <div className="user-box">
            <span className="user-name">{user?.name}</span>
            <span className="user-dept">{user?.department}</span>
          </div>
        </div>

        {/* PAGE CONTENT */}
        <div className="content">
          <Outlet />
        </div>

      </div>
    </div>
  );
}
//6305789156
export default Layout;