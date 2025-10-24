import React from "react";

export default function AboutUs() {
  return (
    <section id="quienes-somos" className="relative py-24 overflow-hidden bg-gradient-to-br from-white via-sgi-blue/5 to-sgi-purple/5">
      {/* Background decoration */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sgi-blue/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-sgi-purple/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-3">
            Sobre nosotros
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-sgi-blue to-slate-900 bg-clip-text text-transparent">
              Quiénes Somos
            </span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Somos una empresa peruana especializada en soluciones integrales de telecomunicaciones 
            con más de 10 años de experiencia en el sector empresarial.
          </p>
        </div>

        {/* Misión y Visión */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="sgi-card p-8 sgi-hover-lift sgi-appear" style={{ animationDelay: '0.1s' }}>
            <div className="inline-flex h-14 w-14 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-cyan items-center justify-center mb-6 shadow-lg">
              <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Nuestra Misión</h3>
            <p className="text-slate-600 leading-relaxed">
              Proveer soluciones tecnológicas de telecomunicaciones de alta calidad que impulsen 
              el crecimiento y la eficiencia operativa de nuestros clientes, mediante infraestructuras 
              certificadas, soporte especializado y compromiso con la excelencia.
            </p>
          </div>

          <div className="sgi-card p-8 sgi-hover-lift sgi-appear" style={{ animationDelay: '0.2s' }}>
            <div className="inline-flex h-14 w-14 rounded-xl bg-gradient-to-br from-sgi-purple to-sgi-blue items-center justify-center mb-6 shadow-lg">
              <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Nuestra Visión</h3>
            <p className="text-slate-600 leading-relaxed">
              Ser reconocidos como la empresa líder en telecomunicaciones empresariales en Perú, 
              destacando por nuestra innovación tecnológica, calidad de servicio y capacidad de 
              adaptación a las necesidades cambiantes del mercado.
            </p>
          </div>
        </div>

        {/* Valores */}
        <div className="sgi-appear" style={{ animationDelay: '0.3s' }}>
          <div className="text-center mb-12">
            <h3 className="text-2xl md:text-3xl font-bold text-slate-900 mb-3">Nuestros Valores</h3>
            <p className="text-slate-600">Los principios que guían nuestro trabajo diario</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                ),
                title: "Calidad",
                description: "Certificaciones internacionales y estándares de excelencia en cada proyecto",
                gradient: "from-sgi-blue to-sgi-cyan"
              },
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                ),
                title: "Compromiso",
                description: "Cumplimos nuestras promesas con responsabilidad y dedicación",
                gradient: "from-sgi-purple to-sgi-blue"
              },
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                  </svg>
                ),
                title: "Innovación",
                description: "Adoptamos las últimas tecnologías para soluciones efectivas",
                gradient: "from-sgi-cyan to-sgi-blue"
              },
              {
                icon: (
                  <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                ),
                title: "Seguridad",
                description: "Protección de datos y cumplimiento normativo garantizados",
                gradient: "from-sgi-blue to-sgi-purple"
              }
            ].map((value, i) => (
              <div
                key={i}
                className="sgi-card p-6 text-center sgi-hover-lift"
                style={{ animationDelay: `${(i + 4) * 0.1}s` }}
              >
                <div className={`inline-flex h-12 w-12 rounded-xl bg-gradient-to-br ${value.gradient} text-white mb-4 items-center justify-center shadow-lg`}>
                  {value.icon}
                </div>
                <h4 className="text-lg font-bold text-slate-900 mb-2">{value.title}</h4>
                <p className="text-sm text-slate-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="mt-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sgi-appear" style={{ animationDelay: '0.7s' }}>
          {[
            { number: "5+", label: "Años de experiencia" },
            { number: "150+", label: "Proyectos completados" },
            { number: "50+", label: "Clientes satisfechos" },
            { number: "99.9%", label: "Uptime garantizado" }
          ].map((stat, i) => (
            <div key={i} className="text-center p-6 rounded-2xl bg-gradient-to-br from-sgi-blue/5 to-sgi-purple/5 border border-sgi-line">
              <div className="text-4xl font-bold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}