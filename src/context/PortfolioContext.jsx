import { createContext, useContext, useEffect, useState } from 'react';
import { fetchPortfolioOverview, profileData } from '../data/portfolioData';

const PortfolioContext = createContext(null);

export const NAV_VIEWS = [
  { id: 'inicio', numeral: 'I', label: 'Presentación y Biografía', ready: true },
  { id: 'proyectos', numeral: 'II', label: 'Proyectos', ready: true },
  { id: 'stack', numeral: 'III', label: 'Stack y Estudios', ready: true },
  { id: 'contacto', numeral: 'IV', label: 'Contacto', ready: true },
  { id: 'propuesta', numeral: 'V', label: 'Propuesta de Valor', ready: true },
];

export function PortfolioProvider({ children }) {
  const [activeView, setActiveView] = useState('inicio');
  const [theme, setTheme] = useState('dark');
  const [profile, setProfile] = useState(profileData);
  const [projects, setProjects] = useState([]);
  const [stack, setStack] = useState([]);
  const [aiTools, setAiTools] = useState([]);
  const [timeline, setTimeline] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [valueProposition, setValueProposition] = useState({
    lead: '',
    repairs: [],
    pillars: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    let isMounted = true;

    fetchPortfolioOverview()
      .then((data) => {
        if (!isMounted) return;
        setProfile(data.profile);
        setProjects(data.projects);
        setStack(data.stack || []);
        setAiTools(data.aiTools || []);
        setTimeline(data.timeline || []);
        setTestimonials(data.testimonials || []);
        setValueProposition(data.valueProposition || { lead: '', repairs: [], pillars: [] });
        setLoading(false);
      })
      .catch((err) => {
        if (!isMounted) return;
        setError(err?.message || 'Error al cargar los datos del portafolio.');
        setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const navigateTo = (viewId) => {
    setActiveView(viewId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <PortfolioContext.Provider
      value={{
        activeView,
        navigateTo,
        theme,
        toggleTheme,
        profile,
        projects,
        stack,
        aiTools,
        timeline,
        testimonials,
        valueProposition,
        loading,
        error,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const context = useContext(PortfolioContext);
  if (!context) {
    throw new Error('usePortfolio debe utilizarse dentro de un PortfolioProvider.');
  }
  return context;
}
