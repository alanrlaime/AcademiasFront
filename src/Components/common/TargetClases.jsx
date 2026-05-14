import React, { useState } from 'react';
import './TargetClases.css';

const TargetClases = ({ datosClase }) => {
  const [mostrarDetallesExpandidos, setMostrarDetallesExpandidos] = useState(false);

  const obtenerColorNivel = (nivel) => {
    switch(nivel) {
      case 'principiante': return 'insignia-nivel-principiante';
      case 'intermedio': return 'insignia-nivel-intermedio';
      case 'avanzado': return 'insignia-nivel-avanzado';
      default: return 'insignia-nivel-default';
    }
  };

  const obtenerTextoNivel = (nivel) => {
    switch(nivel) {
      case 'principiante': return '🌱 Principiante';
      case 'intermedio': return '⚡ Intermedio';
      case 'avanzado': return '🚀 Avanzado';
      default: return nivel;
    }
  };

  const formatearFecha = (fechaString) => {
    const opciones = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(fechaString).toLocaleDateString('es-ES', opciones);
  };

  return (
    <div 
      className="tarjeta-clase-individual"
      onMouseEnter={() => setMostrarDetallesExpandidos(true)}
      onMouseLeave={() => setMostrarDetallesExpandidos(false)}
    >
      <div className="contenedor-imagen-tarjeta">
        <img 
          src={datosClase.imagenPreview} 
          alt={datosClase.titulo}
          className="imagen-preview-clase"
          loading="lazy"
        />
        <div className="etiqueta-precio-flotante">
          <span className="simbolo-moneda">$</span>
          <span className="valor-numerico-precio">{datosClase.precio}</span>
          <span className="texto-mxn">MXN</span>
        </div>
        {datosClase.calificacion >= 4.8 && (
          <div className="insignia-destacada-popular">
            <span className="emoji-insignia">⭐</span>
            <span className="texto-insignia">Más popular</span>
          </div>
        )}
      </div>

      <div className="contenido-informacion-tarjeta">
        <div className="cabecera-tarjeta-clase">
          <span className={`insignia-nivel-clase ${obtenerColorNivel(datosClase.nivel)}`}>
            {obtenerTextoNivel(datosClase.nivel)}
          </span>
          <div className="contenedor-calificacion">
            <span className="estrella-calificacion">★</span>
            <span className="valor-calificacion">{datosClase.calificacion}</span>
            <span className="total-calificaciones">({datosClase.estudiantesInscritos.toLocaleString()})</span>
          </div>
        </div>

        <h3 className="titulo-clase-tarjeta">{datosClase.titulo}</h3>
        
        <div className="contenedor-instructor-clase">
          <span className="avatar-instructor">👨‍🏫</span>
          <span className="nombre-instructor">{datosClase.instructor}</span>
        </div>

        <div className="metadatos-curso-clase">
          <div className="metadato-individual">
            <span className="icono-metadato">⏱️</span>
            <span className="texto-metadato">{datosClase.duracionHoras} horas</span>
          </div>
          <div className="separador-metadatos">•</div>
          <div className="metadato-individual">
            <span className="icono-metadato">📹</span>
            <span className="texto-metadato">{datosClase.leccionesTotales} lecciones</span>
          </div>
          <div className="separador-metadatos">•</div>
          <div className="metadato-individual">
            <span className="icono-metadato">📅</span>
            <span className="texto-metadato">{formatearFecha(datosClase.fechaInicio)}</span>
          </div>
        </div>

        {mostrarDetallesExpandidos && (
          <div className="expandible-detalles-clase">
            <div className="separador-expandible"></div>
            <div className="contenedor-requisitos">
              <span className="titulo-requisitos">📋 Requisitos previos:</span>
              <ul className="lista-requisitos">
                {datosClase.requisitos.map((req, index) => (
                  <li key={index} className="item-requisito">{req}</li>
                ))}
              </ul>
            </div>
            <div className="acciones-tarjeta-clase">
              <button className="boton-ver-detalles">
                <span className="texto-boton">Ver detalles</span>
                <span className="icono-boton">→</span>
              </button>
              <button className="boton-inscripcion-rapida">
                <span className="texto-boton-inscripcion">Inscribirse</span>
                <span className="icono-boton-inscripcion">📝</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TargetClases;