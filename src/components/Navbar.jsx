import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setOpen(false);
    }
  };

  const navLinks = [
    { href: "#servicios", label: "Servicios" },
    { href: "#seguridad", label: "Seguridad" },
    { href: "#cobertura", label: "Cobertura" },
    { href: "#contacto", label: "Contacto" }
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-500 ${
        scrolled 
          ? "bg-white/90 backdrop-blur-xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] border-b border-sgi-line/50" 
          : "bg-white/70 backdrop-blur-md border-b border-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-18 items-center justify-between">
          
          {/* Logo con efecto */}
          <a 
            href="#" 
            onClick={(e) => handleClick(e, "#")}
            className="flex items-center gap-3 group"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple opacity-50 blur-lg group-hover:opacity-70 transition-opacity duration-300" />
              {/* Logo image */}
              <div className="relative h-10 w-10 rounded-xl overflow-hidden flex items-center justify-center shadow-lg group-hover:shadow-sgi transition-all duration-300 group-hover:scale-110 bg-white">
                <img
                  src="/logo.jpg"
                  alt="Logo SGI Projects"
                  className="h-8 w-8 object-contain"
                  draggable="false"
                />
              </div>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleClick(e, link.href)}
                className="relative px-4 py-2 text-sm font-medium text-slate-700 transition-all duration-300 hover:text-sgi-blue group"
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                {link.label}
                <span className="absolute bottom-0 left-1/2 h-0.5 w-0 bg-gradient-to-r from-sgi-blue to-sgi-purple transition-all duration-300 group-hover:w-full group-hover:left-0" />
              </a>
            ))}
            
            {/* CTA Button */}
            <a
              href="#contacto"
              onClick={(e) => handleClick(e, "#contacto")}
              className="ml-3 sgi-btn-primary group relative overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Cotizar
                <svg 
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden relative inline-flex items-center justify-center h-10 w-10 rounded-xl border border-sgi-line bg-white/80 backdrop-blur-sm transition-all duration-300 hover:border-sgi-blue hover:bg-sgi-blue/5 active:scale-95"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={open}
          >
            <div className="flex flex-col items-center justify-center w-5 h-5 gap-1.5">
              <span 
                className={`block h-0.5 w-5 bg-sgi-blue rounded-full transition-all duration-300 ${
                  open ? 'rotate-45 translate-y-2' : ''
                }`} 
              />
              <span 
                className={`block h-0.5 w-5 bg-sgi-blue rounded-full transition-all duration-300 ${
                  open ? 'opacity-0' : ''
                }`} 
              />
              <span 
                className={`block h-0.5 w-5 bg-sgi-blue rounded-full transition-all duration-300 ${
                  open ? '-rotate-45 -translate-y-2' : ''
                }`} 
              />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden overflow-hidden transition-all duration-500 ease-out ${
          open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="border-t border-sgi-line bg-white/95 backdrop-blur-xl">
          <div className="mx-auto max-w-7xl px-4 py-4 space-y-1">
            {navLinks.map((link, idx) => (
              <a
                key={link.href}
                onClick={(e) => handleClick(e, link.href)}
                href={link.href}
                className="block px-4 py-3 text-sm font-medium text-slate-700 rounded-xl transition-all duration-300 hover:bg-sgi-blue/5 hover:text-sgi-blue hover:translate-x-1 sgi-slide-down"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                {link.label}
              </a>
            ))}
            
            <a
              onClick={(e) => handleClick(e, "#contacto")}
              href="#contacto"
              className="block mt-3 sgi-btn-primary w-full text-center sgi-slide-down"
              style={{ animationDelay: '0.2s' }}
            >
              Cotizar proyecto
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}