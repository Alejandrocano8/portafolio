import { useMemo, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { usePortfolio } from '../context/PortfolioContext';

const ITEMS_PER_PAGE = 10;

export function ProjectsPreviewView() {
  const { projects, loading, error } = usePortfolio();

  const [draftCategory, setDraftCategory] = useState('Todas');
  const [draftQuery, setDraftQuery] = useState('');
  const [appliedCategory, setAppliedCategory] = useState('Todas');
  const [appliedQuery, setAppliedQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(projects.map((p) => p.category)));
    return ['Todas', ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    const queryLower = appliedQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        appliedCategory === 'Todas' || project.category === appliedCategory;
      const matchesQuery =
        !queryLower ||
        project.title.toLowerCase().includes(queryLower) ||
        project.shortDescription.toLowerCase().includes(queryLower) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(queryLower));
      return matchesCategory && matchesQuery;
    });
  }, [projects, appliedCategory, appliedQuery]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedProjects = useMemo(() => {
    const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProjects, safePage]);

  const handleApplyFilters = (event) => {
    event.preventDefault();
    setAppliedCategory(draftCategory);
    setAppliedQuery(draftQuery);
    setCurrentPage(1);
  };

  const handleClearFilters = () => {
    setDraftCategory('Todas');
    setDraftQuery('');
    setAppliedCategory('Todas');
    setAppliedQuery('');
    setCurrentPage(1);
  };

  return (
    <div>
      <section aria-labelledby="projects-view-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Capítulo II · Obras</span>
            <h1 id="projects-view-title" className="section-title">
              Proyectos del Portafolio
            </h1>
          </div>
          <p className="section-subtitle">
            Catálogo de {projects.length} proyectos propios de desarrollo de software. Filtra por
            categoría o palabra clave, navega por páginas de 10 elementos y abre el detalle
            completo en el panel lateral.
          </p>
        </div>

        {/* Sección superior de filtros por 2 atributos */}
        <form
          className="filters-panel"
          onSubmit={handleApplyFilters}
          aria-label="Filtros de proyectos"
        >
          <div className="filter-field">
            <label htmlFor="filter-category">Categoría (Selector)</label>
            <select
              id="filter-category"
              className="form-input"
              value={draftCategory}
              onChange={(e) => setDraftCategory(e.target.value)}
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div className="filter-field">
            <label htmlFor="filter-query">Título o tecnología (Libre)</label>
            <div className="search-input-wrap">
              <Search size={16} className="search-icon" />
              <input
                id="filter-query"
                type="text"
                className="form-input search-input"
                placeholder="Ej. React, PostgreSQL, Docker..."
                value={draftQuery}
                onChange={(e) => setDraftQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="filter-actions">
            <button type="submit" className="btn btn-primary">
              <Filter size={15} />
              Filtrar
            </button>
            <button type="button" className="btn btn-secondary" onClick={handleClearFilters}>
              <RotateCcw size={15} />
              Limpiar Filtros
            </button>
          </div>
        </form>

        {/* Estado y conteo */}
        {!loading && !error && (
          <div className="projects-status-bar">
            <span>
              Mostrando <strong>{paginatedProjects.length}</strong> de{' '}
              <strong>{filteredProjects.length}</strong> proyectos
            </span>
            <span>
              Página <strong>{safePage}</strong> de <strong>{totalPages}</strong>
            </span>
          </div>
        )}

        {loading && <p className="section-subtitle">Cargando proyectos del portafolio...</p>}
        {error && <p style={{ color: 'var(--crimson)' }}>{error}</p>}

        {!loading && !error && paginatedProjects.length === 0 && (
          <div className="empty-state-card">
            <p>No se encontraron proyectos con los filtros seleccionados.</p>
            <button type="button" className="btn btn-secondary" onClick={handleClearFilters}>
              <RotateCcw size={15} />
              Limpiar Filtros
            </button>
          </div>
        )}

        {!loading && !error && paginatedProjects.length > 0 && (
          <>
            <div className="projects-grid">
              {paginatedProjects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onSelect={setSelectedProject}
                  isSelected={selectedProject?.id === project.id}
                />
              ))}
            </div>

            {/* Paginación de 10 en 10 */}
            {totalPages > 1 && (
              <nav className="pagination-bar" aria-label="Paginación de proyectos">
                <button
                  type="button"
                  className="page-btn"
                  disabled={safePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                >
                  <ChevronLeft size={16} />
                  Anterior
                </button>

                <div className="page-numbers">
                  {Array.from({ length: totalPages }, (_, index) => {
                    const pageNumber = index + 1;
                    return (
                      <button
                        key={pageNumber}
                        type="button"
                        className={`page-num ${safePage === pageNumber ? 'active' : ''}`}
                        onClick={() => setCurrentPage(pageNumber)}
                      >
                        {pageNumber}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  className="page-btn"
                  disabled={safePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                >
                  Siguiente
                  <ChevronRight size={16} />
                </button>
              </nav>
            )}
          </>
        )}
      </section>

      {/* Sidebar de Ver Detalle (8 atributos) */}
      {selectedProject && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSelectedProject(null)}
          role="presentation"
        >
          <aside
            className="detail-sidebar"
            aria-label="Detalle del proyecto seleccionado"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sidebar-header">
              <div>
                <span className="chapter-numeral" style={{ marginBottom: '0.15rem' }}>
                  Ver Detalle · Proyecto #{selectedProject.id}
                </span>
                <h2>{selectedProject.title}</h2>
              </div>
              <button
                type="button"
                className="sidebar-close"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar panel de detalle"
              >
                <X size={19} />
              </button>
            </div>

            <div className="sidebar-body">
              <div className="detail-grid">
                <div className="detail-item">
                  <span className="detail-label">1. Título</span>
                  <span className="detail-value">{selectedProject.title}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">2. Categoría</span>
                  <span className="detail-value">{selectedProject.category}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">3. Año</span>
                  <span className="detail-value">{selectedProject.year}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">4. Estado</span>
                  <span className="detail-value status-badge">{selectedProject.status}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">5. Rol desempeñado</span>
                  <span className="detail-value">{selectedProject.role}</span>
                </div>
                <div className="detail-item">
                  <span className="detail-label">6. Resumen</span>
                  <span className="detail-value">{selectedProject.shortDescription}</span>
                </div>
              </div>

              <div className="detail-block">
                <span className="detail-label">7. Descripción completa</span>
                <p>{selectedProject.fullDescription}</p>
              </div>

              <div className="detail-block">
                <span className="detail-label">8. Tecnologías utilizadas</span>
                <div className="tech-pills" style={{ marginBottom: 0 }}>
                  {selectedProject.technologies.map((tech) => (
                    <span key={tech} className="tech-pill">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                Ver repositorio en GitHub
                <ExternalLink size={16} />
              </a>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
