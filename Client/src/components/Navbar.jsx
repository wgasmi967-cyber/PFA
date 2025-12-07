import React from 'react';
import { Link } from 'react-router-dom';

function Navbar() {
  return (
    <nav style={{ height: '60px', background: '#34495e', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
      <h1>Mon Application Client</h1>
      <div>
        <Link to="/login" style={{ color: '#fff', marginRight: '15px' }}>Login</Link>
        <Link to="/register" style={{ color: '#fff' }}>Register</Link>
      </div>
    </nav>
  );
}

export default Navbar;
