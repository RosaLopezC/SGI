import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b ${
        scrolled ? "bg-white/85 backdrop-blur shadow-[0_6px_20px_rgba(0,0,0,0.06)]" : "bg-white/70 backdrop-blur"
      } ${scrolled ? "border-transparent" : "border-sgi-line"}`}
    >
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between">
        {/* Logo más grande y sin sombra */}
        <div className="flex items-center">
          <img src="/logo.png" alt="SGI PROJECTS" className="h-12 w-auto" />
        </div>

        {/* Desktop */}
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <a href="#quienes-somos" className="hover:text-sgi-blue sgi-hover">Quiénes Somos</a>
          <a href="#servicios" className="hover:text-sgi-blue sgi-hover">Servicios</a>
          <a href="#seguridad" className="hover:text-sgi-blue sgi-hover">Seguridad</a>
          <a href="#galeria" className="hover:text-sgi-blue sgi-hover">Galería</a>
          <a href="#cobertura" className="hover:text-sgi-blue sgi-hover">Cobertura</a>
          <a href="#contacto" className="hover:text-sgi-blue sgi-hover">Contacto</a>
          <a
            href="#contacto"
            className="inline-flex items-center rounded-lg bg-gradient-to-r from-sgi-blue to-sgi-purple px-4 py-2 text-white shadow-[var(--shadow-sgi)] sgi-hover hover:scale-[1.02]"
          >
            Cotizar
          </a>
        </nav>

        {/* Mobile */}
        <button
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-sgi-line sgi-hover active:scale-95"
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
            <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden border-t border-sgi-line bg-white/95 backdrop-blur">
          <div className="mx-auto max-w-6xl px-4 py-3 grid gap-2 text-sm">
            <a onClick={() => setOpen(false)} href="#quienes-somos" className="py-1 hover:text-sgi-blue sgi-hover">Quiénes Somos</a>
            <a onClick={() => setOpen(false)} href="#servicios" className="py-1 hover:text-sgi-blue sgi-hover">Servicios</a>
            <a onClick={() => setOpen(false)} href="#seguridad" className="py-1 hover:text-sgi-blue sgi-hover">Seguridad</a>
            <a onClick={() => setOpen(false)} href="#galeria" className="py-1 hover:text-sgi-blue sgi-hover">Galería</a>
            <a onClick={() => setOpen(false)} href="#cobertura" className="py-1 hover:text-sgi-blue sgi-hover">Cobertura</a>
            <a onClick={() => setOpen(false)} href="#contacto" className="py-1 hover:text-sgi-blue sgi-hover">Contacto</a>
            <a
              onClick={() => setOpen(false)}
              href="#contacto"
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-sgi-blue to-sgi-purple px-4 py-2 text-white shadow-[var(--shadow-sgi)] sgi-hover hover:scale-[1.01]"
            >
              Cotizar
            </a>
          </div>
        </div>
      )}
    </header>
  );
}