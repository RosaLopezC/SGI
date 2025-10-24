function Badge({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-sgi-line/60 bg-white/80 backdrop-blur-sm px-3 py-1.5 text-xs font-medium text-slate-700 transition-all duration-300 hover:border-sgi-blue hover:bg-sgi-blue/5 hover:scale-105">
      {children}
    </span>
  );
}

function Item({ title, desc, bullets = [], icon }) {
  return (
    <div className="group relative sgi-card p-6 overflow-hidden">
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-sgi-purple/5 via-transparent to-sgi-blue/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10">
        {/* Icon header */}
        <div className="flex items-start gap-4 mb-4">
          {icon && (
            <div className="flex-shrink-0">
              <div className="h-10 w-10 rounded-lg bg-gradient-to-br from-sgi-purple to-sgi-blue flex items-center justify-center text-white shadow-lg group-hover:shadow-sgi group-hover:scale-110 transition-all duration-300">
                {icon}
              </div>
            </div>
          )}
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-slate-900 group-hover:text-sgi-purple transition-colors duration-300">
              {title}
            </h3>
          </div>
        </div>

        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {desc}
        </p>

        {bullets.length > 0 && (
          <ul className="space-y-2.5">
            {bullets.map((b, i) => (
              <li key={i} className="flex gap-3 text-sm text-slate-700 group/item">
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sgi-purple to-sgi-blue shrink-0 group-hover/item:scale-150 transition-transform duration-300" />
                <span className="group-hover/item:translate-x-1 transition-transform duration-300">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-sgi-purple/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}

export default function Security() {
  const securityItems = [
    {
      title: "Segmentación y VLANs",
      desc: "Aislamiento lógico por áreas/servicios para contener incidentes y optimizar tráfico.",
      bullets: ["VLAN por rol/área", "Enrutamiento inter-VLAN controlado", "ACLs y etiquetado"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
        </svg>
      )
    },
    {
      title: "Firewall / UTM",
      desc: "Control perimetral con políticas explícitas, NAT y servicios de inspección profunda.",
      bullets: ["Reglas por zonas", "IPS/IDP básico", "Geo/IP blocking opcional"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      )
    },
    {
      title: "Hardening de equipos",
      desc: "Endurecimiento inicial y checklist de seguridad aplicado en cada entrega.",
      bullets: ["Cambio credenciales por defecto", "Servicios mínimos", "Actualizaciones y backups"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
        </svg>
      )
    },
    {
      title: "Monitoreo y alertas",
      desc: "Visibilidad de disponibilidad y rendimiento para accionar antes de la falla.",
      bullets: ["KPIs (uptime, latencia, pérdida)", "Alertas por umbral", "Reportes mensuales"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    },
    {
      title: "Respaldo y continuidad",
      desc: "Plan de respaldo y recuperación para reducir MTTR y proteger la operación.",
      bullets: ["Backups programados", "Restores de prueba", "DR básico (RTO/RPO)"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
        </svg>
      )
    },
    {
      title: "Auditoría y documentación",
      desc: "Entregables claros para operación, mantenimiento y cumplimiento normativo.",
      bullets: ["Mapas lógicos/físicos", "Memoria técnica", "Inventario y etiquetado"],
      icon: (
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      )
    }
  ];

  return (
    <section id="seguridad" className="relative py-24 overflow-hidden">
      {/* Background effects */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
        <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-sgi-purple/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-sgi-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="max-w-4xl mb-12 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-purple tracking-wider uppercase mb-3">
            Seguridad & mejores prácticas
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-sgi-purple to-slate-900 bg-clip-text text-transparent">
              Segmentación, control perimetral y hardening
            </span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed mb-6">
            Reducimos superficie de ataque y mejoramos disponibilidad con políticas claras, 
            monitoreo continuo y principios de seguridad por diseño.
          </p>
          
          {/* Badges */}
          <div className="flex flex-wrap gap-3">
            <Badge>IEEE / ISO</Badge>
            <Badge>Principio de mínimo privilegio</Badge>
            <Badge>SLA & métricas</Badge>
            <Badge>Zero Trust ready</Badge>
          </div>
        </div>

        {/* CTA Button - Mobile */}
        <div className="mb-10 md:hidden sgi-appear" style={{ animationDelay: '0.2s' }}>
          <a
            href="#contacto"
            className="sgi-btn-primary w-full text-center"
          >
            Solicitar asesoría de seguridad
          </a>
        </div>

        {/* Grid de servicios */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
          {securityItems.map((item, idx) => (
            <div
              key={idx}
              className="sgi-appear"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <Item {...item} />
            </div>
          ))}
        </div>

        {/* Result banner */}
        <div className="sgi-appear" style={{ animationDelay: '0.7s' }}>
          <div className="relative sgi-glass border border-sgi-purple/20 rounded-2xl p-8 overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-sgi-purple/10 via-transparent to-sgi-blue/10" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center gap-6">
              <div className="flex-shrink-0">
                <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-sgi-purple to-sgi-blue flex items-center justify-center shadow-lg">
                  <svg className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                </div>
              </div>
              
              <div className="flex-1">
                <h3 className="text-xl font-bold text-slate-900 mb-2">Resultado medible</h3>
                <p className="text-slate-600 leading-relaxed">
                  Redes más seguras, mantenibles y con trazabilidad completa, sin sacrificar 
                  la experiencia del usuario ni la agilidad operativa.
                </p>
              </div>

              <a
                href="#contacto"
                className="hidden md:block flex-shrink-0 sgi-btn-primary"
              >
                Solicitar asesoría
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}