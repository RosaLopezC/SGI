import Navbar from "./components/Navbar";
import Services from "./sections/Services";
import Security from "./sections/Security";
import Coverage from "./sections/Coverage";
import Kpis from "./sections/Kpis";
import Faq from "./sections/Faq";
import Contact from "./sections/Contact";
import Gallery from "./sections/Gallery";

export default function App() {
  return (
    <div className="min-h-dvh">
      <Navbar />

      {/* HERO SECTION - Diseño tecnológico mejorado */}
      <section className="relative overflow-hidden pt-20 pb-28 md:pt-28 md:pb-36">
        {/* Background effects */}
        <div aria-hidden className="absolute inset-0 -z-10">
          {/* Halos principales con blur más suave */}
          <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-gradient-to-br from-sgi-blue/30 to-sgi-cyan/20 blur-3xl sgi-blob" />
          <div 
            className="absolute -bottom-32 -right-32 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-sgi-purple/30 to-sgi-blue/20 blur-3xl sgi-blob-slow" 
            style={{ animationDelay: "2s" }} 
          />
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-80 w-80 rounded-full bg-gradient-to-br from-sgi-cyan/10 to-transparent blur-2xl sgi-blob" 
            style={{ animationDelay: "4s" }} 
          />
          
          {/* Líneas diagonales tecnológicas */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 h-full w-px bg-gradient-to-b from-transparent via-sgi-blue to-transparent" />
            <div className="absolute top-0 left-1/2 h-full w-px bg-gradient-to-b from-transparent via-sgi-purple to-transparent" />
            <div className="absolute top-0 left-3/4 h-full w-px bg-gradient-to-b from-transparent via-sgi-cyan to-transparent" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Content Column */}
            <div className="space-y-8 sgi-appear">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-sgi-line bg-white/80 backdrop-blur-sm px-4 py-2 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sgi-blue opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-sgi-blue"></span>
                </span>
                <span className="text-xs font-medium text-slate-600 tracking-wide uppercase">
                  Telecomunicaciones empresariales
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Conectividad{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-sgi-blue to-sgi-cyan bg-clip-text text-transparent">
                    estable
                  </span>
                  <span className="absolute bottom-2 left-0 right-0 h-3 bg-sgi-blue/20 -rotate-1"></span>
                </span>
                {" "}y{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-sgi-purple to-sgi-blue bg-clip-text text-transparent">
                    segura
                  </span>
                  <span className="absolute bottom-2 left-0 right-0 h-3 bg-sgi-purple/20 rotate-1"></span>
                </span>
                {" "}para tu operación.
              </h1>

              {/* Description */}
              <p className="text-lg text-slate-600 leading-relaxed max-w-2xl">
                Redes de fibra óptica, cableado estructurado, enlaces dedicados y Wi-Fi 
                empresarial con buenas prácticas y documentación profesional.
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contacto"
                  className="group sgi-btn-primary"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Solicitar evaluación
                    <svg 
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
                
                <a
                  href="#servicios"
                  className="sgi-btn-outline"
                >
                  Ver servicios
                </a>
              </div>

              {/* Features badges */}
              <div className="flex flex-wrap gap-3 pt-4">
                <span className="sgi-badge">
                  <svg className="h-4 w-4 mr-1.5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  Estándares IEEE/ISO
                </span>
                <span className="sgi-badge">
                  <svg className="h-4 w-4 mr-1.5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Hardening & Seguridad
                </span>
                <span className="sgi-badge">
                  <svg className="h-4 w-4 mr-1.5 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                  Documentación completa
                </span>
              </div>
            </div>

            {/* Visual Column - Dashboard mockup */}
            <div className="relative sgi-appear-right" style={{ animationDelay: ".15s" }}>
              {/* Floating elements */}
              <div className="absolute -top-6 -right-6 h-24 w-24 rounded-2xl bg-gradient-to-br from-sgi-blue/20 to-sgi-purple/20 blur-2xl sgi-blob" />
              <div className="absolute -bottom-6 -left-6 h-32 w-32 rounded-2xl bg-gradient-to-br from-sgi-cyan/20 to-sgi-blue/20 blur-2xl sgi-blob-slow" />
              
              {/* Main card */}
              <div className="relative sgi-glass border-2 border-white/40 p-6 rounded-3xl shadow-2xl">
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-3 w-3 rounded-full bg-red-400"></div>
                    <div className="h-3 w-3 rounded-full bg-yellow-400"></div>
                    <div className="h-3 w-3 rounded-full bg-green-400"></div>
                  </div>
                  <div className="text-xs font-mono text-slate-500">network-monitor.sgi</div>
                </div>

                {/* Dashboard visual */}
                <div className="space-y-4">
                  {/* Status bar */}
                  <div className="h-48 rounded-2xl bg-gradient-to-br from-sgi-blue via-sgi-purple to-sgi-cyan opacity-90 relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjEiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIgLz48L3N2Zz4=')] opacity-30"></div>
                    
                    {/* Animated line chart */}
                    <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-between px-4 pb-4">
                      {[40, 65, 55, 80, 70, 85, 75, 90].map((height, i) => (
                        <div 
                          key={i}
                          className="w-8 bg-white/30 backdrop-blur-sm rounded-t-lg transition-all duration-500 hover:bg-white/50"
                          style={{ 
                            height: `${height}%`,
                            animationDelay: `${i * 0.1}s`
                          }}
                        />
                      ))}
                    </div>

                    {/* Floating metric */}
                    <div className="absolute top-4 right-4 sgi-glass border border-white/40 px-4 py-2 rounded-xl backdrop-blur-xl">
                      <div className="text-white text-xs font-medium">Uptime</div>
                      <div className="text-white text-2xl font-bold">99.7%</div>
                    </div>
                  </div>

                  {/* Metric cards */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Latencia", value: "12ms", color: "from-sgi-blue to-sgi-cyan" },
                      { label: "Ancho", value: "1Gb", color: "from-sgi-purple to-sgi-blue" },
                      { label: "Nodos", value: "48", color: "from-sgi-cyan to-sgi-blue" }
                    ].map((metric, i) => (
                      <div 
                        key={i}
                        className="sgi-card p-3 sgi-hover-lift"
                        style={{ animationDelay: `${(i + 2) * 0.1}s` }}
                      >
                        <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${metric.color} mb-2`}></div>
                        <div className="text-xs text-slate-600">{metric.label}</div>
                        <div className="text-lg font-bold text-slate-900">{metric.value}</div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="mt-4 text-xs text-slate-500 text-center">
                  Dashboard de monitoreo en tiempo real
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* KPIs Section */}
      <Kpis />

      {/* Services Section con overlay */}
      <div className="relative">
        <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-64 bg-gradient-to-b from-sgi-blue/5 via-transparent to-transparent" />
        <Services />
      </div>

      {/* Security Section con fondo especial */}
      <section className="relative">
        <div aria-hidden className="absolute inset-0 -z-10">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-slate-50" />
          <div className="absolute top-1/2 left-1/4 h-96 w-96 rounded-full bg-sgi-purple/5 blur-3xl" />
          <div className="absolute bottom-0 right-1/4 h-96 w-96 rounded-full bg-sgi-blue/5 blur-3xl" />
        </div>
        <Security />
      </section>

  <Gallery />
  <Coverage />
  <Faq />
  <Contact />

      {/* Footer mejorado */}
      <footer className="relative border-t border-sgi-line bg-gradient-to-b from-white to-slate-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple flex items-center justify-center">
                  <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-lg">SGI PROJECTS</div>
                  <div className="text-xs text-slate-500">Tech Solutions</div>
                </div>
              </div>
              <p className="text-sm text-slate-600">
                Soluciones integrales de telecomunicaciones para empresas en todo el Perú.
              </p>
            </div>

            {/* Quick links */}
            <div>
              <h3 className="font-semibold mb-4">Enlaces rápidos</h3>
              <ul className="space-y-2 text-sm">
                <li><a href="#servicios" className="text-slate-600 hover:text-sgi-blue transition-colors">Servicios</a></li>
                <li><a href="#seguridad" className="text-slate-600 hover:text-sgi-blue transition-colors">Seguridad</a></li>
                <li><a href="#cobertura" className="text-slate-600 hover:text-sgi-blue transition-colors">Cobertura</a></li>
                <li><a href="#contacto" className="text-slate-600 hover:text-sgi-blue transition-colors">Contacto</a></li>
              </ul>
            </div>

            {/* Contact info */}
            <div>
              <h3 className="font-semibold mb-4">Contacto</h3>
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  luis.lopez.clemente51220@gmail.com
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  +51 999 999 999
                </li>
                <li className="flex items-center gap-2">
                  <svg className="h-4 w-4 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  Lima, Perú
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-sgi-line pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-sm text-slate-500">
              © {new Date().getFullYear()} SGI PROJECTS. Todos los derechos reservados.
            </div>
            <div className="flex items-center gap-4 text-sm text-slate-500">
              <a href="#" className="hover:text-sgi-blue transition-colors">Términos</a>
              <span>·</span>
              <a href="#" className="hover:text-sgi-blue transition-colors">Privacidad</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}