import React from "react";
import Carousel from "../components/Carousel";

// Galería de fotos para inspirar confianza
// Coloca tus imágenes en public/gallery/photo1.jpg, photo2.jpg, ...
const images = [
  { src: "/gallery/photo1.png", alt: "Proyecto 1" },
  { src: "/gallery/photo2.png", alt: "Proyecto 2" },
  { src: "/gallery/photo3.png", alt: "Proyecto 3" },
  { src: "/gallery/photo4.png", alt: "Equipo SGI" },
  { src: "/gallery/photo5.png", alt: "Instalación" },
  { src: "/gallery/photo6.png", alt: "Soporte técnico" },
  { src: "/gallery/photo7.png", alt: "Cableado profesional" },
];

export default function Gallery() {
  return (
    <section id="galeria" className="relative py-20 bg-white/80">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 sgi-appear">
          <h2 className="text-3xl font-bold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent mb-2">
            Nuestra Experiencia
          </h2>
          <p className="text-slate-600 text-base">
            Proyectos, instalaciones y equipo en acción. Confía en nuestra trayectoria.
          </p>
        </div>
        {/* Carousel for mobile/tablet, grid for desktop */}
        <div className="block lg:hidden mb-8">
          <Carousel images={images} />
        </div>
        <div className="hidden lg:grid grid-cols-3 gap-4 mb-2">
          {images.map((img, i) => (
            <img
              key={i}
              src={img.src}
              alt={img.alt}
              className="rounded-xl object-cover h-40 w-full shadow-md hover:scale-105 transition-transform duration-300 bg-slate-100"
              loading="lazy"
              draggable="false"
            />
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-2 text-center">
          Experiencia real en campo, instalaciones y soporte profesional.
        </p>
      </div>
    </section>
  );
}
