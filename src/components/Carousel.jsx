import React, { useState, useEffect } from "react";

// Carousel component mejorado para galería
export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0);
  const [lightbox, setLightbox] = useState(false);
  const total = images.length;

  const prev = (e) => {
    e && e.stopPropagation();
    setCurrent((c) => (c - 1 + total) % total);
  };

  const next = (e) => {
    e && e.stopPropagation();
    setCurrent((c) => (c + 1) % total);
  };

  const openLightbox = () => setLightbox(true);
  
  const closeLightbox = (e) => {
    e && e.stopPropagation();
    setLightbox(false);
  };

  // Keyboard navigation
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox, current]);

  // Auto-play (opcional - comentado por defecto)
  // useEffect(() => {
  //   const interval = setInterval(next, 5000);
  //   return () => clearInterval(interval);
  // }, [current]);

  return (
    <div className="relative w-full max-w-3xl mx-auto">
      {/* Main carousel */}
      <div className="group relative overflow-hidden rounded-2xl sgi-card cursor-pointer" onClick={openLightbox}>
        <div className="relative aspect-video">
          <img
            src={images[current].src}
            alt={images[current].alt}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            draggable="false"
          />
          
          {/* Gradient overlay en hover */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-0 left-0 right-0 p-6">
              <p className="text-white font-medium mb-1">{images[current].alt}</p>
              <div className="flex items-center gap-2 text-white/80 text-sm">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                </svg>
                <span>Click para ampliar</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation buttons */}
      <button
        onClick={prev}
        className="absolute left-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-sgi-blue text-slate-700 hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center group/btn z-10"
        aria-label="Imagen anterior"
      >
        <svg className="h-5 w-5 transition-transform duration-300 group-hover/btn:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={next}
        className="absolute right-4 top-1/2 -translate-y-1/2 h-10 w-10 rounded-full bg-white/90 backdrop-blur-sm hover:bg-sgi-blue text-slate-700 hover:text-white shadow-lg transition-all duration-300 flex items-center justify-center group/btn z-10"
        aria-label="Imagen siguiente"
      >
        <svg className="h-5 w-5 transition-transform duration-300 group-hover/btn:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-6">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === current 
                ? 'w-8 bg-gradient-to-r from-sgi-blue to-sgi-purple' 
                : 'w-2 bg-slate-300 hover:bg-sgi-blue/50'
            }`}
            aria-label={`Ir a imagen ${i + 1}`}
          />
        ))}
      </div>

      {/* Counter */}
      <div className="text-center mt-3">
        <span className="text-sm text-slate-600 font-medium">
          {current + 1} / {total}
        </span>
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/90 backdrop-blur-md"
          onClick={closeLightbox}
          style={{ animation: 'fadeIn 0.2s ease-out' }}
        >
          {/* Close button */}
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 h-12 w-12 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 group/close z-50"
            aria-label="Cerrar lightbox"
          >
            <svg className="h-6 w-6 transition-transform duration-300 group-hover/close:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous button */}
          <button
            onClick={prev}
            className="absolute left-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 group/prev z-50"
            aria-label="Imagen anterior"
          >
            <svg className="h-7 w-7 transition-transform duration-300 group-hover/prev:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image container */}
          <div className="relative max-h-[85vh] max-w-[90vw]" onClick={e => e.stopPropagation()}>
            <img
              src={images[current].src}
              alt={images[current].alt}
              className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl object-contain"
              draggable="false"
              style={{ 
                animation: 'fadeIn 0.3s ease-out',
                background: 'linear-gradient(to bottom, #1e293b, #0f172a)'
              }}
            />
            
            {/* Image caption */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-2xl">
              <p className="text-white font-medium text-center">{images[current].alt}</p>
              <p className="text-white/60 text-sm text-center mt-1">
                {current + 1} de {total}
              </p>
            </div>
          </div>

          {/* Next button */}
          <button
            onClick={next}
            className="absolute right-6 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white flex items-center justify-center transition-all duration-300 group/next z-50"
            aria-label="Imagen siguiente"
          >
            <svg className="h-7 w-7 transition-transform duration-300 group-hover/next:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Keyboard hints */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-6 text-white/60 text-sm z-50">
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs">←</kbd>
              <span>Anterior</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs">→</kbd>
              <span>Siguiente</span>
            </div>
            <div className="flex items-center gap-2">
              <kbd className="px-2 py-1 bg-white/10 rounded text-xs">ESC</kbd>
              <span>Cerrar</span>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}