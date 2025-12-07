// src/components/LoginForm.jsx
import { useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [mdp, setMdp] = useState('');
  const [error, setError] = useState(null);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(email, mdp); // Appel backend via context
      navigate('/dashboard'); // Redirection succès
    } catch (err) {
      setError(err.message); // Gestion erreur (ex. "Mot de passe incorrect")
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email" required />
      <input type="password" value={mdp} onChange={(e) => setMdp(e.target.value)} placeholder="Mot de passe" required />
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <button type="submit">Se connecter</button>
    </form>
  );
};

export default LoginForm;