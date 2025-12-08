// src/App.js
import { BrowserRouter as Router, Routes, Route, Link, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import './index.css';

export default function App() {
  const navLinkStyle = {
    color: "#FF6B35",
    fontWeight: 700,
    margin: "0 12px",
    textDecoration: "none",
  };

  return (
    <Router>
      <div style={{ minHeight: "100vh", backgroundColor: "#F5F5F5", display: "flex", flexDirection: "column" }}>
        <nav style={{ display: "flex", justifyContent: "center", padding: "16px" }}>
          <Link to="/login" style={navLinkStyle}>Login</Link>
          <Link to="/signup" style={navLinkStyle}>Sign Up</Link>
        </nav>
        <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}


