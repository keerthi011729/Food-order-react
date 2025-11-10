import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = ({ setIsAuthenticated }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Replace with your auth logic as needed:
    if (email === "admin@example.com" && password === "admin123") {
      setIsAuthenticated(true);
      navigate('/dashboard');
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: '10vh' }}>
      <form onSubmit={handleLogin} style={{ padding: '40px', boxShadow: '0 0 10px #ccc', width: '350px' }}>
        <h2>Admin Login</h2>
        <div style={{ marginBottom: 16 }}>
          <label>Email</label>
          <input
            type="email"
            value={email}
            style={{ display: 'block', width: '100%', padding: '8px' }}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label>Password</label>
          <input
            type="password"
            value={password}
            style={{ display: 'block', width: '100%', padding: '8px' }}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', background: '#2d72ff', color: '#fff', border: 'none' }}>
          Login
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
