// src/pages/Login.jsx
import LoginForm from "../components/LoginForm.jsx";

export default function Login() {
  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-lg">
      <h1 className="text-2xl font-bold text-center mb-5">Connexion</h1>

      <LoginForm />

      <p className="text-center mt-4">
        Pas de compte ? <a className="text-primary hover:underline" href="/register">Créer un compte</a>
      </p>
    </div>
  );
}
