export default function ServiceCard({ icon, title, desc, bullets = [] }) {
  return (
    <div className="group relative sgi-card p-6 overflow-hidden">
      {/* Gradient hover effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-sgi-blue/5 via-transparent to-sgi-purple/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Shimmer effect on hover */}
      <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="relative z-10">
        {/* Icon with glow */}
        <div className="flex items-center gap-4 mb-4">
          <div className="relative">
            {/* Glow background */}
            <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple blur-lg opacity-50 group-hover:opacity-80 transition-opacity duration-300" />
            
            {/* Icon container */}
            <div className="relative h-12 w-12 rounded-xl bg-gradient-to-br from-sgi-blue to-sgi-purple grid place-items-center text-white shadow-lg group-hover:shadow-sgi transition-all duration-300 group-hover:scale-110 group-hover:rotate-3">
              <div className="transition-transform duration-300 group-hover:scale-110">
                {icon}
              </div>
            </div>
          </div>

          <h3 className="text-lg font-semibold text-slate-900 group-hover:text-sgi-blue transition-colors duration-300">
            {title}
          </h3>
        </div>

        {/* Description */}
        <p className="text-slate-600 text-sm leading-relaxed mb-4">
          {desc}
        </p>

        {/* Bullets list */}
        {bullets?.length > 0 && (
          <ul className="space-y-2.5 mb-5">
            {bullets.map((b, i) => (
              <li 
                key={i} 
                className="flex gap-3 text-sm text-slate-700 group/item"
                style={{ animationDelay: `${i * 0.1}s` }}
              >
                <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gradient-to-r from-sgi-blue to-sgi-purple shrink-0 group-hover/item:scale-150 transition-transform duration-300" />
                <span className="group-hover/item:translate-x-1 transition-transform duration-300">
                  {b}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* CTA Button */}
        <a
          href="#contacto"
          className="inline-flex items-center gap-2 rounded-xl border-2 border-sgi-line px-4 py-2.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:border-sgi-blue hover:text-sgi-blue hover:bg-sgi-blue/5 hover:translate-x-1 group/btn"
        >
          <span>Cotizar servicio</span>
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none"
            className="transition-transform duration-300 group-hover/btn:translate-x-1"
          >
            <path 
              d="M5 12h14M13 5l7 7-7 7" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
            />
          </svg>
        </a>
      </div>

      {/* Corner accent */}
      <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-sgi-blue/10 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}