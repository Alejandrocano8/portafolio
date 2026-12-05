import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import { ContactView } from './views/ContactView';
import { HomeView } from './views/HomeView';
import { NextAdvanceView } from './views/NextAdvanceView';
import { ProjectsPreviewView } from './views/ProjectsPreviewView';
import { StackView } from './views/StackView';

function PortfolioContent() {
  const { activeView } = usePortfolio();
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setScrollProgress(0);
        return;
      }
      setScrollProgress(Math.min(100, Math.round((window.scrollY / scrollable) * 100)));
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeView]);

  const renderView = () => {
    switch (activeView) {
      case 'inicio':
        return <HomeView />;
      case 'proyectos':
        return <ProjectsPreviewView />;
      case 'stack':
        return <StackView />;
      case 'contacto':
        return <ContactView />;
      case 'propuesta':
        return <NextAdvanceView viewKey={activeView} />;
      default:
        return <HomeView />;
    }
  };

  return (
    <div className="app-shell">
      <div
        className="reading-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
      <Navbar />
      <main key={activeView} className="main-content chapter-enter">
        {renderView()}
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <PortfolioProvider>
      <PortfolioContent />
    </PortfolioProvider>
  );
}
