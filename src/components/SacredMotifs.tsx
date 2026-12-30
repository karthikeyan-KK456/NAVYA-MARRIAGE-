import React from 'react';

export const VelEmblem: React.FC<{ className?: string }> = ({ className = 'w-12 h-24' }) => (
  <svg
    viewBox="0 0 120 260"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="velGold" x1="60" y1="8" x2="60" y2="252" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF2B2" />
        <stop offset="35%" stopColor="#F3D578" />
        <stop offset="70%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8E6914" />
      </linearGradient>
      <radialGradient id="velAura" cx="50%" cy="30%" r="50%">
        <stop offset="0%" stopColor="#F3D578" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="72" r="54" fill="url(#velAura)" />
    {/* Spearhead Leaf Blade */}
    <path
      d="M60 10C72 34 86 58 84 84C82 104 69 116 60 124C51 116 38 104 36 84C34 58 48 34 60 10Z"
      fill="url(#velGold)"
      stroke="#FFF6CE"
      strokeWidth="1.5"
    />
    <path
      d="M60 22V116"
      stroke="#6B4D0D"
      strokeWidth="1.4"
      strokeOpacity="0.65"
    />
    {/* Ornamental Collar */}
    <ellipse cx="60" cy="126" rx="18" ry="5" fill="url(#velGold)" />
    <path
      d="M42 126C48 136 72 136 78 126"
      stroke="#FFF6CE"
      strokeWidth="1.2"
    />
    <circle cx="60" cy="136" r="5.5" fill="#4A0E1C" stroke="url(#velGold)" strokeWidth="2" />
    {/* Shaft */}
    <rect x="56.5" y="140" width="7" height="96" rx="3.5" fill="url(#velGold)" />
    {/* Lotus Pedestal Base */}
    <path
      d="M36 244C44 234 52 232 60 232C68 232 76 234 84 244H36Z"
      fill="url(#velGold)"
    />
    <rect x="30" y="244" width="60" height="6" rx="3" fill="url(#velGold)" />
  </svg>
);

export const PeacockFeatherCrest: React.FC<{ className?: string }> = ({
  className = 'w-20 h-20',
}) => (
  <svg
    viewBox="0 0 120 120"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="peacockEye" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stopColor="#062D3E" />
        <stop offset="45%" stopColor="#0B4F6C" />
        <stop offset="75%" stopColor="#1B5E4A" />
        <stop offset="100%" stopColor="#D4AF37" />
      </radialGradient>
    </defs>
    <path
      d="M60 112C60 80 60 44 60 18"
      stroke="#D4AF37"
      strokeWidth="2"
      strokeLinecap="round"
    />
    <path
      d="M60 20C36 22 24 44 30 66C36 84 54 92 60 92C66 92 84 84 90 66C96 44 84 22 60 20Z"
      fill="url(#peacockEye)"
      fillOpacity="0.9"
      stroke="#F3D578"
      strokeWidth="1.2"
    />
    <ellipse cx="60" cy="52" rx="16" ry="20" fill="#0B4F6C" stroke="#D4AF37" strokeWidth="1" />
    <ellipse cx="60" cy="50" rx="9" ry="12" fill="#062D3E" />
    <circle cx="62" cy="46" r="2.2" fill="#F3D578" />
    {/* Delicate barbs */}
    <path
      d="M60 76L38 86M60 76L82 86M60 66L34 72M60 66L86 72M60 36L40 28M60 36L80 28"
      stroke="#D4AF37"
      strokeWidth="0.9"
      strokeOpacity="0.65"
    />
  </svg>
);

export const LotusFlourish: React.FC<{ className?: string }> = ({
  className = 'w-32 h-10',
}) => (
  <svg
    viewBox="0 0 220 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M12 28H78" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1" />
    <path d="M142 28H208" stroke="#D4AF37" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="8" cy="28" r="2.5" fill="#D4AF37" />
    <circle cx="212" cy="28" r="2.5" fill="#D4AF37" />
    {/* Center Lotus */}
    <path
      d="M110 10C115 18 117 26 110 34C103 26 105 18 110 10Z"
      fill="#F7D6D0"
      stroke="#D4AF37"
      strokeWidth="1.2"
    />
    <path
      d="M110 34C118 28 126 22 128 15C128 24 123 32 110 34Z"
      fill="#D4AF37"
      fillOpacity="0.8"
    />
    <path
      d="M110 34C102 28 94 22 92 15C92 24 97 32 110 34Z"
      fill="#D4AF37"
      fillOpacity="0.8"
    />
    <path
      d="M90 36C98 34 104 38 110 42C116 38 122 34 130 36C122 43 116 45 110 45C104 45 98 43 90 36Z"
      fill="#1B5E4A"
      fillOpacity="0.7"
    />
  </svg>
);

export const TempleArchDivider: React.FC<{ className?: string }> = ({
  className = 'w-full max-w-md mx-auto h-10',
}) => (
  <svg
    viewBox="0 0 400 44"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path d="M10 22H155" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
    <path d="M245 22H390" stroke="#D4AF37" strokeOpacity="0.45" strokeWidth="1" />
    <path
      d="M165 28C178 10 190 6 200 6C210 6 222 10 235 28"
      stroke="#D4AF37"
      strokeWidth="1.4"
    />
    <path
      d="M178 28C186 17 194 14 200 14C206 14 214 17 222 28"
      stroke="#D4AF37"
      strokeOpacity="0.65"
      strokeWidth="1"
    />
    <circle cx="200" cy="24" r="4" fill="#D4AF37" />
    <circle cx="160" cy="22" r="2" fill="#D4AF37" />
    <circle cx="240" cy="22" r="2" fill="#D4AF37" />
  </svg>
);

export const KolamMandala: React.FC<{ className?: string }> = ({
  className = 'w-64 h-64',
}) => (
  <svg
    viewBox="0 0 240 240"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <circle cx="120" cy="120" r="108" stroke="#D4AF37" strokeWidth="0.8" strokeDasharray="4 6" strokeOpacity="0.45" />
    <circle cx="120" cy="120" r="88" stroke="#D4AF37" strokeWidth="1" strokeOpacity="0.35" />
    <circle cx="120" cy="120" r="64" stroke="#D4AF37" strokeWidth="0.9" strokeOpacity="0.4" />
    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
      <g key={deg} transform={`rotate(${deg} 120 120)`}>
        <path
          d="M120 26C128 46 128 62 120 78C112 62 112 46 120 26Z"
          stroke="#D4AF37"
          strokeWidth="0.9"
          strokeOpacity="0.45"
        />
        <circle cx="120" cy="18" r="2" fill="#D4AF37" fillOpacity="0.55" />
      </g>
    ))}
    <circle cx="120" cy="120" r="14" stroke="#D4AF37" strokeWidth="1.2" strokeOpacity="0.6" />
  </svg>
);

export const KuthuvilakkuLamp: React.FC<{ className?: string }> = ({
  className = 'w-12 h-24',
}) => (
  <svg
    viewBox="0 0 100 200"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="lampFlameGlow" cx="50%" cy="45%" r="50%">
        <stop offset="0%" stopColor="#FFF7D6" stopOpacity="0.95" />
        <stop offset="45%" stopColor="#F3D578" stopOpacity="0.55" />
        <stop offset="100%" stopColor="#D4AF37" stopOpacity="0" />
      </radialGradient>
      <linearGradient id="lampBrass" x1="50" y1="30" x2="50" y2="190" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#FFF0A8" />
        <stop offset="50%" stopColor="#D4AF37" />
        <stop offset="100%" stopColor="#8E6914" />
      </linearGradient>
    </defs>
    {/* Unified Animated Flame & Halo Group */}
    <g className="animate-lamp-glow">
      <circle cx="50" cy="36" r="28" fill="url(#lampFlameGlow)" />
      <path
        d="M50 14C56 24 58 34 50 42C42 34 44 24 50 14Z"
        fill="#FFF6C9"
        stroke="#F3D578"
        strokeWidth="1"
      />
      <path d="M25 46C28 50 28 54 25 57C22 54 22 50 25 46Z" fill="#FFF3B8" />
      <path d="M75 46C78 50 78 54 75 57C72 54 72 50 75 46Z" fill="#FFF3B8" />
    </g>
    {/* Top Kalasam */}
    <path d="M50 40L56 54H44L50 40Z" fill="url(#lampBrass)" />
    {/* Oil Bowl */}
    <path d="M24 58C30 70 70 70 76 58H24Z" fill="url(#lampBrass)" />
    <ellipse cx="50" cy="58" rx="26" ry="4" fill="#F3D578" />
    {/* Pillar Stem */}
    <rect x="46" y="68" width="8" height="92" rx="3" fill="url(#lampBrass)" />
    <ellipse cx="50" cy="96" rx="11" ry="4" fill="url(#lampBrass)" />
    <ellipse cx="50" cy="132" rx="10" ry="4" fill="url(#lampBrass)" />
    {/* Tiered Pedestal */}
    <path d="M28 176C34 164 66 164 72 176H28Z" fill="url(#lampBrass)" />
    <rect x="22" y="176" width="56" height="7" rx="3.5" fill="url(#lampBrass)" />
  </svg>
);
