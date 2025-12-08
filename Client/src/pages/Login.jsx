// src/pages/Login.jsx
import LoginForm from "../components/LoginForm.jsx";
import deliveryImg from "../assets/delivery.jpg";

export default function Login() {
  return (
    <div className="h-[calc(100vh-64px)] relative flex items-center justify-center px-4 overflow-hidden">
      <img
        src={deliveryImg}
        alt="Delivery"
        className="absolute inset-0 w-full h-full object-cover brightness-75"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />

      <div className="relative z-10 max-w-md w-full p-6 bg-white rounded-lg shadow-lg">
        <h1 className="text-2xl font-bold text-center mb-5">Connexion</h1>

        <LoginForm />

        <p className="text-center mt-4">
          Pas de compte ? <a className="text-primary hover:underline" href="/register">Créer un compte</a>
        </p>
      </div>
    </div>
  );
}
