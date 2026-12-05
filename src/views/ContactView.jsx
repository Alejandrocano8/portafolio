import { useState } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Quote, RotateCcw, Send, User } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const INITIAL_FORM = {
  nombre: '',
  apellidos: '',
  correo: '',
  telefono: '',
  descripcion: '',
};

const LETTERS_ONLY_REGEX = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]*$/;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeLetters(value) {
  return value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]/g, '').slice(0, 20);
}

function sanitizeDigits(value) {
  return value.replace(/\D/g, '');
}

function sendContactRequest(payload) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ ok: true, data: payload });
    }, 350);
  });
}

export function ContactView() {
  const { profile, testimonials } = usePortfolio();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleFieldChange = (field, rawValue) => {
    let nextValue = rawValue;

    if (field === 'nombre' || field === 'apellidos') {
      nextValue = sanitizeLetters(rawValue);
    } else if (field === 'telefono') {
      nextValue = sanitizeDigits(rawValue);
    }

    setFormData((prev) => ({ ...prev, [field]: nextValue }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validateForm = () => {
    const nextErrors = {};
    const nombre = formData.nombre.trim();
    const apellidos = formData.apellidos.trim();
    const correo = formData.correo.trim();
    const telefono = formData.telefono.trim();
    const descripcion = formData.descripcion.trim();

    if (!nombre) {
      nextErrors.nombre = 'El nombre es obligatorio.';
    } else if (!LETTERS_ONLY_REGEX.test(nombre) || nombre.length > 20) {
      nextErrors.nombre = 'Solo se permiten letras (máximo 20 caracteres).';
    }

    if (!apellidos) {
      nextErrors.apellidos = 'Los apellidos son obligatorios.';
    } else if (!LETTERS_ONLY_REGEX.test(apellidos) || apellidos.length > 20) {
      nextErrors.apellidos = 'Solo se permiten letras (máximo 20 caracteres).';
    }

    if (!correo) {
      nextErrors.correo = 'El correo electrónico es obligatorio.';
    } else if (!EMAIL_REGEX.test(correo)) {
      nextErrors.correo = 'Ingresa un correo electrónico válido.';
    }

    if (!telefono) {
      nextErrors.telefono = 'El teléfono es obligatorio.';
    } else if (!/^\d+$/.test(telefono)) {
      nextErrors.telefono = 'El teléfono solo debe contener números.';
    } else if (telefono.length < 7) {
      nextErrors.telefono = 'Ingresa al menos 7 dígitos numéricos.';
    }

    if (!descripcion) {
      nextErrors.descripcion = 'La descripción del proyecto es obligatoria.';
    }

    return nextErrors;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    sendContactRequest({
      nombre: formData.nombre.trim(),
      apellidos: formData.apellidos.trim(),
      correo: formData.correo.trim(),
      telefono: formData.telefono.trim(),
      descripcion: formData.descripcion.trim(),
    }).then((response) => {
      setSubmitting(false);
      setSubmittedData(response.data);
      setFormData(INITIAL_FORM);
      setErrors({});
    });
  };

  const handleReset = () => {
    setSubmittedData(null);
    setFormData(INITIAL_FORM);
    setErrors({});
  };

  return (
    <div>
      <section aria-labelledby="contact-view-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Capítulo IV · Correspondencia</span>
            <h1 id="contact-view-title" className="section-title">
              Contacto y Nuevo Proyecto
            </h1>
          </div>
          <p className="section-subtitle">
            Envíame los detalles de tu proyecto o propuesta. Todos los campos del formulario son
            obligatorios y están validados en tiempo real.
          </p>
        </div>

        <div className="contact-layout">
          {/* Información directa del autor */}
          <aside className="contact-info-card" aria-label="Datos de contacto directo">
            <h2>Información Directa</h2>
            <p className="contact-info-lead">
              Puedes escribirme directamente por correo o teléfono, o diligenciar el formulario para
              contarme sobre tu idea o proyecto.
            </p>

            <ul className="contact-detail-list">
              <li className="contact-detail-item">
                <span className="contact-detail-icon">
                  <User size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">Nombre completo</span>
                  <span className="contact-detail-value">
                    {profile.fullName || 'Diego Alejandro Cano Muñoz'}
                  </span>
                </div>
              </li>

              <li className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Phone size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">Teléfono</span>
                  <a href={`tel:${profile.phone || '3226746765'}`} className="contact-detail-value">
                    {profile.phone || '3226746765'}
                  </a>
                </div>
              </li>

              <li className="contact-detail-item">
                <span className="contact-detail-icon">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">Correo electrónico</span>
                  <a
                    href={`mailto:${profile.email || 'canomunozdiegoalejandro@gmail.com'}`}
                    className="contact-detail-value"
                  >
                    {profile.email || 'canomunozdiegoalejandro@gmail.com'}
                  </a>
                </div>
              </li>

              <li className="contact-detail-item">
                <span className="contact-detail-icon">
                  <MapPin size={18} />
                </span>
                <div>
                  <span className="contact-detail-label">Ubicación</span>
                  <span className="contact-detail-value">{profile.location}</span>
                </div>
              </li>
            </ul>
          </aside>

          {/* Formulario de contacto / nuevo proyecto */}
          <div className="contact-form-card">
            <h2>Cuéntame sobre tu proyecto</h2>
            <p className="contact-info-lead">
              Completa todos los campos obligatorios y presiona <strong>Enviar email</strong>.
            </p>

            {submittedData ? (
              <div className="thank-you-box" role="status" aria-live="polite">
                <span className="thank-you-badge">
                  <CheckCircle2 size={15} />
                  Solicitud recibida
                </span>

                <h3>¡Muchas gracias, {submittedData.nombre}!</h3>
                <p>
                  Tu mensaje fue registrado correctamente. Me pondré en contacto contigo muy pronto
                  al correo <strong>{submittedData.correo}</strong> o al teléfono{' '}
                  <strong>{submittedData.telefono}</strong> para conversar sobre tu proyecto.
                </p>

                <div className="thank-you-summary">
                  <span>
                    Remitente: {submittedData.nombre} {submittedData.apellidos}
                  </span>
                  <span>Para: {profile.fullName || 'Diego Alejandro Cano Muñoz'}</span>
                  <span>Proyecto: {submittedData.descripcion}</span>
                </div>

                <button type="button" className="btn btn-secondary" onClick={handleReset}>
                  <RotateCcw size={16} />
                  Enviar otro mensaje
                </button>
              </div>
            ) : (
              <form className="contact-form" onSubmit={handleSubmit} noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-nombre">Nombre *</label>
                      <span className="char-counter">{formData.nombre.length}/20</span>
                    </div>
                    <input
                      id="contact-nombre"
                      name="nombre"
                      type="text"
                      maxLength={20}
                      placeholder="Solo letras (máx. 20)"
                      className={`form-input ${errors.nombre ? 'input-error' : ''}`}
                      value={formData.nombre}
                      onChange={(e) => handleFieldChange('nombre', e.target.value)}
                      required
                    />
                    {errors.nombre && <span className="field-error">{errors.nombre}</span>}
                  </div>

                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-apellidos">Apellidos *</label>
                      <span className="char-counter">{formData.apellidos.length}/20</span>
                    </div>
                    <input
                      id="contact-apellidos"
                      name="apellidos"
                      type="text"
                      maxLength={20}
                      placeholder="Solo letras (máx. 20)"
                      className={`form-input ${errors.apellidos ? 'input-error' : ''}`}
                      value={formData.apellidos}
                      onChange={(e) => handleFieldChange('apellidos', e.target.value)}
                      required
                    />
                    {errors.apellidos && <span className="field-error">{errors.apellidos}</span>}
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-correo">Correo *</label>
                    </div>
                    <input
                      id="contact-correo"
                      name="correo"
                      type="email"
                      placeholder="ejemplo@correo.com"
                      className={`form-input ${errors.correo ? 'input-error' : ''}`}
                      value={formData.correo}
                      onChange={(e) => handleFieldChange('correo', e.target.value)}
                      required
                    />
                    {errors.correo && <span className="field-error">{errors.correo}</span>}
                  </div>

                  <div className="form-field">
                    <div className="form-label-row">
                      <label htmlFor="contact-telefono">Teléfono *</label>
                    </div>
                    <input
                      id="contact-telefono"
                      name="telefono"
                      type="tel"
                      inputMode="numeric"
                      placeholder="Solo números (ej. 3226746765)"
                      className={`form-input ${errors.telefono ? 'input-error' : ''}`}
                      value={formData.telefono}
                      onChange={(e) => handleFieldChange('telefono', e.target.value)}
                      required
                    />
                    {errors.telefono && <span className="field-error">{errors.telefono}</span>}
                  </div>
                </div>

                <div className="form-field">
                  <div className="form-label-row">
                    <label htmlFor="contact-descripcion">Descripción del proyecto *</label>
                  </div>
                  <textarea
                    id="contact-descripcion"
                    name="descripcion"
                    placeholder="Describe brevemente el objetivo, alcance o requerimientos de tu proyecto..."
                    className={`form-textarea ${errors.descripcion ? 'input-error' : ''}`}
                    value={formData.descripcion}
                    onChange={(e) => handleFieldChange('descripcion', e.target.value)}
                    required
                  />
                  {errors.descripcion && <span className="field-error">{errors.descripcion}</span>}
                </div>

                <div>
                  <button type="submit" className="btn btn-primary" disabled={submitting}>
                    <Send size={16} />
                    {submitting ? 'Enviando...' : 'Enviar email'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Sección de Testimonios (mínimo 5 requeridos) */}
      <section className="section-block" aria-labelledby="testimonials-title">
        <div className="chapter-header">
          <div>
            <span className="chapter-numeral">Referencias · Respaldo</span>
            <h2 id="testimonials-title" className="section-title">
              Testimonios
            </h2>
          </div>
          <p className="section-subtitle">
            Opiniones de docentes, compañeros de equipo y colaboradores sobre mi trabajo técnico y
            compromiso en cada proyecto.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((item, idx) => (
            <article key={item.id} className="testimonial-card">
              <div>
                <div className="testimonial-top">
                  <span className="bio-index">{String(idx + 1).padStart(2, '0')}</span>
                  <span className="bio-tag">{item.context}</span>
                </div>

                <p className="testimonial-quote" style={{ marginTop: '0.85rem' }}>
                  <Quote
                    size={16}
                    style={{
                      color: 'var(--crimson)',
                      verticalAlign: 'text-top',
                      marginRight: '0.4rem',
                    }}
                  />
                  {item.quote}
                </p>
              </div>

              <div className="testimonial-author">
                <strong>{item.author}</strong>
                <span>{item.role}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
