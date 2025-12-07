// src/pages/Login.jsx
import LoginForm from '../components/LoginForm.jsx';

const Login = () => {
  return (
    <div className="login-page">
      <h2>Connexion</h2>
      <LoginForm />
      <p>Pas de compte ? <a href="/register">S'inscrire</a></p>
    </div>
  );
};

export default Login;