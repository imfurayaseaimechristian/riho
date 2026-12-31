import React from "react";

export function WovenCraftBand({ className = "" }: { className?: string }) {
  return (
    <div className={`relative h-5 w-full overflow-hidden ${className}`}>
      <svg
        viewBox="0 0 1200 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full preserve-3d"
        preserveAspectRatio="none"
      >
        {/* Background dark forest green */}
        <rect width="1200" height="24" fill="#063d28" />

        {/* Woven diamond repeating pattern */}
        {Array.from({ length: 25 }).map((_, i) => {
          const x = i * 50;
          return (
            <g key={i} transform={`translate(${x}, 0)`}>
              {/* Outer Gold Diamond */}
              <polygon points="25,2 48,12 25,22 2,12" fill="#d4af37" opacity="0.9" />
              {/* Inner Green Diamond */}
              <polygon points="25,5 44,12 25,19 6,12" fill="#0b5d3b" />
              {/* Center Cream Chevron / Diamond */}
              <polygon points="25,9 35,12 25,15 15,12" fill="#f8f6ee" />
              {/* Supporting Earth Brown / Nature Green accents */}
              <line x1="2" y1="12" x2="12" y2="12" stroke="#8b5e3c" strokeWidth="1.5" />
              <line x1="38" y1="12" x2="48" y2="12" stroke="#8b5e3c" strokeWidth="1.5" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

export function MountainMotif({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      <svg width="120" height="28" viewBox="0 0 120 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 26L35 6L60 26L85 6L110 26" stroke="#0b5d3b" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M35 18L45 26L55 18" stroke="#d4af37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export function GoldenArcDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full flex justify-center py-4 ${className}`}>
      <svg width="220" height="12" viewBox="0 0 220 12" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M2 10C60 2 160 2 218 10" stroke="#d4af37" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}
