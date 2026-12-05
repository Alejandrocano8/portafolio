import { Bot, Briefcase, Cpu } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export function StackView() {
  const { stack, aiTools, timeline } = usePortfolio();

  return (
    <div>
      <section aria-labelledby="stack-view-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Capítulo III · Herramientas</span>
            <h1 id="stack-view-title" className="section-title">
              Stack Tecnológico y Estudios
            </h1>
          </div>
          <p className="section-subtitle">
            Formación académica, herramientas y práctica aplicada en proyectos de desarrollo de
            software.
          </p>
        </div>

        <p className="editorial-lead">
          Mi aprendizaje combina desarrollo frontend y backend, bases de datos, control de versiones
          y herramientas de entorno. Trabajo con Java, JavaScript, PHP, SQL/PostgreSQL, Docker y
          Docker Compose; aplico estos conocimientos en ejercicios y proyectos para construir
          soluciones funcionales, claras y fáciles de mantener.
        </p>

        <div className="stack-grid">
          {stack.map((item) => (
            <article key={item.id} className="stack-card">
              <div className="stack-card-top">
                <div className="stack-icon-wrap">
                  <img src={item.image} alt={item.name} className="stack-icon" loading="lazy" />
                </div>
                <span className="bio-tag">{item.level}</span>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="ai-tools-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Herramientas IA · Productividad</span>
            <h2 id="ai-tools-title" className="section-title">
              Herramientas de Inteligencia Artificial
            </h2>
          </div>
          <p className="section-subtitle">
            Asistentes que integro en mi flujo de trabajo para aprender, construir y mejorar más
            rápido.
          </p>
        </div>

        <div className="ai-grid">
          {aiTools.map((tool) => (
            <article key={tool.id} className="ai-card">
              <div className="ai-card-head">
                <div className="stack-icon-wrap">
                  <img src={tool.image} alt={tool.name} className="stack-icon" loading="lazy" />
                </div>
                <div>
                  <h3>{tool.name}</h3>
                  <span className="bio-card-sub" style={{ marginBottom: 0 }}>
                    {tool.role}
                  </span>
                </div>
                <Bot size={20} style={{ color: 'var(--crimson)', marginLeft: 'auto' }} />
              </div>
              <p>{tool.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block" aria-labelledby="timeline-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Trayectoria · Experiencia</span>
            <h2 id="timeline-title" className="section-title">
              Experiencias Laborales y Prácticas
            </h2>
          </div>
          <p className="section-subtitle">
            Prácticas formativas y proyectos académicos y personales que han fortalecido mi perfil
            en soporte técnico, cloud y DevOps.
          </p>
        </div>

        <div className="timeline">
          {timeline.map((item) => (
            <article key={item.id} className="timeline-item">
              <div className="timeline-marker" aria-hidden="true">
                <span className="timeline-dot" />
                <span className="timeline-line" />
              </div>
              <div className="timeline-content">
                <div className="timeline-meta">
                  <span className="bio-tag">{item.period}</span>
                  <span className="timeline-type">
                    <Briefcase size={14} />
                    {item.type}
                  </span>
                </div>
                <h3>
                  <Cpu size={18} style={{ color: 'var(--crimson)', flexShrink: 0 }} />
                  {item.title}
                </h3>
                <span className="bio-card-sub">{item.company}</span>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
