import ServiceCard from "../components/ServiceCard";

// Iconos SVG mejorados
const IconFiber = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M4 12h10M14 12l4-4m-4 4 4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="4" cy="12" r="1.5" fill="white"/>
  </svg>
);

const IconCable = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M5 8h7a4 4 0 1 1 0 8H5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 8v8" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IconLink = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M10.5 13.5 13 11m-8 6a4.5 4.5 0 0 1 0-9h3M16 16h3a4.5 4.5 0 0 0 0-9h-3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconWifi = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M4 8a12 12 0 0 1 16 0M7 11a8 8 0 0 1 10 0M10 14a4 4 0 0 1 4 0M12 19h.01" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconCctv = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M4 10h11l4 3-4 3H4z" stroke="white" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M8 16v3m10-6v5" stroke="white" strokeWidth="2" strokeLinecap="round"/>
  </svg>
);

const IconSupport = (
  <svg viewBox="0 0 24 24" width="20" height="20" fill="none">
    <path d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

export default function Services() {
  const services = [
    {
      icon: IconFiber,
      title: "Fibra óptica (Planta externa)",
      desc: "Tendido aéreo/subterráneo, empalmes y fusiones monomodo y multimodo con certificación.",
      bullets: [
        "FTTH, Híbrida, HFC, SM / MM",
        "ODF, mufas y gabinetes",
        "Pruebas OTDR y power meter"
      ]
    },
    {
      icon: IconCable,
      title: "Cableado estructurado",
      desc: "Infraestructura de cobre y fibra en interiores con norma TIA/EIA 568.",
      bullets: [
        "Racks y patch panels Cat6/6A",
        "Canalización y etiquetado",
        "Certificación de puntos"
      ]
    },
    {
      icon: IconLink,
      title: "Enlaces dedicados",
      desc: "Enlaces punto a punto y backhaul con alta disponibilidad y monitoreo proactivo.",
      bullets: [
        "Diseño de radioenlace",
        "Planificación de espectro",
        "SLA y métricas de latencia"
      ]
    },
    {
      icon: IconWifi,
      title: "Wi-Fi empresarial",
      desc: "Cobertura, roaming y capacidad para oficinas, plantas industriales y campus.",
      bullets: [
        "Site survey y heatmaps",
        "VLANs y QoS por SSID",
        "Portal cautivo / invitados"
      ]
    },
    {
      icon: IconCctv,
      title: "CCTV y seguridad",
      desc: "Videovigilancia IP, NVR y analítica básica con segmentación segura.",
      bullets: [
        "Cámaras PoE / PTZ",
        "Grabación y retención",
        "Acceso remoto cifrado"
      ]
    },
    {
      icon: IconSupport,
      title: "Soporte & logística",
      desc: "Mantenimiento preventivo/correctivo y atención Lima—Provincias con SLA.",
      bullets: [
        "Tickets y tiempos de respuesta",
        "Inventario y repuestos",
        "Reportes de intervención"
      ]
    }
  ];

  return (
    <section id="servicios" className="relative py-24 overflow-hidden">
      {/* Background decoration */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-sgi-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-sgi-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-3">
            Servicios SGI Projects
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
              Implementación y mantenimiento de redes
            </span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Soluciones llave en mano para tu conectividad: desde el diseño hasta el soporte continuo con estándares empresariales.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="sgi-appear"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <ServiceCard {...service} />
            </div>
          ))}
        </div>

        {/* Trust banner */}
        <div className="mt-16 sgi-appear" style={{ animationDelay: '0.7s' }}>
          <div className="relative sgi-glass border border-sgi-line/50 rounded-2xl p-8 overflow-hidden">
            {/* Background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-sgi-blue/5 via-transparent to-sgi-purple/5" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-shrink-0">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900 mb-1">Buenas prácticas garantizadas</h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Diseño y memoria técnica, cálculo de materiales, etiquetado normalizado, 
                  pruebas de certificación y documentación completa de entrega en cada proyecto.
                </p>
              </div>

              <a
                href="#contacto"
                className="flex-shrink-0 sgi-btn-outline"
              >
                Solicitar evaluación
              </a>
            </div>
          </div>
        </div>

        {/* Additional info cards */}
        <div className="mt-10 grid md:grid-cols-3 gap-6">
          {[
            {
              icon: (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              ),
              title: "Documentación técnica",
              desc: "Planos, diagramas y manuales de operación"
            },
            {
              icon: (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" />
                </svg>
              ),
              title: "Garantía extendida",
              desc: "Hasta 12 meses en instalación y configuración"
            },
            {
              icon: (
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              title: "Soporte 24/7",
              desc: "Disponible para clientes con plan de mantenimiento"
            }
          ].map((item, idx) => (
            <div
              key={idx}
              className="sgi-card p-5 text-center sgi-appear"
              style={{ animationDelay: `${0.8 + idx * 0.1}s` }}
            >
              <div className="inline-flex items-center justify-center h-10 w-10 rounded-lg bg-sgi-blue/10 text-sgi-blue mb-3">
                {item.icon}
              </div>
              <h4 className="font-semibold text-slate-900 mb-1">{item.title}</h4>
              <p className="text-xs text-slate-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}