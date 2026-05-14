import React, { useState } from 'react';
import TargetClases from './TargetClases';
import './GridTiendaClases.css';

const GridTiendaClases = () => {
  const [filtroCategoria, setFiltroCategoria] = useState('todas');
  const [busquedaTexto, setBusquedaTexto] = useState('');

  const clasesRegistradas = [
    {
      id: 'clase_001',
      titulo: 'React desde Cero a Experto',
      instructor: 'María González',
      categoria: 'desarrollo-web',
      nivel: 'intermedio',
      duracionHoras: 40,
      leccionesTotales: 85,
      estudiantesInscritos: 12450,
      calificacion: 4.8,
      precio: 89.99,
      imagenPreview: 'https://images.unsplash.com/photo-1633356122102-3fe601e05bd2?w=400&h=250&fit=crop',
      fechaInicio: '2026-06-01',
      requisitos: ['HTML básico', 'CSS', 'JavaScript esencial']
    },
    {
      id: 'clase_002',
      titulo: 'JavaScript Avanzado y Patrones',
      instructor: 'Carlos Mendoza',
      categoria: 'desarrollo-web',
      nivel: 'avanzado',
      duracionHoras: 35,
      leccionesTotales: 62,
      estudiantesInscritos: 8730,
      calificacion: 4.9,
      precio: 79.99,
      imagenPreview: 'https://images.unsplash.com/photo-1579468118864-1b9ea3c0db4a?w=400&h=250&fit=crop',
      fechaInicio: '2026-05-25',
      requisitos: ['JavaScript intermedio', 'ES6+']
    },
    {
      id: 'clase_003',
      titulo: 'Python para Ciencia de Datos',
      instructor: 'Laura Fernández',
      categoria: 'data-science',
      nivel: 'principiante',
      duracionHoras: 50,
      leccionesTotales: 98,
      estudiantesInscritos: 15320,
      calificacion: 4.7,
      precio: 99.99,
      imagenPreview: 'https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=400&h=250&fit=crop',
      fechaInicio: '2026-06-10',
      requisitos: ['Lógica básica de programación']
    },
    {
      id: 'clase_004',
      titulo: 'UX/UI Design Moderno',
      instructor: 'Ana Torres',
      categoria: 'diseno',
      nivel: 'principiante',
      duracionHoras: 28,
      leccionesTotales: 54,
      estudiantesInscritos: 9210,
      calificacion: 4.9,
      precio: 69.99,
      imagenPreview: 'https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=400&h=250&fit=crop',
      fechaInicio: '2026-05-20',
      requisitos: ['No requiere experiencia previa']
    },
    {
      id: 'clase_005',
      titulo: 'Node.js y Bases de Datos',
      instructor: 'Roberto Díaz',
      categoria: 'desarrollo-web',
      nivel: 'intermedio',
      duracionHoras: 38,
      leccionesTotales: 72,
      estudiantesInscritos: 6780,
      calificacion: 4.8,
      precio: 84.99,
      imagenPreview: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&h=250&fit=crop',
      fechaInicio: '2026-06-05',
      requisitos: ['JavaScript', 'Node.js básico']
    },
    {
      id: 'clase_006',
      titulo: 'Machine Learning Aplicado',
      instructor: 'Patricia Suárez',
      categoria: 'data-science',
      nivel: 'avanzado',
      duracionHoras: 55,
      leccionesTotales: 104,
      estudiantesInscritos: 5420,
      calificacion: 4.9,
      precio: 129.99,
      imagenPreview: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=250&fit=crop',
      fechaInicio: '2026-06-15',
      requisitos: ['Python', 'Estadística básica']
    }
  ];

  const categoriasDisponibles = [
    { id: 'todas', nombre: 'Todas las clases', emoji: '📚' },
    { id: 'desarrollo-web', nombre: 'Desarrollo Web', emoji: '💻' },
    { id: 'data-science', nombre: 'Data Science', emoji: '📊' },
    { id: 'diseno', nombre: 'Diseño UX/UI', emoji: '🎨' }
  ];

  const clasesFiltradas = clasesRegistradas.filter(clase => {
    const coincideCategoria = filtroCategoria === 'todas' || clase.categoria === filtroCategoria;
    const coincideBusqueda = clase.titulo.toLowerCase().includes(busquedaTexto.toLowerCase()) ||
                              clase.instructor.toLowerCase().includes(busquedaTexto.toLowerCase());
    return coincideCategoria && coincideBusqueda;
  });

  return (
    <div className="contenedor-principal-clases">
      <div className="encabezado-seccion-clases">
        <div className="etiqueta-destacada-clases">
          <span className="emoji-encabezado">🎓</span>
          <span className="texto-etiqueta">Catálogo de aprendizaje</span>
        </div>
        <h1 className="titulo-principal-clases">Clases <span className="titulo-destacado">Disponibles</span></h1>
        <p className="descripcion-seccion-clases">
          Explora nuestro catálogo de cursos diseñados por expertos de la industria
        </p>
      </div>

      <div className="barra-herramientas-filtros">
        <div className="contenedor-categorias-filtro">
          {categoriasDisponibles.map(categoria => (
            <button
              key={categoria.id}
              className={`boton-categoria-filtro ${filtroCategoria === categoria.id ? 'boton-categoria-activo' : ''}`}
              onClick={() => setFiltroCategoria(categoria.id)}
            >
              <span className="emoji-categoria">{categoria.emoji}</span>
              <span className="nombre-categoria">{categoria.nombre}</span>
            </button>
          ))}
        </div>

        <div className="contenedor-busqueda-clases">
          <div className="icono-busqueda">🔍</div>
          <input
            type="text"
            className="campo-busqueda-clases"
            placeholder="Buscar por curso o instructor..."
            value={busquedaTexto}
            onChange={(e) => setBusquedaTexto(e.target.value)}
          />
          {busquedaTexto && (
            <button className="boton-limpiar-busqueda" onClick={() => setBusquedaTexto('')}>
              ✕
            </button>
          )}
        </div>
      </div>

      <div className="estadisticas-resultados-clases">
        <span className="texto-conteo-clases">
          Mostrando <strong className="numero-resultados">{clasesFiltradas.length}</strong> de {clasesRegistradas.length} clases
        </span>
        <span className="separador-estadisticas">|</span>
        <span className="texto-ordenamiento">Ordenadas por popularidad 🔥</span>
      </div>

      <div className="cuadricula-lista-clases">
        {clasesFiltradas.map(clase => (
          <TargetClases
            key={clase.id}
            datosClase={clase}
          />
        ))}
      </div>

      {clasesFiltradas.length === 0 && (
        <div className="estado-vacio-clases">
          <div className="contenedor-vacio">
            <span className="emoji-vacio">😢</span>
            <h3 className="titulo-vacio">No encontramos clases</h3>
            <p className="descripcion-vacio">Intenta con otra categoría o término de búsqueda</p>
            <button className="boton-reiniciar-filtros" onClick={() => {
              setFiltroCategoria('todas');
              setBusquedaTexto('');
            }}>
              Ver todas las clases
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default GridTiendaClases;