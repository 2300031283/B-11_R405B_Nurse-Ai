import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./login.css";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) return;

    login(email);
    navigate("/");
  };

  return (
    <div className="login-page">
      <div className="login-card">
        <h2 className="login-title">NurseAI</h2>
        <p className="login-subtitle">AI Nursing Handoff System</p>

        <form onSubmit={handleSubmit} className="login-form" noValidate>
          <div className="input-group">
            <label>Email Address</label>
            <input
              type="text"
              placeholder="nurse@hospital.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter secure password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <p style={{ marginTop: "10px" }}>
  Don’t have an account? 
  <span 
    style={{ color: "#2563eb", cursor: "pointer" }}
    onClick={() => navigate("/signup")}
  >
    Sign Up
  </span>
</p>
          <button type="submit" className="login-btn">
            Secure Login
          </button>
        </form>
      </div>
    </div>
  );
}