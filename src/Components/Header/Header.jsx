import React from 'react';
import userProfile from '/public/assets/user-profile.jpg';

const Header = () => (
  <header style={{ background: '#ff7f2a', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 32px' }}>
    <div style={{ fontWeight: 'bold', fontSize: '24px' }}>FoodDesk.</div>
    <div>
      <select defaultValue="India" style={{ marginRight: 16 }}>
        <option>India</option>
        <option>USA</option>
      </select>
      <input
        placeholder="What do you want eat today..."
        style={{ padding: '8px 16px', borderRadius: 6, border: 'none', width: 260, marginRight: 16 }}
      />
    </div>
    <div>
      <img
        src={userProfile}
        alt="User"
        style={{ width: 32, height: 32, borderRadius: '50%', verticalAlign: 'middle', marginRight: 8 }}
      />
      <span>Joshua</span>
    </div>
  </header>
);

export default Header;
