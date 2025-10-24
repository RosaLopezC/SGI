import React from "react";
import Carousel from "../components/Carousel";

// Galería de fotos de proyectos reales
// Coloca tus imágenes en public/gallery/photo1.png, photo2.png, ...
const images = [
  { src: "/gallery/photo1.png", alt: "Instalación de fibra óptica" },
  { src: "/gallery/photo2.png", alt: "Cableado estructurado" },
  { src: "/gallery/photo3.png", alt: "Rack de telecomunicaciones" },
  { src: "/gallery/photo4.png", alt: "Equipo técnico SGI" },
  { src: "/gallery/photo5.png", alt: "Proyecto de red empresarial" },
  { src: "/gallery/photo6.png", alt: "Soporte técnico en campo" },
  { src: "/gallery/photo7.png", alt: "Infraestructura certificada" },
  { src: "/gallery/photo8.png", alt: "Sistema de seguridad" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="relative py-24 overflow-hidden">
      {/* Background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-white via-slate-50 to-white" />
        <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-sgi-blue/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-sgi-purple/5 rounded-full blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sgi-appear">
          <span className="inline-block text-xs font-medium text-sgi-blue tracking-wider uppercase mb-3">
            Proyectos realizados
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-slate-900 via-sgi-blue to-slate-900 bg-clip-text text-transparent">
              Nuestra experiencia en campo
            </span>
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Proyectos de telecomunicaciones implementados con éxito. 
            Instalaciones certificadas, equipos profesionales y soporte continuo.
          </p>
        </div>

        {/* Carousel for mobile/tablet */}
        <div className="block lg:hidden mb-12 sgi-appear" style={{ animationDelay: '0.2s' }}>
          <Carousel images={images} />
        </div>

        {/* Grid for desktop */}
        <div className="hidden lg:grid grid-cols-4 gap-4 mb-12">
          {images.map((img, i) => (
            <div
              key={i}
              className="group relative overflow-hidden rounded-2xl sgi-card sgi-hover-lift cursor-pointer sgi-appear"
              style={{ 
                animationDelay: `${i * 0.1}s`,
                aspectRatio: '4/3'
              }}
            >
              {/* Image */}
              <img
                src={img.src}
                alt={img.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
                draggable="false"
              />
              
              {/* Overlay con gradiente */}
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="text-white text-sm font-medium">{img.alt}</p>
                </div>
              </div>

              {/* Icon de zoom */}
              <div className="absolute top-3 right-3 h-8 w-8 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <svg className="h-4 w-4 text-sgi-blue" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>

        {/* Stats cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {[
            {
              icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              value: "150+",
              label: "Proyectos completados",
              color: "from-sgi-blue to-sgi-cyan"
            },
            {
              icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              ),
              value: "50+",
              label: "Clientes satisfechos",
              color: "from-sgi-purple to-sgi-blue"
            },
            {
              icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              ),
              value: "1,200+",
              label: "Puntos certificados",
              color: "from-sgi-cyan to-sgi-blue"
            },
            {
              icon: (
                <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              ),
              value: "5+",
              label: "Años de experiencia",
              color: "from-sgi-blue to-sgi-purple"
            }
          ].map((stat, i) => (
            <div
              key={i}
              className="sgi-card p-6 text-center sgi-hover-lift sgi-appear"
              style={{ animationDelay: `${(i + 4) * 0.1}s` }}
            >
              <div className={`inline-flex h-12 w-12 rounded-xl bg-gradient-to-br ${stat.color} text-white mb-3 items-center justify-center shadow-lg`}>
                {stat.icon}
              </div>
              <div className={`text-3xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-1`}>
                {stat.value}
              </div>
              <div className="text-sm text-slate-600">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="sgi-appear" style={{ animationDelay: '0.8s' }}>
          <div className="relative sgi-glass border border-sgi-line/50 rounded-2xl p-8 text-center overflow-hidden">
            {/* Background decoration */}
            <div className="absolute inset-0 bg-gradient-to-r from-sgi-blue/5 via-transparent to-sgi-purple/5" />
            
            <div className="relative z-10">
              <div className="inline-flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-sgi-blue to-sgi-purple text-white mb-4 shadow-lg">
                <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              
              <h3 className="text-2xl font-bold text-slate-900 mb-2">
                ¿Listo para tu proyecto?
              </h3>
              <p className="text-slate-600 mb-6 max-w-2xl mx-auto">
                Trabajamos con las mejores prácticas del sector y equipos certificados. 
                Solicita una evaluación sin costo para tu proyecto.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <a
                  href="#contacto"
                  className="sgi-btn-primary"
                >
                  Solicitar evaluación
                </a>
                <a
                  href="#servicios"
                  className="sgi-btn-outline"
                >
                  Ver servicios
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Trust note */}
        <p className="text-xs text-slate-500 text-center mt-8">
          Todas las instalaciones incluyen certificación, documentación técnica y garantía.
        </p>
      </div>
    </section>
  );
}