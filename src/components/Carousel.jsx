import React, { useState } from "react";

// Carousel component for gallery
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

  // Close on ESC
  React.useEffect(() => {
    if (!lightbox) return;
    const onKey = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line
  }, [lightbox]);

  return (
    <div className="relative w-full max-w-2xl mx-auto">
      <div className="overflow-hidden rounded-2xl shadow-lg cursor-pointer" onClick={openLightbox} title="Ampliar imagen">
        <img
          src={images[current].src}
          alt={images[current].alt}
          className="w-full h-64 object-cover transition-all duration-500"
          draggable="false"
        />
      </div>
      {/* Controls */}
      <button
        onClick={prev}
        className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-sgi-blue/80 text-sgi-blue hover:text-white rounded-full p-2 shadow transition-colors"
        aria-label="Anterior"
        style={{ zIndex: 2 }}
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
      </button>
      <button
        onClick={next}
        className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 hover:bg-sgi-blue/80 text-sgi-blue hover:text-white rounded-full p-2 shadow transition-colors"
        aria-label="Siguiente"
        style={{ zIndex: 2 }}
      >
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
      </button>
      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`h-2 w-2 rounded-full ${i === current ? 'bg-sgi-blue' : 'bg-sgi-blue/30'} transition-colors`}
            aria-label={`Ir a la foto ${i + 1}`}
          />
        ))}
      </div>

      {/* Lightbox modal */}
      {lightbox && (
        <div
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-sm animate-fadein"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-8 text-white bg-sgi-blue/80 hover:bg-sgi-blue rounded-full p-2 shadow-lg"
            aria-label="Cerrar"
            style={{ zIndex: 2 }}
          >
            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
          <button
            onClick={prev}
            className="absolute left-8 top-1/2 -translate-y-1/2 text-white bg-sgi-blue/80 hover:bg-sgi-blue rounded-full p-3 shadow-lg"
            aria-label="Anterior"
            style={{ zIndex: 2 }}
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <img
            src={images[current].src}
            alt={images[current].alt}
            className="max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl border-4 border-white object-contain animate-fadein"
            draggable="false"
            onClick={e => e.stopPropagation()}
            style={{ background: '#f8fafc' }}
          />
          <button
            onClick={next}
            className="absolute right-8 top-1/2 -translate-y-1/2 text-white bg-sgi-blue/80 hover:bg-sgi-blue rounded-full p-3 shadow-lg"
            aria-label="Siguiente"
            style={{ zIndex: 2 }}
          >
            <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </div>
  );
}
