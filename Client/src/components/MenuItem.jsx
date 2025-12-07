import React from 'react';

function MenuItem({ item, addToCart }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '8px', width: '180px' }}>
      <h4>{item.name}</h4>
      <p>Prix: {item.price} TND</p>
      <button onClick={() => addToCart(item)}>Ajouter au panier</button>
    </div>
  );
}

export default MenuItem;
