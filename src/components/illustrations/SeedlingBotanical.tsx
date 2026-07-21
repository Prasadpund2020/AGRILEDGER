/**
 * Decorative botanical illustration for the sidebar footer.
 * Purely visual, hidden from assistive technology.
 */
export function SeedlingBotanical() {
  return (
    <svg viewBox="0 0 200 72" fill="none" className="w-full" aria-hidden="true">
      <defs>
        <linearGradient id="seedling-stem" x1="0" y1="72" x2="0" y2="0" gradientUnits="userSpaceOnUse">
          <stop stopColor="#66BB6A" stopOpacity="0.5" />
          <stop offset="1" stopColor="#A5D6A7" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* Soil mound */}
      <path d="M40 66 Q100 56 160 66 L160 72 L40 72 Z" fill="#66BB6A" opacity="0.14" />

      {/* Main stem */}
      <path d="M100 66 C100 52 98 42 100 28" stroke="url(#seedling-stem)" strokeWidth="2.4" strokeLinecap="round" />

      {/* Left leaf */}
      <path
        d="M100 44 C88 42 80 34 80 24 C92 26 100 34 100 44Z"
        fill="#66BB6A"
        opacity="0.75"
      />
      <path d="M100 44 C92 38 86 32 82 26" stroke="#1F4230" strokeWidth="1" opacity="0.35" />

      {/* Right leaf */}
      <path
        d="M100 36 C112 34 120 26 120 16 C108 18 100 26 100 36Z"
        fill="#A5D6A7"
        opacity="0.85"
      />
      <path d="M100 36 C108 30 114 24 118 18" stroke="#1F4230" strokeWidth="1" opacity="0.35" />

      {/* Top sprout */}
      <path
        d="M100 28 C96 22 96 16 100 10 C104 16 104 22 100 28Z"
        fill="#C8E6C9"
        opacity="0.9"
      />

      {/* Ambient dots */}
      <circle cx="70" cy="52" r="1.6" fill="#A5D6A7" opacity="0.5" />
      <circle cx="132" cy="46" r="1.4" fill="#A5D6A7" opacity="0.45" />
      <circle cx="122" cy="58" r="1.2" fill="#66BB6A" opacity="0.4" />
      <circle cx="80" cy="12" r="1.4" fill="#C8E6C9" opacity="0.5" />
    </svg>
  );
}

/**
 * Subtle repeating field-row pattern used as the sidebar background texture.
 */
export function SidebarFieldPattern() {
  return (
    <svg
      className="pointer-events-none absolute inset-0 h-full w-full"
      aria-hidden="true"
      preserveAspectRatio="xMidYMax slice"
      viewBox="0 0 240 800"
      fill="none"
    >
      {Array.from({ length: 7 }, (_, i) => (
        <path
          key={i}
          d={`M-20 ${640 + i * 26} Q120 ${620 + i * 26} 260 ${640 + i * 26}`}
          stroke="#A5D6A7"
          strokeWidth="1"
          opacity={0.05 + i * 0.008}
        />
      ))}
    </svg>
  );
}
