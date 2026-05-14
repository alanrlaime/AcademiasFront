import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import './App.css';
import Navbar from './Components/layout/Navbar';
import Footer from './Components/layout/Footer';
import Inicio from './pages/Inicio';
import Informacion from './pages/Informacion';
import Tienda from './pages/Tienda';
import MisCursos from './pages/MisCursos';
import SobreNosotros from './pages/SobreNosotros';

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Inicio />} />
            <Route path="/informacion" element={<Informacion />} />
            <Route path="/tienda" element={<Tienda />} />
            <Route path="/clases" element={<MisCursos />} />
            <Route path="/nosotros" element={<SobreNosotros />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;