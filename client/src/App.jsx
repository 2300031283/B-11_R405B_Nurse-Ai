import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import Login from "./pages/Login";
import Signup from "./Signup";

import Dashboard from "./pages/Dashboard";
import NewHandoff from "./pages/NewHandoff";
import Settings from "./pages/Settings";

// ===== Patients =====
import PatientsPage from "./pages/patients/PatientsPage";
import PatientsList from "./pages/patients/PatientsList";
import AddPatient from "./pages/patients/AddPatient";

// ===== Discharge =====
import DischargePage from "./pages/discharge/DischargePage";
import DischargeList from "./pages/discharge/DischargeList";
import AddDischarge from "./pages/discharge/AddDischarge";

// ===== Medications =====
import MedicationsPage from "./pages/Medications/MedicationsPage";
import AllottedList from "./pages/Medications/AllotedList";
import AllotMedicine from "./pages/Medications/AllotMedicine";
import AvailableMedicines from "./pages/Medications/AvailableMedicines";

import { UserProvider } from "./context/UserContext";

function App() {
  return (
    <UserProvider>
      <BrowserRouter>
        <Routes>

          {/* Public Route */}
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* Protected Routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >

            {/* Core */}
            <Route index element={<Dashboard />} />
            <Route path="new-handoff" element={<NewHandoff />} />
            <Route path="settings" element={<Settings />} />

            {/* Patients */}
            <Route path="patients" element={<PatientsPage />}>
              <Route index element={<PatientsList />} />
              <Route path="add" element={<AddPatient />} />
            </Route>

            {/* Discharge */}
            <Route path="discharge" element={<DischargePage />}>
              <Route index element={<DischargeList />} />
              <Route path="add" element={<AddDischarge />} />
            </Route>

            {/* Medications */}
            <Route path="medications" element={<MedicationsPage />}>
              <Route index element={<AllottedList />} />
              <Route path="allot" element={<AllotMedicine />} />
              <Route path="available" element={<AvailableMedicines />} />
            </Route>

          </Route>

        </Routes>
      </BrowserRouter>
    </UserProvider>
  );
}

export default App;