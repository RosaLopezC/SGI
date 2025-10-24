import { useState } from "react";

function QA({ q, a, index }) {
  const [open, setOpen] = useState(false);
  
  return (
    <div 
      className="sgi-card overflow-hidden transition-all duration-300 hover:shadow-lg"
      style={{ animationDelay: `${index * 0.05}s` }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 group"
        aria-expanded={open}
      >
        <span className="font-medium text-slate-900 group-hover:text-sgi-blue transition-colors pr-4">
          {q}
        </span>
        
        <div className={`flex-shrink-0 h-8 w-8 rounded-lg bg-sgi-blue/10 text-sgi-blue flex items-center justify-center transition-all duration-300 ${
          open ? 'rotate-180 bg-sgi-blue text-white' : 'group-hover:bg-sgi-blue group-hover:text-white'
        }`}>
          <svg 
            className="h-5 w-5 transition-transform duration-300" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </button>
      
      <div 
        className={`overflow-hidden transition-all duration-300 ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="px-6 pb-4 pt-0">
          <div className="pl-4 border-l-2 border-sgi-blue/30">
            <p className="text-slate-600 text-sm leading-relaxed">{a}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const faqs = [
    {
      q: "¿Realizan survey y memoria técnica antes de cotizar?",
      a: "Sí. Para proyectos medianos/grandes hacemos levantamiento básico y entregamos memoria técnica con alcance, materiales, supuestos y tiempos estimados."
    },
    {
      q: "¿Atienden proyectos en provincias?",
      a: "Sí. Coordinamos agenda y logística para provincias. Los tiempos dependen de disponibilidad de cuadrillas, stock de materiales y acceso a la zona."
    },
    {
      q: "¿Qué garantías ofrecen en los proyectos?",
      a: "Garantía por instalación, configuración y pruebas de certificación. Los equipos mantienen garantía del fabricante. Ofrecemos garantía extendida opcional."
    },
    {
      q: "¿Pueden trabajar con equipamiento del cliente?",
      a: "Sí, siempre que cumpla con las especificaciones técnicas necesarias y se encuentre operativo. También podemos suministrar equipos certificados."
    },
    {
      q: "¿Ofrecen mantenimiento preventivo?",
      a: "Sí. Programamos visitas periódicas con checklist, respaldos de configuración, limpieza, actualización y reporte detallado de hallazgos."
    },
    {
      q: "¿Cuál es el tiempo típico de respuesta ante incidentes?",
      a: "Para Lima Metropolitana: < 4 horas en incidentes críticos. Para provincias: coordinamos según zona y disponibilidad. Ofrecemos SLA personalizado según contrato."
    }
  ];

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-sgi-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-sgi-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-3">
            Preguntas frecuentes
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-sgi-blue to-slate-900 bg-clip-text text-transparent">
              Dudas comunes
            </span>
          </h2>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Si necesitas más detalle o tienes una consulta específica, 
            <a href="#contacto" className="text-sgi-blue hover:text-sgi-purple transition-colors font-medium"> escríbenos</a> y 
            te llamamos para darte toda la información.
          </p>
        </div>

        {/* FAQ List */}
        <div className="space-y-3 mb-12">
          {faqs.map((faq, i) => (
            <div key={i} className="sgi-appear">
              <QA {...faq} index={i} />
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="sgi-appear" style={{ animationDelay: '0.4s' }}>
          <div className="relative sgi-glass border border-sgi-line/50 rounded-2xl p-8 text-center overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-sgi-blue/5 via-transparent to-sgi-purple/5" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-gradient-to-br from-sgi-blue to-sgi-purple text-white mb-4 shadow-lg">
                <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              
              <h3 className="text-xl font-bold text-slate-900 mb-2">
                ¿Aún tienes preguntas?
              </h3>
              <p className="text-slate-600 mb-6 max-w-md mx-auto">
                Nuestro equipo está listo para ayudarte con cualquier consulta específica sobre tu proyecto.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="#contacto"
                  className="sgi-btn-primary"
                >
                  Contactar ahora
                </a>
                <a
                  href="tel:+51999999999"
                  className="sgi-btn-outline"
                >
                  <svg className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  Llamar
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}