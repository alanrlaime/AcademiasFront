import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = ({ isAuthenticated, onLogout }) => {
  const location = useLocation();

  if (!isAuthenticated && location.pathname === '/') {
    return null;
  }

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <h2>EduLuz Global</h2>
      </div>
      <ul className="nav-links">
        {isAuthenticated ? (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/perfil">Perfil</Link></li>
            <li><Link to="/perfil">Perfil</Link></li>
            <li><button onClick={onLogout} className="nav-btn">Cerrar Sesión</button></li>
          </>
        ) : (
          <li><Link to="/">Iniciar Sesión</Link></li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;