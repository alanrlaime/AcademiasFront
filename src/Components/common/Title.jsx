import React from 'react';
import './Title.css';

const Title = ({ 
  titulo, 
  subtitulo, 
  alineacion = 'center',
  tamanio = 'large',
  efecto = 'gradient',
  icono = null,
  badge = null,
  className = ''
}) => {
  
  const getTamanioClase = () => {
    switch(tamanio) {
      case 'small': return 'titulo-small';
      case 'medium': return 'titulo-medium';
      case 'large': return 'titulo-large';
      default: return 'titulo-large';
    }
  };

  const getEfectoClase = () => {
    switch(efecto) {
      case 'gradient': return 'efecto-gradient';
      case 'underline': return 'efecto-underline';
      case 'glitch': return 'efecto-glitch';
      case 'shadow': return 'efecto-shadow';
      case 'neon': return 'efecto-neon';
      case 'typewriter': return 'efecto-typewriter';
      default: return 'efecto-gradient';
    }
  };

  return (
    <div className={`titulo-container ${alineacion} ${className}`}>
      {badge && (
        <div className="titulo-badge">
          <span>{badge}</span>
        </div>
      )}
      
      <div className={`titulo-principal ${getTamanioClase()} ${getEfectoClase()}`}>
        {icono && <span className="titulo-icono">{icono}</span>}
        <h1 className="titulo-texto">
          {titulo}
          <span className="titulo-decoracion"></span>
        </h1>
      </div>
      
      {subtitulo && (
        <p className="titulo-subtitulo">{subtitulo}</p>
      )}
    </div>
  );
};

export default Title;