// src/components/Navbar.jsx
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-primary text-white px-6 py-4 shadow-md flex justify-between items-center">
      {/* Logo / Brand */}
      <Link to="/" className="font-bold text-xl hover:opacity-90 transition-opacity">
        FreshRun
      </Link>

      {/* Navigation Links */}
      <div className="flex items-center space-x-4">
        {user ? (
          <>
            <span className="hidden sm:inline">Bonjour, {user.email}</span>
            <button
              onClick={logout}
              className="bg-secondary hover:bg-green-800 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Déconnexion
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="hover:underline px-3 py-2 rounded-md transition-colors"
            >
              Connexion
            </Link>
            <Link
              to="/register"
              className="bg-secondary hover:bg-green-800 text-white px-4 py-2 rounded-md font-medium transition-colors"
            >
              Inscription
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
