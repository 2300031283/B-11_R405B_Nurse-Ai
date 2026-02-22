import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./signup.css";

function Signup() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleSignup() {
    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const data = await res.json();

    if (res.ok) {
      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate("/");
    } else {
      alert(data.message);
    }
  }

  return (
    <div className="signup-page">
      <div className="signup-card">

        <h2 className="signup-title">Create Account</h2>
        <p className="signup-subtitle">
          Register to access NurseAI Dashboard
        </p>

        <input
          className="signup-input"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          className="signup-input"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="signup-input"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button className="signup-btn" onClick={handleSignup}>
          Sign Up
        </button>

        <div className="signup-footer">
          Already have an account?{" "}
          <span
            className="signup-link"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </div>

      </div>
    </div>
  );
}

export default Signup;