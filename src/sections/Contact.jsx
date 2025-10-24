import { useMemo, useState } from "react";

const toEmail = "luis.lopez.clemente51220@gmail.com"; // Cambiar por el email correcto

export default function Contact() {
  const [form, setForm] = useState({
    empresa: "",
    contacto: "",
    correo: "",
    telefono: "",
    ciudad: "",
    servicio: "Fibra óptica",
    mensaje: "",
    botField: "" // honeypot
  });

  const [touched, setTouched] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validaciones individuales
  const validations = useMemo(() => ({
    empresa: form.empresa.trim().length >= 2,
    contacto: form.contacto.trim().length >= 3,
    correo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.correo),
    telefono: form.telefono.replace(/\D/g, "").length >= 7,
    mensaje: form.mensaje.trim().length >= 10
  }), [form]);

  const isValid = useMemo(() => {
    return (
      validations.empresa &&
      validations.contacto &&
      validations.correo &&
      validations.telefono &&
      validations.mensaje &&
      !form.botField
    );
  }, [validations, form.botField]);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
  };

  const onBlur = (name) => {
    setTouched((t) => ({ ...t, [name]: true }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isValid) return;

    setIsSubmitting(true);

    // Simular delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const subject = `Cotización SGI PROJECTS — ${form.servicio} — ${form.empresa}`;
    const body = [
      `Empresa: ${form.empresa}`,
      `Contacto: ${form.contacto}`,
      `Correo: ${form.correo}`,
      `Teléfono: ${form.telefono}`,
      `Ciudad: ${form.ciudad || 'No especificado'}`,
      `Servicio de interés: ${form.servicio}`,
      "",
      "Mensaje:",
      form.mensaje,
    ]
      .map((l) => encodeURIComponent(l))
      .join("%0D%0A");

    window.location.href = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${body}`;
    
    setIsSubmitting(false);
  };

  const InputWrapper = ({ children, label, name, required, error }) => (
    <div>
      <label htmlFor={name} className="block text-sm font-medium text-slate-900 mb-2">
        {label}
        {required && <span className="text-sgi-blue ml-1">*</span>}
      </label>
      {children}
      {touched[name] && error && (
        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );

  return (
    <section id="contacto" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-sgi-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-sgi-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-3">
            Contáctanos
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-sgi-blue to-slate-900 bg-clip-text text-transparent">
              ¿Listo para una evaluación sin costo?
            </span>
          </h2>
          <p className="text-lg text-slate-600">
            Envíanos tus datos y cuéntanos tu necesidad. Responderemos con una propuesta 
            técnica, tiempos estimados y cotización detallada.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Contact info cards */}
          <div className="space-y-4 sgi-appear" style={{ animationDelay: '0.1s' }}>
            {[
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                ),
                title: "Email",
                content: "luis.lopez.clemente51220@gmail.com",
                link: "mailto:luis.lopez.clemente51220@gmail.com"
              },
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                ),
                title: "Teléfono",
                content: "+51 999 999 999",
                link: "tel:+51999999999"
              },
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                ),
                title: "Ubicación",
                content: "Lima, Perú",
                link: null
              }
            ].map((item, idx) => (
              <div key={idx} className="sgi-card p-5 hover:shadow-lg transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0 h-12 w-12 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple flex items-center justify-center text-white shadow-lg">
                    {item.icon}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-medium text-slate-500 mb-1">{item.title}</h3>
                    {item.link ? (
                      <a 
                        href={item.link} 
                        className="text-sm font-semibold text-slate-900 hover:text-sgi-blue transition-colors break-words"
                      >
                        {item.content}
                      </a>
                    ) : (
                      <p className="text-sm font-semibold text-slate-900">{item.content}</p>
                    )}
                  </div>
                </div>
              </div>
            ))}

            {/* Hours */}
            <div className="sgi-glass border border-sgi-line/50 rounded-2xl p-5">
              <h3 className="font-semibold text-slate-900 mb-3 flex items-center gap-2">
                <svg className="h-5 w-5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Horario de atención
              </h3>
              <div className="space-y-2 text-sm text-slate-600">
                <div className="flex justify-between">
                  <span>Lunes - Viernes</span>
                  <span className="font-medium">8:00 - 18:00</span>
                </div>
                <div className="flex justify-between">
                  <span>Sábados</span>
                  <span className="font-medium">9:00 - 13:00</span>
                </div>
                <div className="flex justify-between text-slate-500">
                  <span>Domingos</span>
                  <span>Cerrado</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-2 sgi-card p-6 sm:p-8 sgi-appear"
            style={{ animationDelay: '0.2s' }}
          >
            {/* honeypot */}
            <input
              type="text"
              name="botField"
              value={form.botField}
              onChange={onChange}
              className="hidden"
              tabIndex={-1}
              autoComplete="off"
            />

            <div className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <InputWrapper
                  label="Empresa"
                  name="empresa"
                  required
                  error={!validations.empresa && "Ingresa el nombre de tu empresa"}
                >
                  <input
                    id="empresa"
                    name="empresa"
                    value={form.empresa}
                    onChange={onChange}
                    onBlur={() => onBlur('empresa')}
                    required
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
                      touched.empresa && !validations.empresa
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-sgi-line focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20'
                    }`}
                    placeholder="SGI Projects S.A.C."
                  />
                </InputWrapper>

                <InputWrapper
                  label="Contacto"
                  name="contacto"
                  required
                  error={!validations.contacto && "Ingresa tu nombre completo"}
                >
                  <input
                    id="contacto"
                    name="contacto"
                    value={form.contacto}
                    onChange={onChange}
                    onBlur={() => onBlur('contacto')}
                    required
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
                      touched.contacto && !validations.contacto
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-sgi-line focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20'
                    }`}
                    placeholder="Nombre y apellido"
                  />
                </InputWrapper>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <InputWrapper
                  label="Correo electrónico"
                  name="correo"
                  required
                  error={!validations.correo && "Ingresa un correo válido"}
                >
                  <input
                    id="correo"
                    type="email"
                    name="correo"
                    value={form.correo}
                    onChange={onChange}
                    onBlur={() => onBlur('correo')}
                    required
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
                      touched.correo && !validations.correo
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-sgi-line focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20'
                    }`}
                    placeholder="nombre@empresa.com"
                  />
                </InputWrapper>

                <InputWrapper
                  label="Teléfono"
                  name="telefono"
                  required
                  error={!validations.telefono && "Ingresa un teléfono válido"}
                >
                  <input
                    id="telefono"
                    type="tel"
                    name="telefono"
                    value={form.telefono}
                    onChange={onChange}
                    onBlur={() => onBlur('telefono')}
                    required
                    className={`w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 ${
                      touched.telefono && !validations.telefono
                        ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                        : 'border-sgi-line focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20'
                    }`}
                    placeholder="+51 999 999 999"
                  />
                </InputWrapper>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <InputWrapper label="Ciudad" name="ciudad">
                  <input
                    id="ciudad"
                    name="ciudad"
                    value={form.ciudad}
                    onChange={onChange}
                    className="w-full rounded-xl border border-sgi-line px-4 py-3 outline-none transition-all duration-300 focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20"
                    placeholder="Lima, Arequipa, Cusco..."
                  />
                </InputWrapper>

                <InputWrapper label="Servicio de interés" name="servicio" required>
                  <select
                    id="servicio"
                    name="servicio"
                    value={form.servicio}
                    onChange={onChange}
                    className="w-full rounded-xl border border-sgi-line px-4 py-3 outline-none transition-all duration-300 focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20"
                  >
                    <option>Fibra óptica (Planta externa)</option>
                    <option>Cableado estructurado</option>
                    <option>Enlaces dedicados</option>
                    <option>Wi-Fi empresarial</option>
                    <option>CCTV y seguridad</option>
                    <option>Soporte & logística</option>
                  </select>
                </InputWrapper>
              </div>

              <InputWrapper
                label="Mensaje"
                name="mensaje"
                required
                error={!validations.mensaje && "Describe brevemente tu proyecto (mínimo 10 caracteres)"}
              >
                <textarea
                  id="mensaje"
                  name="mensaje"
                  value={form.mensaje}
                  onChange={onChange}
                  onBlur={() => onBlur('mensaje')}
                  required
                  rows={5}
                  className={`w-full rounded-xl border px-4 py-3 outline-none transition-all duration-300 resize-none ${
                    touched.mensaje && !validations.mensaje
                      ? 'border-red-300 focus:border-red-500 focus:ring-2 focus:ring-red-200'
                      : 'border-sgi-line focus:border-sgi-blue focus:ring-2 focus:ring-sgi-blue/20'
                  }`}
                  placeholder="Cuéntanos el alcance: sedes, cantidad de puntos, fechas objetivo, necesidades específicas..."
                />
              </InputWrapper>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <p className="text-xs text-slate-500 leading-relaxed max-w-md">
                  Al enviar aceptas ser contactado por SGI Projects para coordinar la evaluación. 
                  Tus datos están protegidos según nuestra política de privacidad.
                </p>
                
                <button
                  type="submit"
                  disabled={!isValid || isSubmitting}
                  className={`flex-shrink-0 sgi-btn-primary w-full sm:w-auto ${
                    isSubmitting ? 'opacity-75 cursor-wait' : ''
                  } disabled:opacity-50 disabled:cursor-not-allowed`}
                  title={isValid ? "Enviar solicitud" : "Completa los campos obligatorios"}
                >
                  {isSubmitting ? (
                    <>
                      <svg className="animate-spin h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Enviando...
                    </>
                  ) : (
                    <>
                      Enviar solicitud
                      <svg className="h-5 w-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}