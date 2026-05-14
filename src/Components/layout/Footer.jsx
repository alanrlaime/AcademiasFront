function Footer() {
    return ( 
        <footer className="footer">
        <div className="footer-container">
          <div className="footer-brand">
            <i className="fas fa-chalkboard-user"></i>
            <h3>EduFlow</h3>
            <p>Educación que transforma vidas.</p>
          </div>
          <div className="footer-links">
            <div>
              <h4>Plataforma</h4>
              <a href="#inicio">Inicio</a>
              <a href="#clases">Clases</a>
              <a href="#tienda">Tienda</a>
            </div>
            <div>
              <h4>Soporte</h4>
              <a href="#">Centro de ayuda</a>
              <a href="#">Términos y condiciones</a>
              <a href="#">Privacidad</a>
            </div>
            <div>
              <h4>Contacto</h4>
              <a href="#">hola@eduflow.com</a>
              <div className="social-icons">
                <i className="fab fa-instagram"></i>
                <i className="fab fa-facebook"></i>
                <i className="fab fa-x-twitter"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 EduFlow – Clases Online. Todos los derechos reservados.</p>
        </div>
      </footer>
    );
}

export default Footer;