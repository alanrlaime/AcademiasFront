import Title from '../Components/common/Title';

function MisCursos() {
    return ( <>

      <Title 
        titulo="Mis Cursos"
        subtitulo="Ingresa a Tienda para explorar y adquirir nuevos cursos que se adapten a tus intereses y necesidades de aprendizaje. "
        alineacion="left"
        tamanio="medium"
        efecto="underline"
      />
        <section className="classes-section" id="clases">
          <h2>No hay nada por el momento</h2>
          <div className="classes-list">
            <div className="class-item">
              <span className="badge">🔥 Proximamente</span>
              <h3>Educación Virtual - Técnicas y herramientas</h3>
              <p>No disponible</p>
            </div>
          </div>
        </section>

    </>  );
}

export default MisCursos;