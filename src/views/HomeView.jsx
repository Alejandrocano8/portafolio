import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Code2,
  Cpu,
  Github,
  Linkedin,
  Mail,
  Send,
  UserCheck,
} from 'lucide-react';
import { NAV_VIEWS, usePortfolio } from '../context/PortfolioContext';

const BIO_ICONS = {
  'bio-1': BookOpen,
  'bio-2': Code2,
  'bio-3': UserCheck,
  'bio-4': Cpu,
};

const SOCIAL_ICONS = {
  github: Github,
  linkedin: Linkedin,
  email: Mail,
};

function EditorialPortrait() {
  return (
    <svg
      viewBox="0 0 180 180"
      width="100%"
      height="100%"
      role="img"
      aria-label="Retrato editorial estilizado del desarrollador Alejandro Cano"
    >
      <defs>
        <pattern id="printLines" width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M0 8 L8 0" stroke="currentColor" strokeWidth="0.8" opacity="0.2" />
        </pattern>
      </defs>

      <rect width="180" height="180" rx="4" fill="var(--bg-surface)" />
      <rect width="180" height="180" rx="4" fill="url(#printLines)" style={{ color: 'var(--crimson)' }} />

      {/* Marco editorial interior */}
      <rect
        x="12"
        y="12"
        width="156"
        height="156"
        rx="2"
        fill="none"
        stroke="var(--crimson)"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />

      {/* Silueta tipográfica y código */}
      <circle cx="90" cy="68" r="26" fill="var(--crimson)" />
      <path
        d="M42 152c5-29 24-46 48-46s43 17 48 46"
        fill="var(--crimson)"
        opacity="0.92"
      />

      {/* Detalle técnico propio */}
      <text
        x="90"
        y="74"
        textAnchor="middle"
        fill="var(--bg-page)"
        fontSize="16"
        fontWeight="700"
        fontFamily="JetBrains Mono, monospace"
      >
        {'<AC/>'}
      </text>
    </svg>
  );
}

export function HomeView() {
  const { profile, navigateTo } = usePortfolio();
  const [firstName, ...lastNameParts] = profile.name.split(' ');
  const lastName = lastNameParts.join(' ');

  return (
    <div>
      {/* Banner de Presentación y Perfil Editorial */}
      <section className="monograph-hero" aria-labelledby="portfolio-hero-title">
        <div>
          <span className="edition-kicker">
            <span>Edición I · 2026</span>
            <span>·</span>
            <span>{profile.badge}</span>
          </span>

          <h1 id="portfolio-hero-title" className="monograph-title">
            <span>{firstName}</span>
            <span>{lastName}</span>
          </h1>

          <p className="monograph-role">{profile.role}</p>
          <p className="monograph-desc">{profile.description}</p>

          <div className="hero-cta-group">
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigateTo('proyectos')}
            >
              Ver Proyectos
              <ArrowRight size={17} />
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => navigateTo('contacto')}
            >
              <Send size={16} />
              Contáctame
            </button>
          </div>

          {/* Índice de Capítulos interactivo inspirado en monografía editorial */}
          <div className="toc-panel" aria-label="Índice de capítulos del portafolio">
            <p className="toc-heading">Índice de Capítulos · Tabla de Contenido</p>
            <ol className="toc-list">
              {NAV_VIEWS.map((view) => (
                <li key={view.id}>
                  <button
                    type="button"
                    className="toc-item-btn"
                    onClick={() => navigateTo(view.id)}
                  >
                    <span className="toc-label">{view.label}</span>
                    <span className="toc-dots" aria-hidden="true" />
                    <span className="toc-roman">{view.numeral}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Placa del perfil */}
        <aside className="portrait-plate" aria-label="Ficha del autor">
          <div className="plate-corner-tag">
            <span>Cap. I · Autor</span>
            <span>v. 1.0</span>
          </div>

          <div className="portrait-frame">
            <EditorialPortrait />
          </div>

          <div className="portrait-meta">
            <strong>{profile.name}</strong>
            <span>{profile.location}</span>
          </div>

          <span className="availability-pill">
            <span className="pulse-dot" />
            {profile.availability}
          </span>
        </aside>
      </section>

      {/* Sección de Biografía (mínimo 3 elementos requeridos) */}
      <section className="section-block" aria-labelledby="bio-section-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Capítulo I · Sobre mí</span>
            <h2 id="bio-section-title" className="section-title">
              Biografía y Trayectoria
            </h2>
          </div>
          <p className="section-subtitle">
            Formación universitaria, enfoque en React y principios de construcción de software.
          </p>
        </div>

        <p className="editorial-lead">
          {profile.headline} Cada proyecto de este portafolio nace del equilibrio entre una
          arquitectura clara en JavaScript y React, el cuidado tipográfico y la resolución práctica
          de necesidades reales.
        </p>

        <div className="bio-grid">
          {profile.biography.map((item, idx) => {
            const IconComponent = BIO_ICONS[item.id] || Code2;
            const itemNumber = String(idx + 1).padStart(2, '0');
            return (
              <article key={item.id} className="bio-card">
                <div className="bio-card-top">
                  <span className="bio-index">{itemNumber}</span>
                  <span className="bio-tag">{item.tag}</span>
                </div>
                <h3>
                  <IconComponent size={18} style={{ color: 'var(--crimson)', flexShrink: 0 }} />
                  {item.title}
                </h3>
                <span className="bio-card-sub">{item.subtitle}</span>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Sección de Redes Sociales (mínimo 2 requeridas) */}
      <section className="section-block" aria-labelledby="social-section-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Colofón · Canales</span>
            <h2 id="social-section-title" className="section-title">
              Redes Sociales y Contacto Directo
            </h2>
          </div>
          <p className="section-subtitle">
            Espacios donde documento mi código, avances académicos y proyectos en desarrollo.
          </p>
        </div>

        <div className="social-list">
          {profile.socials.map((social) => {
            const SocialIcon = SOCIAL_ICONS[social.id] || Github;
            return (
              <a
                key={social.id}
                href={social.url}
                target="_blank"
                rel="noreferrer"
                className="social-card"
              >
                <div className="social-card-head">
                  <span className="social-name">
                    <SocialIcon size={18} style={{ color: 'var(--crimson)' }} />
                    {social.name}
                  </span>
                  <span className="toc-dots" aria-hidden="true" />
                  <ArrowUpRight size={17} style={{ color: 'var(--crimson)' }} />
                </div>
                <span className="social-handle">{social.handle}</span>
                <p className="social-desc">{social.description}</p>
              </a>
            );
          })}
        </div>
      </section>
    </div>
  );
}
