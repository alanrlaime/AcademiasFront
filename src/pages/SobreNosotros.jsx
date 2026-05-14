import React from 'react';
import './SobreNosotros.css';

const SobreNosotros = () => {
  const valores = [
    { icono: '🎓', titulo: 'Excelencia Académica', descripcion: 'Contenido de alta calidad diseñado por expertos de la industria.' },
    { icono: '🤝', titulo: 'Comunidad Colaborativa', descripcion: 'Aprendizaje compartido entre estudiantes y profesores.' },
    { icono: '💡', titulo: 'Innovación Constante', descripcion: 'Tecnología educativa siempre actualizada.' },
    { icono: '🌍', titulo: 'Acceso Global', descripcion: 'Estudiantes de más de 15 países confían en nosotros.' }
  ];

  const equipo = [
    { nombre: 'Laura Méndez', rol: 'Fundadora & CEO', imagen: '👩‍💼', descripcion: 'Ex-Google, apasionada por la educación digital.' },
    { nombre: 'Carlos Ruiz', rol: 'Director Académico', imagen: '👨‍🏫', descripcion: 'Doctor en Ciencias de la Computación.' },
    { nombre: 'Ana Torres', rol: 'Diseñadora Instruccional', imagen: '👩‍🎨', descripcion: 'Experta en pedagogía digital.' }
  ];

  return (
    <div className="sobre-wrapper">
      {/* Encabezado principal */}
      <div className="sobre-encabezado">
        <div className="sobre-titulo-grande">
          <span className="sobre-insignia">✨ Nuestra historia</span>
          <h1>Más de <span className="texto-destacado">5 años</span> transformando la educación</h1>
          <p className="sobre-descripcion">
            Nacimos en 2020 con un sueño: hacer que la educación de calidad sea accesible para todos. 
            Hoy, miles de estudiantes han encontrado en EduFlow el impulso que necesitaban para alcanzar sus metas.
          </p>
        </div>
      </div>

      {/* Misión y Visión */}
      <div className="mision-vision-grid">
        <div className="tarjeta-mision">
          <div className="emote-grande">🎯</div>
          <h3>Nuestra Misión</h3>
          <p>Democratizar el acceso a la educación de alta calidad, capacitando a profesionales con habilidades prácticas y actualizadas que marquen la diferencia en el mundo laboral.</p>
        </div>
        <div className="tarjeta-vision">
          <div className="emote-grande">👁️</div>
          <h3>Nuestra Visión</h3>
          <p>Ser la plataforma educativa líder en habla hispana, reconocida por formar a los profesionales más capacitados y adaptados a la era digital.</p>
        </div>
      </div>

      {/* Valores */}
      <div className="seccion-valores">
        <div className="valores-titulo">
          <span className="sobre-insignia">💎 Nuestros principios</span>
          <h2>Lo que nos hace diferentes</h2>
        </div>
        <div className="valores-cuadricula">
          {valores.map((valor, idx) => (
            <div key={idx} className="valor-item">
              <div className="valor-icono">{valor.icono}</div>
              <h4>{valor.titulo}</h4>
              <p>{valor.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Equipo */}
      <div className="seccion-equipo">
        <div className="equipo-titulo">
          <span className="sobre-insignia">👥 El equipo</span>
          <h2>Detrás de EduFlow</h2>
          <p>Un grupo de apasionados por la educación y la tecnología</p>
        </div>
        <div className="equipo-lista">
          {equipo.map((persona, idx) => (
            <div key={idx} className="perfil-card">
              <div className="perfil-avatar">{persona.imagen}</div>
              <h4>{persona.nombre}</h4>
              <span className="perfil-rol">{persona.rol}</span>
              <p className="perfil-bio">{persona.descripcion}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Datos relevantes */}
      <div className="panel-datos">
        <div className="dato-item">
          <div className="dato-numero">50k+</div>
          <div className="dato-etiqueta">Estudiantes activos</div>
        </div>
        <div className="separador-datos"></div>
        <div className="dato-item">
          <div className="dato-numero">320+</div>
          <div className="dato-etiqueta">Cursos completos</div>
        </div>
        <div className="separador-datos"></div>
        <div className="dato-item">
          <div className="dato-numero">98%</div>
          <div className="dato-etiqueta">Satisfacción</div>
        </div>
        <div className="separador-datos"></div>
        <div className="dato-item">
          <div className="dato-numero">15+</div>
          <div className="dato-etiqueta">Países</div>
        </div>
      </div>

      {/* Cita final */}
      <div className="cita-final">
        <div className="cita-texto">
          <span className="cita-comillas">"</span>
          <p>No solo enseñamos tecnología, construimos el futuro de nuestros estudiantes.</p>
          <span className="cita-autor">— Laura Méndez, Fundadora</span>
        </div>
      </div>

      {/* Marca de agua estática */}
      <div className="marca-fondo">EduFlow</div>
    </div>
  );
};

export default SobreNosotros;