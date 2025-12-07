import React from 'react';
import { Link } from 'react-router-dom';

function RestaurantCard({ id, name }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', width: '200px', borderRadius: '8px' }}>
      <h3>{name}</h3>
      <Link to={`/restaurant/${id}`}>
        <button style={{ marginTop: '10px' }}>Voir le menu</button>
      </Link>
    </div>
  );
}

export default RestaurantCard;
