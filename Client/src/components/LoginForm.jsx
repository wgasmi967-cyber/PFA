// src/components/LoginForm.jsx
import { useState } from "react";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";

const LoginForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, password);
      navigate("/dashboard");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email"
        required
        className="p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
      />

      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Mot de passe"
        required
        className="p-3 border border-gray-300 rounded-md text-base focus:outline-none focus:ring-2 focus:ring-primary"
      />

      {error && <p className="text-red-500 text-center">{error}</p>}

      <button
        type="submit"
        className="p-3 bg-primary hover:bg-orange-600 text-white rounded-md text-base font-semibold transition-colors"
      >
        Se connecter
      </button>
    </form>
  );
};

export default LoginForm;
