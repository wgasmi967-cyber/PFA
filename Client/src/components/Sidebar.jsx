import React from 'react';
import { Link } from 'react-router-dom';

function Sidebar() {
  return (
    <div style={{ width: '200px', background: '#2c3e50', color: '#fff', height: '100vh', padding: '20px' }}>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        <li><Link to="/" style={{ color: '#fff' }}>Dashboard</Link></li>
        <li><Link to="/checkout" style={{ color: '#fff' }}>Checkout</Link></li>
        <li><Link to="/order-status" style={{ color: '#fff' }}>Orders</Link></li>
      </ul>
    </div>
  );
}

export default Sidebar;
