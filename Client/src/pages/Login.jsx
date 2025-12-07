// src/pages/Login.jsx
import LoginForm from "../components/LoginForm.jsx";

export default function Login() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>Connexion</h1>

      <LoginForm />

      <p style={styles.link}>
        Pas de compte ? <a href="/register">Créer un compte</a>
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
  link: {
    marginTop: "15px",
    textAlign: "center",
  },
};
