// src/App.jsx
import { Routes, Route } from 'react-router-dom';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Navbar from './components/Navbar.jsx';
import deliveryImg from './assets/delivery.jpg';

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-background text-gray-800">
      <Navbar />

      <main className="flex-1">
        <Routes>
          {/* Landing page */}
          <Route
            path="/"
            element={
              <div className="h-[calc(100vh-64px)] relative flex items-center justify-center text-white px-4 text-center overflow-hidden">
                <img
                  src={deliveryImg}
                  alt="Delivery"
                  className="absolute inset-0 w-full h-full object-cover brightness-75"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/40" />

                <div className="relative z-10 max-w-3xl">
                  <h1 className="text-4xl md:text-5xl font-bold mb-4">
                    Bienvenue sur FreshRun App !
                  </h1>
                  <p className="mb-6 text-lg opacity-90">Livraison rapide et fiable près de vous.</p>
                  <a
                    href="/login"
                    className="mt-4 inline-block bg-secondary hover:bg-green-800 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
                  >
                    Se connecter
                  </a>
                </div>
              </div>
            }
          />

          {/* Auth pages */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected dashboard */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
