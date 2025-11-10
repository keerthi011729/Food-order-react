import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { BiCart } from 'react-icons/bi';
import './Navbar.css';

function Navbar({ cartCount, wishlistCount, setIsAuthenticated }) {
  const navigate = useNavigate();
  const [showLoginForm, setShowLoginForm] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLoginClick = () => {
    setShowLoginForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const trimmedEmail = email.trim();
    const trimmedPassword = password.trim();

    console.log('Login attempt:', trimmedEmail, trimmedPassword);

    if (trimmedEmail === 'admin@example.com' && trimmedPassword === 'admin123') {
      setShowLoginForm(false);
      setIsAuthenticated(true);
      navigate('/dashboard');
    } else {
      alert('Invalid email or password');
    }
  };

  const handleCloseForm = () => {
    setShowLoginForm(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-links">
        <ul>
          <li><Link to="/">HOME</Link></li>
          <li><Link to="/dishes/pizzas">DISHES</Link></li>
        </ul>
      </div>

      <div className="logo-header">
        <Link to="/"><h2>DINNER</h2></Link>
      </div>

      <div className="nav-icon-wrapper">
        <Link to="/cart" className="cart-link" aria-label="Cart">
          <BiCart className="nav-icon" />
          <span className="nav-qty">{cartCount}</span>
        </Link>
      </div>

      <button className="login-button" onClick={handleLoginClick}>Login</button>

      {showLoginForm && (
        <div className="login-form-modal">
          <form onSubmit={handleSubmit} className="login-form">
            <button type="button" className="close-btn" onClick={handleCloseForm}>×</button>
            <h3>Login</h3>
            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <button type="submit">Submit</button>
          </form>
        </div>
      )}
    </nav>
  );
}

export default Navbar;
