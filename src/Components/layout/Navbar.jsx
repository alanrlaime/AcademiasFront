import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="logo">
          <span>Classites.bo</span>
        </div>
        
        <ul className="nav-links">
          <li><Link to="/">Inicio</Link></li>
          <li><Link to="/informacion">Información</Link></li>
          <li><Link to="/tienda">Tienda</Link></li>
          <li><Link to="/clases">Mis Cursos</Link></li>
          <li><Link to="/nosotros">Sobre Nosotros</Link></li>
        </ul>
        
        <div className="user-section">
            <button className="login-btn">
              <i className="fas fa-right-to-bracket"></i>
              Iniciar Sesión
            </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;