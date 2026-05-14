import React from 'react';
import './Informacion.css';

const Informacion = () => {
  const features = [
    {
      id: 1,
      icon: '🎓',
      title: 'Profesores Expertos',
      description: 'Aprende de profesionales con años de experiencia en la industria y apasionados por la enseñanza.',
      color: '#667eea'
    },
    {
      id: 2,
      icon: '💻',
      title: 'Clases en Vivo',
      description: 'Sesiones interactivas en tiempo real con posibilidad de hacer preguntas y resolver dudas al instante.',
      color: '#f59e0b'
    },
    {
      id: 3,
      icon: '📜',
      title: 'Certificación Oficial',
      description: 'Obtén certificados avalados por instituciones reconocidas al completar cada curso.',
      color: '#10b981'
    },
    {
      id: 4,
      icon: '🕐',
      title: 'Horarios Flexibles',
      description: 'Accede a las grabaciones de las clases cuando quieras y estudia a tu propio ritmo.',
      color: '#ef4444'
    },
    {
      id: 5,
      icon: '👥',
      title: 'Comunidad Activa',
      description: 'Conecta con otros estudiantes, comparte proyectos y participa en foros de discusión.',
      color: '#8b5cf6'
    },
    {
      id: 6,
      icon: '📱',
      title: 'Acceso Multiplataforma',
      description: 'Estudia desde cualquier dispositivo: computadora, tablet o teléfono móvil.',
      color: '#ec489a'
    }
  ];

  const stats = [
    { number: '50K+', label: 'Estudiantes Activos', icon: '👨‍🎓' },
    { number: '320+', label: 'Cursos Disponibles', icon: '📚' },
    { number: '98%', label: 'Tasa de Satisfacción', icon: '⭐' },
    { number: '15+', label: 'Países Alcanzados', icon: '🌍' }
  ];

  const testimonials = [
    {
      id: 1,
      name: 'María González',
      role: 'Estudiante de Desarrollo Web',
      comment: 'Los cursos son excelentes, los profesores explican muy bien y el contenido está siempre actualizado.',
      rating: 5,
      avatar: '👩‍💻'
    },
    {
      id: 2,
      name: 'Carlos Rodríguez',
      role: 'Desarrollador Full Stack',
      comment: 'Gracias a EduFlow conseguí mi primer trabajo como desarrollador. La calidad es impresionante.',
      rating: 5,
      avatar: '👨‍💻'
    },
    {
      id: 3,
      name: 'Ana Martínez',
      role: 'Diseñadora UX/UI',
      comment: 'La comunidad es increíble, siempre hay alguien dispuesto a ayudar. Lo recomiendo totalmente.',
      rating: 5,
      avatar: '👩‍🎨'
    }
  ];

  const preguntas = [
    {
      pregunta: '¿Cómo funcionan las clases?',
      respuesta: 'Las clases son en vivo a través de nuestra plataforma. También quedan grabadas para que puedas verlas cuando quieras.'
    },
    {
      pregunta: '¿Obtengo un certificado?',
      respuesta: 'Sí, al completar cada curso recibirás un certificado digital avalado por instituciones educativas.'
    },
    {
      pregunta: '¿Hay soporte para estudiantes?',
      respuesta: 'Contamos con soporte 24/7 vía chat y email para resolver todas tus dudas.'
    },
    {
      pregunta: '¿Puedo cancelar mi suscripción?',
      respuesta: 'Sí, puedes cancelar en cualquier momento sin compromisos adicionales.'
    }
  ];

  return (
    <div className="informacion-completa">
      {/* Hero Section */}
      <section className="info-hero">
        <div className="hero-background"></div>
        <div className="hero-content">
          <span className="hero-badge">📖 Conoce más sobre nosotros</span>
          <h1>Transformando la educación <span className="gradient-text">digital</span></h1>
          <p>
            En EduFlow creemos que el aprendizaje debe ser accesible, interactivo y transformador. 
            Por eso creamos una plataforma que conecta a estudiantes con los mejores expertos del mundo.
          </p>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">⚡ ¿Por qué elegirnos?</span>
            <h2>Todo lo que necesitas para <span className="gradient-text">aprender</span></h2>
            <p>Ofrecemos una experiencia educativa completa y adaptada a tus necesidades</p>
          </div>
          <div className="features-grid">
            {features.map((feature) => (
              <div key={feature.id} className="feature-card">
                <div className="feature-icon" style={{ background: `${feature.color}15` }}>
                  <span style={{ color: feature.color }}>{feature.icon}</span>
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Video / Demo Section */}
      <section className="video-section">
        <div className="container">
          <div className="video-content">
            <div className="video-text">
              <span className="section-badge">🎬 Mira cómo funciona</span>
              <h2>Una plataforma <span className="gradient-text">diseñada</span> para ti</h2>
              <p>Descubre la experiencia de aprendizaje interactivo con nuestra plataforma intuitiva y fácil de usar.</p>
              <ul className="video-list">
                <li>✓ Interfaz amigable y moderna</li>
                <li>✓ Sistema de progreso en tiempo real</li>
                <li>✓ Evaluaciones interactivas</li>
                <li>✓ Comunidad de aprendizaje</li>
              </ul>
            </div>
            <div className="video-placeholder">
              <div className="placeholder-content">
                <div className="play-icon">▶</div>
                <p>Vista previa de la plataforma</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">💬 Testimonios</span>
            <h2>Lo que dicen <span className="gradient-text">nuestros estudiantes</span></h2>
            <p>Miles de estudiantes han transformado sus carreras con nosotros</p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="testimonial-avatar">{testimonial.avatar}</div>
                <div className="testimonial-stars">
                  {'⭐'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-comment">"{testimonial.comment}"</p>
                <h4>{testimonial.name}</h4>
                <span className="testimonial-role">{testimonial.role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">❓ Preguntas frecuentes</span>
            <h2>Resolvemos tus <span className="gradient-text">dudas</span></h2>
            <p>Todo lo que necesitas saber antes de comenzar</p>
          </div>
          <div className="faq-grid">
            {preguntas.map((item, index) => (
              <div key={index} className="faq-item">
                <div className="faq-question">
                  <span className="faq-icon">❓</span>
                  <h3>{item.pregunta}</h3>
                </div>
                <p className="faq-answer">{item.respuesta}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>¿Listo para comenzar tu <span className="gradient-text">viaje</span>?</h2>
            <p>Únete a miles de estudiantes que ya están aprendiendo con nosotros</p>
            <div className="cta-buttons">
              <button className="btn-primary">🎓 Comenzar ahora</button>
              <button className="btn-secondary">📞 Contactar ventas</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Informacion;