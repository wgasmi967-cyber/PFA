// src/pages/Login.js
import { useState } from "react";
import { Link } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [hoverBtn, setHoverBtn] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });
      if (!res.ok) throw new Error("Login failed. Please check your credentials.");
      const data = await res.json();
      alert(`Welcome, ${data?.user?.email || "user"}!`);
    } catch (err) {
      setError(err.message);
    }
  };

  const cardStyle = {
    width: 380,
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
          Login to FreshRun
        </h2>
        <p style={{ color: "#7A7A7A", marginTop: 6, fontSize: 14 }}>
          Welcome back! Please enter your details.
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <label style={labelStyle}>Email</label>
          <input
            type="email"
            placeholder="you@example.com"
            style={inputStyle}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div>
          <label style={labelStyle}>Password</label>
          <input
            type="password"
            placeholder="••••••••"
            style={inputStyle}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          style={buttonStyle}
          onMouseEnter={() => setHoverBtn(true)}
          onMouseLeave={() => setHoverBtn(false)}
        >
          Login
        </button>

        {error && (
          <p style={{ color: "#FF4500", marginTop: 10, fontSize: 14 }}>
            {error}
          </p>
        )}
      </form>

      <div style={{ marginTop: 16, fontSize: 14 }}>
        <span style={{ color: "#7A7A7A" }}>Don’t have an account? </span>
        <Link to="/signup" style={linkStyle}>Sign Up</Link>
      </div>

      <div style={{ marginTop: 16, padding: 10, background: "#FFD6A5", borderRadius: 8 }}>
        <p style={{ margin: 0, color: "#2E2E2E", fontWeight: 600 }}>
          Tip: Keep your info secure. FreshRun is fast and safe.
        </p>
      </div>
    </div>
  );
}
