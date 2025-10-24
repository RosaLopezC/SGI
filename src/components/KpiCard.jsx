export default function KpiCard({ label, value, hint, icon }) {
  return (
    <div className="group relative sgi-card p-6 overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-sgi-blue/0 via-sgi-purple/0 to-sgi-cyan/0 group-hover:from-sgi-blue/10 group-hover:via-sgi-purple/5 group-hover:to-sgi-cyan/10 transition-all duration-500" />
      
      {/* Top accent line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-sgi-blue via-sgi-purple to-sgi-cyan opacity-50 group-hover:opacity-100 transition-opacity duration-300" />
      
      <div className="relative z-10">
        {/* Optional icon */}
        {icon && (
          <div className="mb-3 text-sgi-blue group-hover:scale-110 transition-transform duration-300">
            {icon}
          </div>
        )}

        {/* Value with counter effect styling */}
        <div className="flex items-baseline gap-2 mb-2">
          <div className="text-4xl font-bold bg-gradient-to-r from-sgi-blue to-sgi-purple bg-clip-text text-transparent group-hover:scale-105 transition-transform duration-300">
            {value}
          </div>
          
          {/* Pulse indicator for active metrics */}
          {value.includes('%') && parseFloat(value) > 95 && (
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
          )}
        </div>

        {/* Label */}
        <div className="text-sm font-medium text-slate-700 mb-1 group-hover:text-sgi-blue transition-colors duration-300">
          {label}
        </div>

        {/* Hint/description */}
        {hint && (
          <div className="text-xs text-slate-500 leading-relaxed">
            {hint}
          </div>
        )}

        {/* Progress bar for percentage values */}
        {value.includes('%') && (
          <div className="mt-3 h-1.5 bg-slate-200 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-sgi-blue to-sgi-purple rounded-full transition-all duration-1000 ease-out"
              style={{ 
                width: value,
                animation: 'sgi-shimmer 2s infinite'
              }}
            />
          </div>
        )}
      </div>

      {/* Hover corner decoration */}
      <div className="absolute bottom-0 right-0 w-16 h-16 bg-gradient-to-tl from-sgi-blue/10 to-transparent rounded-tl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
    </div>
  );
}