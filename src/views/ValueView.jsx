import {
  ArrowRight,
  Cpu,
  HardDrive,
  Laptop,
  ShieldCheck,
  Sparkles,
  Thermometer,
  Wrench,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const REPAIR_ICONS = {
  'rep-1': Thermometer,
  'rep-2': Wrench,
  'rep-3': HardDrive,
  'rep-4': ShieldCheck,
  'rep-5': Laptop,
};

export function ValueView() {
  const { valueProposition, navigateTo } = usePortfolio();

  return (
    <div>
      {/* Sección Principal Abierta: Mantenimiento de Equipos de Cómputo */}
      <section aria-labelledby="value-view-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Capítulo V · Manifiesto</span>
            <h1 id="value-view-title" className="section-title">
              Propuesta de Valor: Mantenimiento de Cómputo
            </h1>
          </div>
          <p className="section-subtitle">
            Servicio técnico especializado en mantenimiento preventivo, correctivo y optimización
            de equipos portátiles y de escritorio, integrado con perfil de desarrollo de software.
          </p>
        </div>

        <p className="editorial-lead">{valueProposition.lead}</p>

        <div className="repairs-grid">
          {valueProposition.repairs.map((repair) => {
            const IconComponent = REPAIR_ICONS[repair.id] || Cpu;
            return (
              <article key={repair.id} className="repair-card">
                <div>
                  <div className="bio-card-top">
                    <span className="bio-index">{repair.code}</span>
                    <span className="bio-tag">{repair.category}</span>
                  </div>

                  <h2 className="repair-title">
                    <IconComponent size={18} style={{ color: 'var(--crimson)', flexShrink: 0 }} />
                    {repair.title}
                  </h2>

                  <p className="repair-desc">{repair.description}</p>
                </div>

                <div className="tech-pills" style={{ marginBottom: 0 }}>
                  {repair.includes.map((item) => (
                    <span key={item} className="tech-pill">
                      {item}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sección Secundaria Abierta: Diferencial Hardware + Software */}
      <section className="section-block" aria-labelledby="value-pillars-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Diferencial · Metodología</span>
            <h2 id="value-pillars-title" className="section-title">
              ¿Por qué combinar soporte técnico con desarrollo?
            </h2>
          </div>
          <p className="section-subtitle">
            Un enfoque práctico que entiende tanto la parte física del computador como los sistemas
            y entornos digitales que corren sobre él.
          </p>
        </div>

        <div className="pillars-grid">
          {valueProposition.pillars.map((pillar, index) => (
            <article key={pillar.id} className="pillar-card">
              <span className="bio-index">0{index + 1}</span>
              <h3>{pillar.title}</h3>
              <p>{pillar.detail}</p>
            </article>
          ))}
        </div>

        <div className="value-cta-banner">
          <div>
            <span className="chapter-numeral" style={{ marginBottom: '0.2rem' }}>
              <Sparkles size={13} style={{ verticalAlign: 'middle', marginRight: '0.35rem' }} />
              Servicio disponible
            </span>
            <h3>¿Tu equipo está lento, se calienta o necesitas un desarrollo web?</h3>
            <p>
              Escríbeme desde el formulario de contacto para agendar una revisión, mantenimiento o
              conversar sobre tu proyecto de software.
            </p>
          </div>

          <button
            type="button"
            className="btn btn-primary"
            onClick={() => navigateTo('contacto')}
          >
            Solicitar mantenimiento o proyecto
            <ArrowRight size={16} />
          </button>
        </div>
      </section>
    </div>
  );
}
