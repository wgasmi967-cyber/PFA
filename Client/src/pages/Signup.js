// src/pages/Signup.js
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Signup() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    role: "client",
  });
  const [hoverBtn, setHoverBtn] = useState(false);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  const handleChange = (e) => {
    setSuccessMsg("");
    setError("");
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccessMsg("");
    setError("");
    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Signup failed. Please check your information.");
      const data = await res.json();
      setSuccessMsg(`Account created for ${data?.user?.email || "user"}!`);
    } catch (err) {
      setError(err.message);
    }
  };

  const cardStyle = {
    width: 420,
    background: "#FFFFFF",
    borderRadius: 12,
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    padding: 24,
  };

  const labelStyle = { color: "#2E2E2E", fontWeight: 600, marginBottom: 8 };
  const inputStyle = {
    width: "100%",
    padding: "10px 12px",
    border: "1px solid #ccc",
    borderRadius: 8,
    outline: "none",
    marginBottom: 12,
  };
  const selectStyle = { ...inputStyle };
  const buttonStyle = {
    width: "100%",
    padding: "10px 12px",
    borderRadius: 8,
    border: "none",
    cursor: "pointer",
    background: hoverBtn ? "#FF4500" : "#FF6B35",
    color: "#FFFFFF",
    fontWeight: 700,
  };
  const linkStyle = { color: "#FF6B35", fontWeight: 600, textDecoration: "none" };

  return (
    <div style={cardStyle}>
      <div style={{ marginBottom: 16 }}>
        <h2 style={{ color: "#2E2E2E", fontSize: 24, fontWeight: 800, margin: 0 }}>
          Create FreshRun Account
        </h2>
        <p style={{ color: "#7A7A7A", marginTop: 6, fontSize: 14 }}>
          Quick signup to start ordering.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            name="email"
            placeholder="you@example.com"
            style={inputStyle}
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            name="password"
            placeholder="Create a password"
            style={inputStyle}
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Role</label>
          <select
            name="role"
            style={selectStyle}
            value={formData.role}
            onChange={handleChange}
          >
            <option value="client">Client</option>
            <option value="livreur">Delivery Person</option>
            <option value="restaurant">Restaurant Owner</option>
          </select>
        </div>

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={() => setHoverBtn(true)}
          onMouseLeave={() => setHoverBtn(false)}
        >
          Sign Up
        </button>

        {successMsg && (
          <div style={{ marginTop: 10, padding: 10, background: "#38A169", color: "#FFFFFF", borderRadius: 8 }}>
            {successMsg}
          </div>
        )}
        {error && (
          <p style={{ color: "#FF4500", marginTop: 10, fontSize: 14 }}>
            {error}
          </p>
        )}
      </form>

      <div style={{ marginTop: 16, fontSize: 14 }}>
        <span style={{ color: "#7A7A7A" }}>Already have an account? </span>
        <Link to="/login" style={linkStyle}>Login</Link>
      </div>

      <div style={{ marginTop: 16, padding: 10, background: "#FFD93D", borderRadius: 8 }}>
        <p style={{ margin: 0, color: "#2E2E2E", fontWeight: 600 }}>
          Promo: Free delivery on your first order!
        </p>
      </div>
    </div>
  );
}
