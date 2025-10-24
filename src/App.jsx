import Navbar from "./components/Navbar";
import Services from "./sections/Services";
import Security from "./sections/Security";
import Coverage from "./sections/Coverage";
import Kpis from "./sections/Kpis";
import Faq from "./sections/Faq";
import Contact from "./sections/Contact";
import Gallery from "./sections/Gallery";
import AboutUs from "./sections/AboutUs";

export default function App() {
  return (
    <div className="min-h-dvh">
      <Navbar />

      {/* HERO SECTION - Más colorido y llamativo */}
      <section className="relative overflow-hidden pt-20 pb-32 md:pt-28 md:pb-40 bg-gradient-to-br from-sgi-blue/10 via-sgi-purple/5 to-sgi-cyan/10">
        {/* Background effects mejorados */}
        <div aria-hidden className="absolute inset-0 -z-10">
          {/* Halos más intensos y coloridos */}
          <div className="absolute -top-32 -left-32 h-[600px] w-[600px] rounded-full bg-gradient-to-br from-sgi-blue/40 to-sgi-cyan/30 blur-3xl sgi-blob" />
          <div 
            className="absolute -bottom-32 -right-32 h-[700px] w-[700px] rounded-full bg-gradient-to-br from-sgi-purple/40 to-sgi-blue/30 blur-3xl sgi-blob-slow" 
            style={{ animationDelay: "2s" }} 
          />
          <div 
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[500px] rounded-full bg-gradient-to-br from-sgi-cyan/20 to-sgi-purple/20 blur-3xl sgi-blob" 
            style={{ animationDelay: "4s" }} 
          />
          
          {/* Red de conexiones más visible */}
          <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern id="network-pattern" x="0" y="0" width="100" height="100" patternUnits="userSpaceOnUse">
                <circle cx="50" cy="50" r="2.5" fill="#2563EB" opacity="0.5">
                  <animate attributeName="r" values="2;3;2" dur="3s" repeatCount="indefinite" />
                </circle>
                <line x1="50" y1="50" x2="100" y2="0" stroke="#2563EB" strokeWidth="1" opacity="0.3" />
                <line x1="50" y1="50" x2="100" y2="100" stroke="#6D28D9" strokeWidth="1" opacity="0.3" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#network-pattern)" />
          </svg>

          {/* Líneas decorativas diagonales más coloridas */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-1/4 h-full w-1 bg-gradient-to-b from-transparent via-sgi-blue to-transparent" />
            <div className="absolute top-0 left-1/2 h-full w-1 bg-gradient-to-b from-transparent via-sgi-purple to-transparent" />
            <div className="absolute top-0 left-3/4 h-full w-1 bg-gradient-to-b from-transparent via-sgi-cyan to-transparent" />
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            
            {/* Content Column */}
            <div className="space-y-8 sgi-appear">
              {/* Badge más colorido */}
              <div className="inline-flex items-center gap-2 rounded-full border-2 border-sgi-blue/30 bg-gradient-to-r from-sgi-blue/10 to-sgi-purple/10 backdrop-blur-sm px-5 py-2.5 shadow-lg">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sgi-cyan opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-gradient-to-r from-sgi-blue to-sgi-cyan"></span>
                </span>
                <span className="text-sm font-semibold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent tracking-wide uppercase">
                  Telecomunicaciones empresariales
                </span>
              </div>

              {/* Heading con más color */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight tracking-tight">
                Infraestructura de{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-sgi-blue via-sgi-cyan to-sgi-blue bg-clip-text text-transparent animate-gradient">
                    red
                  </span>
                  <span className="absolute bottom-2 left-0 right-0 h-4 bg-gradient-to-r from-sgi-blue/30 to-sgi-cyan/30 -rotate-1 blur-sm"></span>
                </span>
                {" "}que impulsa tu{" "}
                <span className="relative inline-block">
                  <span className="relative z-10 bg-gradient-to-r from-sgi-purple via-sgi-blue to-sgi-purple bg-clip-text text-transparent animate-gradient">
                    negocio
                  </span>
                  <span className="absolute bottom-2 left-0 right-0 h-4 bg-gradient-to-r from-sgi-purple/30 to-sgi-blue/30 rotate-1 blur-sm"></span>
                </span>
              </h1>

              {/* Description */}
              <p className="text-lg text-slate-700 leading-relaxed max-w-2xl">
                Diseño, implementación y soporte de redes empresariales en Perú. 
                Fibra óptica, cableado estructurado, Wi-Fi y seguridad perimetral 
                con certificación ISO y documentación técnica completa.
              </p>

              {/* CTA Buttons más llamativos */}
              <div className="flex flex-wrap gap-4">
                <a
                  href="#contacto"
                  className="group relative inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-sgi-blue via-sgi-purple to-sgi-cyan px-8 py-4 text-white font-semibold shadow-2xl transition-all duration-300 hover:scale-105 hover:shadow-sgi-glow overflow-hidden"
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-sgi-cyan via-sgi-blue to-sgi-purple opacity-0 group-hover:opacity-100 transition-opacity duration-500"></span>
                  <span className="relative z-10 flex items-center gap-2">
                    Evaluación gratuita
                    <svg 
                      className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" 
                      fill="none" 
                      viewBox="0 0 24 24" 
                      stroke="currentColor"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </a>
                
                <a
                  href="#servicios"
                  className="inline-flex items-center gap-2 rounded-xl border-2 border-sgi-blue bg-white px-8 py-4 font-semibold text-sgi-blue shadow-lg transition-all duration-300 hover:bg-sgi-blue hover:text-white hover:scale-105"
                >
                  Ver servicios
                </a>
              </div>

              {/* Features badges más coloridos */}
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  { 
                    icon: (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                      </svg>
                    ),
                    text: "Certificación IEEE/ISO",
                    gradient: "from-sgi-blue to-sgi-cyan"
                  },
                  { 
                    icon: (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                      </svg>
                    ),
                    text: "Seguridad empresarial",
                    gradient: "from-sgi-purple to-sgi-blue"
                  },
                  { 
                    icon: (
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    ),
                    text: "Documentación completa",
                    gradient: "from-sgi-cyan to-sgi-purple"
                  }
                ].map((badge, i) => (
                  <span 
                    key={i}
                    className={`inline-flex items-center gap-2 rounded-full border-2 border-white/40 bg-gradient-to-r ${badge.gradient} px-4 py-2 text-white font-medium shadow-lg backdrop-blur-sm transition-all duration-300 hover:scale-105 hover:shadow-xl`}
                  >
                    {badge.icon}
                    {badge.text}
                  </span>
                ))}
              </div>
            </div>

            {/* Visual Column - Card más colorida */}
            <div className="relative sgi-appear-right" style={{ animationDelay: ".15s" }}>
              {/* Elementos flotantes más visibles */}
              <div className="absolute -top-8 -right-8 h-32 w-32 rounded-3xl bg-gradient-to-br from-sgi-blue/40 to-sgi-purple/40 blur-2xl sgi-blob" />
              <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-3xl bg-gradient-to-br from-sgi-cyan/40 to-sgi-blue/40 blur-2xl sgi-blob-slow" />
              
              {/* Card principal con más color */}
              <div className="relative">
                <div className="rounded-3xl bg-gradient-to-br from-white via-sgi-blue/5 to-sgi-purple/5 p-8 shadow-2xl border-2 border-white/50 backdrop-blur-xl">
                  
                  {/* Header mejorado */}
                  <div className="flex items-center justify-between mb-6 p-4 rounded-2xl bg-gradient-to-r from-sgi-blue/10 to-sgi-purple/10">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple flex items-center justify-center shadow-lg sgi-glow">
                        <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                        </svg>
                      </div>
                      <div>
                        <div className="text-base font-bold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent">Infraestructura</div>
                        <div className="text-sm text-slate-600 font-medium">Red corporativa</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-green-500 to-emerald-600 shadow-lg">
                      <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                      </span>
                      <span className="text-xs font-bold text-white">Online</span>
                    </div>
                  </div>

                  {/* Diagrama con fondo más colorido */}
                  <div className="relative rounded-2xl p-6 mb-4 bg-gradient-to-br from-sgi-blue/5 via-sgi-purple/5 to-sgi-cyan/5 border-2 border-sgi-blue/20">
                    
                    {/* Core Router con más efectos */}
                    <div className="flex justify-center mb-8">
                      <div className="relative">
                        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sgi-blue to-sgi-purple blur-xl opacity-60 animate-pulse"></div>
                        <div className="relative h-20 w-20 rounded-2xl bg-gradient-to-br from-sgi-blue via-sgi-purple to-sgi-cyan flex items-center justify-center shadow-2xl">
                          <svg className="h-10 w-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                          </svg>
                        </div>
                        <div className="absolute -top-7 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-gradient-to-r from-sgi-blue to-sgi-purple text-white text-xs font-bold whitespace-nowrap shadow-lg">
                          Core Router
                        </div>
                      </div>
                    </div>

                    {/* Líneas animadas más coloridas */}
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 1 }}>
                      <line x1="50%" y1="30%" x2="20%" y2="70%" stroke="url(#gradient1)" strokeWidth="3" strokeDasharray="6,6" opacity="0.6">
                        <animate attributeName="stroke-dashoffset" from="12" to="0" dur="1s" repeatCount="indefinite" />
                      </line>
                      <line x1="50%" y1="30%" x2="50%" y2="70%" stroke="url(#gradient2)" strokeWidth="3" strokeDasharray="6,6" opacity="0.6">
                        <animate attributeName="stroke-dashoffset" from="12" to="0" dur="1s" repeatCount="indefinite" />
                      </line>
                      <line x1="50%" y1="30%" x2="80%" y2="70%" stroke="url(#gradient3)" strokeWidth="3" strokeDasharray="6,6" opacity="0.6">
                        <animate attributeName="stroke-dashoffset" from="12" to="0" dur="1s" repeatCount="indefinite" />
                      </line>
                      <defs>
                        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#2563EB" />
                          <stop offset="100%" stopColor="#06B6D4" />
                        </linearGradient>
                        <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#6D28D9" />
                          <stop offset="100%" stopColor="#2563EB" />
                        </linearGradient>
                        <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#06B6D4" />
                          <stop offset="100%" stopColor="#6D28D9" />
                        </linearGradient>
                      </defs>
                    </svg>

                    {/* Nodos con más color */}
                    <div className="grid grid-cols-3 gap-6 relative" style={{ zIndex: 2 }}>
                      {[
                        { icon: (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                          </svg>
                        ), label: "Switch", gradient: "from-sgi-blue to-sgi-cyan" },
                        { icon: (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" />
                          </svg>
                        ), label: "Wi-Fi", gradient: "from-sgi-purple to-sgi-blue" },
                        { icon: (
                          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                          </svg>
                        ), label: "Firewall", gradient: "from-sgi-cyan to-sgi-purple" }
                      ].map((node, i) => (
                        <div key={i} className="flex flex-col items-center">
                          <div className={`h-14 w-14 rounded-xl bg-gradient-to-br ${node.gradient} border-2 border-white/50 flex items-center justify-center shadow-xl hover:scale-110 transition-all duration-300 text-white`}>
                            {node.icon}
                          </div>
                          <span className="text-xs text-slate-700 mt-2 font-semibold">{node.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Métricas más coloridas */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Ancho", value: "1Gbps", gradient: "from-sgi-blue to-sgi-cyan", icon: "📊" },
                      { label: "Latencia", value: "8ms", gradient: "from-sgi-purple to-sgi-blue", icon: "⚡" },
                      { label: "Uptime", value: "99.9%", gradient: "from-green-500 to-emerald-600", icon: "✓" }
                    ].map((metric, i) => (
                      <div 
                        key={i}
                        className={`rounded-xl bg-gradient-to-br ${metric.gradient} p-4 text-center shadow-lg hover:scale-105 transition-all duration-300`}
                      >
                        <div className="text-2xl mb-1">{metric.icon}</div>
                        <div className="text-xs text-white/80 font-medium mb-1">{metric.label}</div>
                        <div className="text-lg font-bold text-white">{metric.value}</div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 text-center px-4 py-2 rounded-xl bg-gradient-to-r from-sgi-blue/10 to-sgi-purple/10">
                    <p className="text-xs font-semibold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent">
                      Infraestructura empresarial con monitoreo 24/7
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ORDEN DE SECCIONES ACTUALIZADO */}
      <AboutUs />
      <Kpis />
      <div className="relative bg-gradient-to-b from-sgi-blue/5 via-white to-sgi-purple/5">
        <Services />
      </div>
      <section className="relative bg-gradient-to-br from-sgi-purple/5 via-white to-sgi-blue/5">
        <Security />
      </section>
      <div className="relative bg-gradient-to-b from-white via-sgi-cyan/5 to-white">
        <Gallery />
      </div>
      <Coverage />
      <div className="relative bg-gradient-to-b from-white via-sgi-blue/5 to-white">
        <Faq />
      </div>
      <Contact />

      {/* Footer más colorido */}
      <footer className="relative border-t-2 border-sgi-blue/20 bg-gradient-to-br from-slate-900 via-sgi-night to-slate-900">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS1vcGFjaXR5PSIwLjAzIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiIC8+PC9zdmc+')] opacity-50" />
        
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid md:grid-cols-3 gap-12 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple flex items-center justify-center shadow-lg">
                  <svg className="h-7 w-7 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <div className="font-bold text-xl bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent">SGI PROJECTS</div>
                  <div className="text-sm text-slate-400">Tech Solutions</div>
                </div>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed">
                Soluciones integrales de telecomunicaciones para empresas en Perú. 
                Expertos en fibra óptica, redes y seguridad.
              </p>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4 text-lg">Enlaces</h3>
              <ul className="space-y-3">
                {["Servicios", "Seguridad", "Galería", "Cobertura", "Contacto"].map((link, i) => (
                  <li key={i}>
                    <a href={`#${link.toLowerCase()}`} className="text-slate-300 hover:text-sgi-cyan transition-colors flex items-center gap-2 group">
                      <span className="h-1 w-1 rounded-full bg-sgi-blue group-hover:bg-sgi-cyan transition-colors"></span>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-bold text-white mb-4 text-lg">Contacto</h3>
              <ul className="space-y-3 text-sm text-slate-300">
                {[
                  { icon: "📧", text: "contacto@sgiprojects.com" },
                  { icon: "📱", text: "+51 999 999 999" },
                  { icon: "📍", text: "Lima, Perú" }
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="text-xl">{item.icon}</span>
                    <span>{item.text}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-700 pt-8 text-center">
            <p className="text-sm text-slate-400">
              © {new Date().getFullYear()} SGI PROJECTS. Todos los derechos reservados.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}