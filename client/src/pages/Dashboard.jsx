import React, { useState, useEffect } from "react";
import "../dashboard.css";

function Dashboard() {

  const [totalPatients, setTotalPatients] = useState(0);
  const [dischargedPatients, setDischargedPatients] = useState(0);
  const [medicinesAllotted, setMedicinesAllotted] = useState(0);

  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const activePatients = totalPatients - dischargedPatients;

  useEffect(() => {
    fetchDashboardData();

    const handleFocus = () => {
      fetchDashboardData();
    };

    window.addEventListener("focus", handleFocus);

    return () => {
      window.removeEventListener("focus", handleFocus);
    };
  }, []);

  async function fetchDashboardData() {
    try {
      const patientsRes = await fetch("http://localhost:5000/api/patients");
      const patients = await patientsRes.json();

      const dischargeRes = await fetch("http://localhost:5000/api/discharge");
      const discharges = await dischargeRes.json();

      const medicinesRes = await fetch("http://localhost:5000/api/medicines");
      const medicines = await medicinesRes.json();

      setTotalPatients(patients.length);
      setDischargedPatients(discharges.length);
      setMedicinesAllotted(medicines.length);

    } catch (error) {
      console.error("Dashboard fetch error:", error);
    }
  }

  async function handleGenerate() {
    try {
      setLoading(true);

      const res = await fetch("http://localhost:5000/api/ai/summary");
      const data = await res.json();

      setSummary(data.summary);

    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="dash-page">

      <div className="dash-header">
        <h2 className="dash-title">Dashboard Overview</h2>
        <div className="active-count">
          Active Patients: {activePatients}
        </div>
      </div>

      <div className="dash-grid">

        <div className="dash-card">
          <h3>Total Patients</h3>
          <p className="dash-number">{totalPatients}</p>
        </div>

        <div className="dash-card">
          <h3>Discharged Patients</h3>
          <p className="dash-number">{dischargedPatients}</p>
        </div>

        <div className="dash-card">
          <h3>Medicines Allotted</h3>
          <p className="dash-number">{medicinesAllotted}</p>
        </div>

      </div>

      <div className="ai-section">
        <button className="primary-btn" onClick={handleGenerate}>
          {loading ? "Generating..." : "Generate AI Shift Summary"}
        </button>

        {summary && (
          <div className="ai-summary-card">
            <h3>AI Shift Summary</h3>
            <div className="ai-summary-content">
              {summary}
            </div>
          </div>
        )}
      </div>

    </div>
  );
}

export default Dashboard;