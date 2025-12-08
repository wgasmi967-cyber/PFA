// src/pages/Register.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";
import RegisterForm from "../components/RegisterForm.jsx";
import deliveryImg from "../assets/delivery.jpg";

export default function Register() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [error, setError] = useState("");

  const handleSignUp = async (formData) => {
    try {
      setError("");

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

      await login(formData.email, formData.password);
      navigate("/dashboard");

    } catch (err) {
      setError("Server error. Please try again.");
    }
  };

  return (
    <div className="h-[calc(100vh-64px)] relative flex items-center justify-center px-4 overflow-hidden">
      <img
        src={deliveryImg}
        alt="Delivery"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />

      <div className="relative z-10 max-w-md w-full p-6 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-5">Create Your Account</h1>

        {error && <p className="text-red-500 text-center mb-3">{error}</p>}

        <RegisterForm onSubmit={handleSignUp} />

        <p className="text-center mt-4">
          Already have an account? <a className="text-primary hover:underline" href="/login">Log in</a>
        </p>
      </div>
    </div>
  );
}
