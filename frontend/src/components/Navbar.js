import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { logout, getCurrentUserEmail } from '../services/auth.service';

export default function Navbar() {
  const nav = useNavigate();
  const email = getCurrentUserEmail();

  const handleLogout = () => {
    logout();
    nav('/login');
  };

  return (
    <div className="nav">
      <div style={{flex:1}}>
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/register">Register</Link>
      </div>
      <div>
        {email ? (
          <>
            <span style={{marginRight:12}}>{email}</span>
            <button className="secondary" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <Link to="/login">Login</Link>
        )}
      </div>
    </div>
  );
}
