import { NAV_VIEWS, usePortfolio } from '../context/PortfolioContext';

export function Footer() {
  const { profile, navigateTo } = usePortfolio();

  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <div>
          <h3 className="footer-title">{profile.name} · {profile.brand}</h3>
          <p className="footer-copy">
            Portafolio editorial desarrollado en React para Interfaces en React. Combina estética de
            monografía impresa en tonos carmesí con arquitectura modular y componentes reutilizables.
          </p>
        </div>

        <div>
          <h4 className="footer-title">Índice de Capítulos</h4>
          <ul className="footer-list">
            {NAV_VIEWS.map((view) => (
              <li key={view.id}>
                <button
                  type="button"
                  className="footer-link-btn"
                  onClick={() => navigateTo(view.id)}
                >
                  <span className="nav-numeral">{view.numeral}.</span>
                  <span>{view.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer-title">Redes y Contacto</h4>
          <ul className="footer-list">
            {profile.socials.map((social) => (
              <li key={social.id}>
                <a href={social.url} target="_blank" rel="noreferrer">
                  {social.name} — {social.handle}
                </a>
              </li>
            ))}
            {profile.phone && (
              <li>
                <a href={`tel:${profile.phone}`}>Teléfono — {profile.phone}</a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.fullName || profile.name} · Edición Carmesí</span>
        <span>Institución Universitaria Antonio José Camacho · Interfaces en React</span>
      </div>
    </footer>
  );
}
