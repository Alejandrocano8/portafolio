import { Code2 } from 'lucide-react';

export function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div>
        <div className="project-card-meta">
          <span className="project-category">{project.category}</span>
          <span className="project-year">{project.year}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.shortDescription}</p>
      </div>

      <div>
        <div className="tech-pills" style={{ marginBottom: '0.9rem' }}>
          {project.technologies.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>

        <div className="project-card-footer">
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
            <Code2 size={15} />
            {project.role}
          </span>
          <span className="status-badge">{project.status}</span>
        </div>
      </div>
    </article>
  );
}
