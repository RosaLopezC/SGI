import KpiCard from "../components/KpiCard";

export default function Kpis() {
  const kpis = [
    {
      label: "Uptime promedio",
      value: "99.7%",
      hint: "Últimos 90 días (enlaces monitoreados)",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: "Latencia media",
      value: "12 ms",
      hint: "Backbone urbano Lima",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    },
    {
      label: "Tiempo de atención",
      value: "< 4 h",
      hint: "Incidentes críticos Lima",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    {
      label: "Tickets resueltos",
      value: "1,200+",
      hint: "Mantenimientos y correctivos",
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      )
    }
  ];

  return (
    <section className="relative py-20 overflow-hidden">
      {/* Decorative elements */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-sgi-blue/5 rounded-full blur-3xl" />
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-sgi-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12 sgi-appear">
          <div>
            <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-2">
              Performance metrics
            </span>
            <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
              Indicadores de servicio
            </h2>
            <p className="mt-2 text-slate-600 max-w-2xl">
              Métricas reales de nuestros proyectos activos y soporte continuo.
            </p>
          </div>
          
          <a 
            href="#contacto" 
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium text-sgi-blue hover:text-sgi-purple transition-colors duration-300 group"
          >
            <span>Solicitar histórico de KPIs</span>
            <svg 
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </a>
        </div>

        {/* KPI Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {kpis.map((kpi, idx) => (
            <div 
              key={idx}
              className="sgi-appear"
              style={{ animationDelay: `${idx * 0.1}s` }}
            >
              <KpiCard {...kpi} />
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-10 sgi-appear" style={{ animationDelay: '0.5s' }}>
          <div className="sgi-glass border border-sgi-line/50 rounded-2xl p-6 text-center">
            <div className="flex items-center justify-center gap-2 text-sm text-slate-600">
              <svg className="h-5 w-5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>
                <strong className="text-sgi-blue">Monitoreo 24/7:</strong> Dashboards en tiempo real para clientes con SLA empresarial
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}