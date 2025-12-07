// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import RegisterForm from "../components/RegisterForm.jsx";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [error, setError] = useState("");

  const handleSignUp = async (formData) => {
    try {
      setError("");

      // Send registration request
      const res = await fetch("/api/auth/register", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Registration failed");
        return;
      }

      // Auto login after successful signup
      await login(formData.email, formData.mdp);

      navigate("/dashboard");

    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Create Your Account</h1>

      {error && <p style={styles.error}>{error}</p>}

      <RegisterForm onSubmit={handleSignUp} />

      <p style={styles.link}>
        Already have an account? <a href="/login">Log in</a>
      </p>
    </div>
  );
}

const styles = {
  wrapper: {
    maxWidth: "400px",
    margin: "40px auto",
    padding: "20px",
    background: "#fff",
    borderRadius: "8px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
  title: {
    marginBottom: "20px",
    textAlign: "center",
    fontSize: "24px",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    marginBottom: "10px",
    textAlign: "center",
  },
  link: {
    marginTop: "15px",
    textAlign: "center",
  },
};
