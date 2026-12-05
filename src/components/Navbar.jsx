import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_VIEWS, usePortfolio } from '../context/PortfolioContext';

export function Navbar() {
  const { activeView, navigateTo, theme, toggleTheme, profile } = usePortfolio();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSelect = (viewId) => {
    navigateTo(viewId);
    setMenuOpen(false);
  };

  return (
    <header className="site-header">
      <div className="navbar-inner">
        <button
          type="button"
          className="brand-btn"
          onClick={() => handleSelect('inicio')}
          aria-label="Ir al inicio del portafolio"
        >
          <span className="brand-seal">AC</span>
          <span className="brand-text">
            <strong>{profile.brand}</strong>
            <span>Edición I · React</span>
          </span>
        </button>

        <div className="nav-actions">
          <nav className={`nav-links ${menuOpen ? 'open' : ''}`} aria-label="Navegación principal">
            {NAV_VIEWS.map((view) => (
              <button
                key={view.id}
                type="button"
                className={`nav-link ${activeView === view.id ? 'active' : ''}`}
                onClick={() => handleSelect(view.id)}
              >
                <span className="nav-numeral">{view.numeral}.</span>
                <span>{view.label}</span>
              </button>
            ))}
          </nav>

          <button
            type="button"
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a modo papel claro' : 'Cambiar a modo tinta oscuro'}
            title={theme === 'dark' ? 'Modo Papel Editorial' : 'Modo Tinta Carmesí'}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            className="mobile-toggle"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Abrir o cerrar menú de navegación"
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>
    </header>
  );
}
