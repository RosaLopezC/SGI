export default function Coverage() {
  const zonas = [
    { 
      region: "Lima Metropolitana", 
      detalle: "SJL, Ate, San Borja, Surco, Miraflores, Callao",
      status: "Alta disponibilidad",
      color: "from-sgi-blue to-sgi-cyan"
    },
    { 
      region: "Lima Provincias", 
      detalle: "Cañete, Huaral, Huarochirí (según evaluación)",
      status: "Bajo programación",
      color: "from-sgi-purple to-sgi-blue"
    },
    { 
      region: "Costa Norte", 
      detalle: "Trujillo, Chiclayo, Piura (por proyecto)",
      status: "Bajo programación",
      color: "from-sgi-cyan to-sgi-blue"
    },
    { 
      region: "Sur", 
      detalle: "Arequipa, Cusco (por agenda y stock)",
      status: "Bajo programación",
      color: "from-sgi-blue to-sgi-purple"
    },
  ];

  return (
    <section id="cobertura" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-sgi-cyan/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-sgi-blue/10 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 sgi-appear">
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-medium text-sgi-cyan tracking-wider uppercase mb-3">
              Cobertura nacional
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-slate-900 via-sgi-blue to-slate-900 bg-clip-text text-transparent">
                Operamos en Lima y proyectos en regiones
              </span>
            </h2>
            <p className="text-lg text-slate-600 leading-relaxed">
              Coordinamos logística para obras y mantenimientos en provincias. 
              Validamos tiempos y disponibilidad de cuadrillas según zona.
            </p>
          </div>
          
          <a
            href="#contacto"
            className="hidden lg:inline-flex sgi-btn-primary"
          >
            Consultar mi zona
          </a>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-start">
          
          {/* Mapa visual mejorado */}
          <div className="sgi-appear" style={{ animationDelay: '0.2s' }}>
            <div className="relative sgi-card p-6">
              {/* Map container */}
              <div className="relative h-96 rounded-2xl bg-gradient-to-br from-sgi-cyan/20 via-sgi-blue/20 to-sgi-purple/20 overflow-hidden">
                
                {/* Grid overlay */}
                <div className="absolute inset-0 opacity-20">
                  <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')] opacity-30" />
                </div>

                {/* Peru outline shape (simplified) */}
                <svg 
                  className="absolute inset-0 w-full h-full p-10" 
                  viewBox="0 0 200 300" 
                  fill="none"
                >
                  <path 
                    d="M100 20 L120 50 L140 80 L150 120 L160 160 L155 200 L140 240 L120 270 L100 280 L80 270 L60 240 L45 200 L40 160 L50 120 L60 80 L80 50 Z" 
                    className="fill-sgi-blue/10 stroke-sgi-blue stroke-2"
                    strokeDasharray="5,5"
                  />
                </svg>

                {/* Location markers con animación */}
                <div className="absolute left-[45%] top-[45%] group/marker cursor-pointer">
                  <div className="relative">
                    <div className="absolute inset-0 h-4 w-4 rounded-full bg-sgi-blue animate-ping opacity-75" />
                    <div className="relative h-4 w-4 rounded-full bg-sgi-blue ring-4 ring-white shadow-lg" />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      Lima
                    </div>
                  </div>
                </div>

                <div className="absolute left-[40%] top-[25%] group/marker cursor-pointer">
                  <div className="relative">
                    <div className="relative h-3 w-3 rounded-full bg-sgi-purple ring-2 ring-white shadow-lg" />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      Trujillo
                    </div>
                  </div>
                </div>

                <div className="absolute left-[35%] top-[15%] group/marker cursor-pointer">
                  <div className="relative">
                    <div className="relative h-3 w-3 rounded-full bg-sgi-cyan ring-2 ring-white shadow-lg" />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      Piura
                    </div>
                  </div>
                </div>

                <div className="absolute left-[52%] top-[68%] group/marker cursor-pointer">
                  <div className="relative">
                    <div className="relative h-3 w-3 rounded-full bg-sgi-blue ring-2 ring-white shadow-lg" />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      Arequipa
                    </div>
                  </div>
                </div>

                <div className="absolute left-[58%] top-[52%] group/marker cursor-pointer">
                  <div className="relative">
                    <div className="relative h-3 w-3 rounded-full bg-sgi-purple ring-2 ring-white shadow-lg" />
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 whitespace-nowrap bg-slate-900 text-white text-xs px-2 py-1 rounded opacity-0 group-hover/marker:opacity-100 transition-opacity">
                      Cusco
                    </div>
                  </div>
                </div>

                {/* Legend */}
                <div className="absolute bottom-4 left-4 right-4 sgi-glass border border-white/40 rounded-xl p-3 backdrop-blur-xl">
                  <div className="flex items-center justify-between gap-4 text-xs">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-sgi-blue animate-pulse" />
                      <span className="text-slate-700">Alta disponibilidad</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-sgi-purple" />
                      <span className="text-slate-700">Bajo programación</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-slate-600 text-center">
                Visual referencial. Para proyectos fuera de Lima, coordinamos agenda y materiales.
              </p>
            </div>
          </div>

          {/* Lista de zonas */}
          <div className="space-y-4">
            {zonas.map((z, i) => (
              <div 
                key={i} 
                className="group sgi-card p-5 sgi-hover-lift sgi-appear"
                style={{ animationDelay: `${0.3 + i * 0.1}s` }}
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${z.color} ${i === 0 ? 'animate-pulse' : ''}`} />
                      <h3 className="font-semibold text-slate-900 group-hover:text-sgi-blue transition-colors">
                        {z.region}
                      </h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{z.detalle}</p>
                  </div>
                  
                  <span className={`flex-shrink-0 text-xs rounded-full px-3 py-1 font-medium ${
                    i === 0 
                      ? 'bg-green-100 text-green-700 border border-green-200' 
                      : 'bg-amber-100 text-amber-700 border border-amber-200'
                  }`}>
                    {z.status}
                  </span>
                </div>

                {/* Progress bar for availability */}
                {i === 0 && (
                  <div className="mt-3">
                    <div className="flex items-center justify-between text-xs text-slate-600 mb-1">
                      <span>Disponibilidad</span>
                      <span className="font-medium">Inmediata</span>
                    </div>
                    <div className="h-1.5 bg-slate-200 rounded-full overflow-hidden">
                      <div className="h-full w-full bg-gradient-to-r from-green-400 to-green-600 rounded-full" />
                    </div>
                  </div>
                )}
              </div>
            ))}

            {/* Info note */}
            <div className="sgi-glass border border-sgi-line/50 rounded-2xl p-5 sgi-appear" style={{ animationDelay: '0.7s' }}>
              <div className="flex gap-3">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div className="flex-1">
                  <p className="text-sm text-slate-600 leading-relaxed">
                    <span className="font-medium text-sgi-blue">Nota:</span> Zonas fuera de la lista se 
                    atienden previa evaluación técnica y coordinación de logística con anticipación.
                  </p>
                </div>
              </div>
            </div>

            {/* CTA Mobile */}
            <div className="lg:hidden">
              <a
                href="#contacto"
                className="sgi-btn-primary w-full text-center"
              >
                Consultar mi zona
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}