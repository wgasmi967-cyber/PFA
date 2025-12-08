import React from 'react';
import { Link } from 'react-router-dom';

function RestaurantCard({ id, name }) {
  return (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden border border-gray-200 hover:border-orange-400 p-4">
      <h3 className="text-lg font-bold text-gray-800 hover:text-orange-500 transition-colors duration-300 mb-4">{name}</h3>
      <Link to={`/restaurant/${id}`}>
        <button className="w-full mt-4 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-lg transition-colors duration-300 shadow-sm hover:shadow-md">
          Voir le menu
        </button>
      </Link>
    </div>
  );
}

export default RestaurantCard;
