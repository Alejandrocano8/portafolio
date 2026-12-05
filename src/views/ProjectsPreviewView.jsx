import { Layers } from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { usePortfolio } from '../context/PortfolioContext';

export function ProjectsPreviewView() {
  const { projects, loading, error } = usePortfolio();

  return (
    <section aria-labelledby="projects-view-title">
      <div className="chapter-header">
        <div>
          <span className="chapter-numeral">Capítulo II · Obras</span>
          <h1 id="projects-view-title" className="section-title">
            Proyectos del Portafolio (Avance inicial)
          </h1>
        </div>
        <p className="section-subtitle">
          Proyectos de desarrollo de software cargados asíncronamente mediante Promesas,{' '}
          <code>useEffect</code> y estado compartido con <code>useContext</code>.
        </p>
      </div>

      <div className="advance-note">
        <Layers size={20} style={{ color: 'var(--crimson)', flexShrink: 0, marginTop: 2 }} />
        <div>
          <strong>Incluido en este avance:</strong> modelo de datos propio del portafolio, carga
          con Promesas y tarjetas reutilizables vía <code>Props</code>.{' '}
          <strong>Próximo avance:</strong> filtros por 2 atributos (selector + texto), botones
          Filtrar/Limpiar, paginación de 10 proyectos por página y sidebar de <em>Ver Detalle</em>{' '}
          con los 8 atributos.
        </div>
      </div>

      {loading && <p className="section-subtitle">Cargando proyectos del portafolio...</p>}
      {error && <p style={{ color: 'var(--crimson)' }}>{error}</p>}

      {!loading && !error && (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  );
}
