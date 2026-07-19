// A hand-drawn, blueprint-style sneaker silhouette used across product art.
// Recolored per product via props so every card stays on-brand without photography.
export default function SneakerGlyph({ stroke = '#15171A', accent = '#2F5EFF', className = '' }) {
  return (
    <svg
      viewBox="0 0 240 140"
      className={className}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Sole */}
      <path
        d="M12 108 C 12 120, 24 128, 42 128 L 208 128 C 222 128, 230 120, 230 110 C 230 104, 224 100, 214 100 L 40 100 C 24 100, 12 100, 12 108 Z"
        stroke={stroke}
        strokeWidth="2.5"
        fill={accent}
        fillOpacity="0.12"
      />
      {/* Upper body */}
      <path
        d="M18 100 C 16 78, 26 62, 46 54 L 96 34 C 112 27, 130 26, 146 32 L 190 50 C 206 56, 216 68, 218 82 L 220 98 L 18 100 Z"
        stroke={stroke}
        strokeWidth="2.5"
        fill="none"
      />
      {/* Toe cap accent */}
      <path
        d="M18 100 C 16 84, 24 70, 40 62 L 60 54 C 56 68, 56 84, 62 98 Z"
        stroke={stroke}
        strokeWidth="2"
        fill={accent}
        fillOpacity="0.28"
      />
      {/* Laces */}
      <line x1="108" y1="42" x2="86" y2="66" stroke={stroke} strokeWidth="1.6" />
      <line x1="122" y1="40" x2="98" y2="68" stroke={stroke} strokeWidth="1.6" />
      <line x1="136" y1="41" x2="110" y2="70" stroke={stroke} strokeWidth="1.6" />
      <line x1="150" y1="44" x2="122" y2="72" stroke={stroke} strokeWidth="1.6" />
      {/* Swoosh-style side stripe */}
      <path
        d="M64 92 C 92 100, 140 100, 186 84"
        stroke={accent}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Ankle collar */}
      <path d="M182 50 C 196 46, 206 40, 210 30" stroke={stroke} strokeWidth="2" fill="none" />
    </svg>
  );
}
