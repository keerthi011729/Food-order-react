import React from 'react';

const FoodCard = ({ food }) => (
  <div style={{ background: '#fff', padding: 16, borderRadius: 14, boxShadow: '0 2px 8px #eee', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
    <img src={food.image} alt={food.name} style={{ width: 150, height: 100, objectFit: 'cover', borderRadius: 10, marginBottom: 8 }} />
    <h4>{food.name}</h4>
    <div style={{ color: '#888', fontSize: 14, marginBottom: 8 }}>
      <span>{food.resto}</span>
      <br />
      <span>⭐ {food.rating} | {food.reviews} reviews | {food.time}min</span>
    </div>
    <div style={{ display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'center' }}>
      <strong>${food.price}</strong>
      <button
        style={{
          background: '#ff7f2a',
          color: '#fff',
          border: 'none',
          borderRadius: 6,
          padding: '4px 12px',
          cursor: 'pointer'
        }}
      >
        +
      </button>
    </div>
  </div>
);

export default FoodCard;
