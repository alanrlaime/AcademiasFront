import React, { useState, useEffect } from 'react';
import './Carousel.css';

const Carousel = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const slides = [
    {
      id: 1,
      title: 'Buscamos de Nuevos Profesores que busquen emprender su camino en la enseñanza',
      subtitle: 'Postulate Ahora',
      description: 'Enseña desde tu hogar en el cualquier momento y construye una comunidad',
      cta: 'Postularse',
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&h=600&fit=crop',
      color: 'from-blue-600 to-purple-600',
      url: 'https://www.youtube.com/watch?v=qI1ondD4FGU&list=RDqI1ondD4FGU&start_radio=1' 
    },
    {
      id: 2,
      title: 'Inteligencia Artificial',
      subtitle: 'El futuro es ahora',
      description: 'Aprende Machine Learning, Deep Learning y redes neuronales con proyectos reales.',
      cta: 'Explorar',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&h=600&fit=crop',
      color: 'from-purple-600 to-pink-600',
      url: 'https://www.google.com'
    },
    {
      id: 3,
      title: 'Marketing Digital',
      subtitle: 'Impulsa tu negocio',
      description: 'SEO, SEM, redes sociales y analytics. Conviértete en un experto en marketing.',
      cta: 'Comenzar',
      image: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?w=1200&h=600&fit=crop',
      color: 'from-green-600 to-teal-600',
      url: 'https://www.google.com'
    },
    {
      id: 4,
      title: 'Diseño UX/UI',
      subtitle: 'Crea experiencias increíbles',
      description: 'Figma, Adobe XD, prototyping y diseño centrado en el usuario.',
      cta: 'Más info',
      image: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=1200&h=600&fit=crop',
      color: 'from-orange-600 to-red-600',
      url: 'https://www.google.com'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const nextSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const prevSlide = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  const goToSlide = (index) => {
    if (isTransitioning || index === currentIndex) return;
    setIsTransitioning(true);
    setCurrentIndex(index);
    setTimeout(() => setIsTransitioning(false), 800);
  };

  return (
    <div className="carousel-container">
      <div 
        className="carousel-slides"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {slides.map((slide, index) => (
          <div key={slide.id} className="carousel-slide">
            <div className="carousel-bg">
              <img src={slide.image} alt={slide.title} />
              <div className="carousel-overlay"></div>
            </div>
            <div className={`carousel-content fade-in ${isTransitioning && index === currentIndex ? 'transitioning' : ''}`}>
              <h2 className="slide-title">{slide.title}</h2>
              <p className="slide-subtitle">{slide.subtitle}</p>
              <p className="slide-description">{slide.description}</p>
              <a
                href={slide.url}
                target="_blank"
                rel="noopener noreferrer"
                className="slide-cta"
              >
                {slide.cta}
              </a>
            </div>
          </div>
        ))}
      </div>

      {/* Botones de navegación */}
      <button className="carousel-btn prev" onClick={prevSlide}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button className="carousel-btn next" onClick={nextSlide}>
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Indicadores */}
      <div className="carousel-dots">
        {slides.map((_, index) => (
          <button
            key={index}
            className={`carousel-dot ${index === currentIndex ? 'active' : ''}`}
            onClick={() => goToSlide(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;