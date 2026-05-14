import Carousel from "../Components/common/Carousel";

function Inicio() {
    return ( <>
        <Carousel />
        <section className="hero" id="inicio">
          <div className="hero-content">
            <h1>Aprende sin límites<span className="dot">.</span></h1>
            <p>Clases online en vivo, comunidad global y certificados oficiales. Transforma tu futuro con los mejores expertos.</p>
            <div className="hero-buttons">
              <button className="btn-primary">Explorar Clases</button>
              <button className="btn-secondary">Ver Planes</button>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat"><span>+50k</span><p>Estudiantes activos</p></div>
            <div className="stat"><span>320+</span><p>Cursos en vivo</p></div>
            <div className="stat"><span>98%</span><p>Tasa de satisfacción</p></div>
          </div>
        </section>
    </> );
}

export default Inicio;