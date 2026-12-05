import { ArrowLeft, Compass, Cpu, Mail } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const UPCOMING_DETAILS = {
  stack: {
    numeral: 'Capítulo III · Herramientas',
    icon: Cpu,
    title: 'Stack Tecnológico y Estudios',
    description:
      'Capítulo reservado para el siguiente avance, donde se presentarán tus tecnologías, herramientas de IA y línea de tiempo laboral.',
    items: [
      'Mínimo 3 tarjetas con stack tecnológico, imágenes y descripción',
      'Mínimo 2 herramientas de IA empleadas en el flujo de desarrollo',
      'Timeline con mínimo 3 experiencias laborales o prácticas',
    ],
  },
  contacto: {
    numeral: 'Capítulo IV · Correspondencia',
    icon: Mail,
    title: 'Formulario de Contacto y Testimonios',
    description:
      'Capítulo reservado para el siguiente avance, enfocado en validaciones de formulario y testimonios verificables.',
    items: [
      'Nombre y apellidos (solo letras, máx. 20 caracteres), correo válido y teléfono numérico',
      'Mensaje de agradecimiento tras diligenciar el formulario',
      'Sección con mínimo 5 testimonios de clientes, docentes o colegas',
    ],
  },
  propuesta: {
    numeral: 'Capítulo V · Manifiesto',
    icon: Compass,
    title: 'Propuesta de Valor',
    description:
      'Capítulo final de creatividad abierta para exponer tu diferencial profesional y aporte en el desarrollo de interfaces.',
    items: [
      'Título de la página y planteamiento claro de propuesta profesional',
      'Mínimo 2 secciones principales abiertas + footer integrado',
      'Coherencia visual con la edición editorial carmesí',
    ],
  },
};

export function NextAdvanceView({ viewKey }) {
  const { navigateTo } = usePortfolio();
  const config = UPCOMING_DETAILS[viewKey] || UPCOMING_DETAILS.propuesta;
  const Icon = config.icon;

  return (
    <section className="placeholder-card" aria-labelledby="upcoming-title">
      <span className="placeholder-icon">
        <Icon size={25} />
      </span>

      <span className="chapter-numeral" style={{ marginBottom: 0 }}>
        {config.numeral}
      </span>

      <h1 id="upcoming-title" className="section-title">
        {config.title}
      </h1>

      <p className="section-subtitle">{config.description}</p>

      <ul className="placeholder-list">
        {config.items.map((item) => (
          <li key={item}>• {item}</li>
        ))}
      </ul>

      <button type="button" className="btn btn-primary" onClick={() => navigateTo('inicio')}>
        <ArrowLeft size={16} />
        Volver a Presentación y Biografía
      </button>
    </section>
  );
}
