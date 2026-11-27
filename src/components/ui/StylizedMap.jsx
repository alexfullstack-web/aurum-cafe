import './StylizedMap.css';

/**
 * Mapa ilustrado em SVG (a cafeteria é fictícia, então não usamos um mapa real).
 * Ruas, quadras, um parque e um pin animado com ondas.
 */
export default function StylizedMap() {
  return (
    <svg className="smap" viewBox="0 0 600 300" preserveAspectRatio="xMidYMid slice" role="img" aria-label="Mapa ilustrativo da localização da cafeteria">
      <rect width="600" height="300" fill="#21140c" />
      <g fill="#2b1a10">
        <rect x="20" y="20" width="150" height="90" rx="8" />
        <rect x="200" y="20" width="120" height="90" rx="8" />
        <rect x="350" y="20" width="230" height="60" rx="8" />
        <rect x="20" y="140" width="110" height="140" rx="8" />
        <rect x="160" y="140" width="160" height="60" rx="8" />
        <rect x="160" y="230" width="160" height="60" rx="8" />
        <rect x="460" y="110" width="120" height="170" rx="8" />
      </g>
      <rect x="350" y="110" width="80" height="170" rx="10" fill="#2f3a22" opacity="0.8" />
      <g fill="#3b4a2a">
        <circle cx="372" cy="140" r="9" />
        <circle cx="405" cy="170" r="11" />
        <circle cx="380" cy="215" r="10" />
        <circle cx="410" cy="250" r="8" />
      </g>
      <g stroke="#3e2818" strokeWidth="14" fill="none" strokeLinecap="round">
        <path d="M0 125 H600" />
        <path d="M185 0 V300" />
        <path d="M335 0 V300" />
        <path d="M0 215 C 60 215, 120 220, 145 215" />
      </g>
      <path className="smap__route" d="M60 300 V 215 C 110 212, 150 212, 185 200 V 125 H 300" fill="none" stroke="var(--accent)" strokeWidth="3" strokeDasharray="8 8" strokeLinecap="round" />
      <g stroke="#5a3a24" strokeWidth="1.2" strokeDasharray="6 8" fill="none">
        <path d="M0 125 H600" />
        <path d="M185 0 V300" />
        <path d="M335 0 V300" />
      </g>
      <g className="smap__pin" transform="translate(300 125)">
        <circle className="smap__pulse" r="18" fill="none" stroke="var(--accent)" strokeWidth="2" />
        <circle className="smap__pulse smap__pulse--2" r="18" fill="none" stroke="var(--accent)" strokeWidth="2" />
        <g className="smap__drop">
          <path d="M0 -6 C -16 -6, -22 -30, -12 -42 C -6 -50, 6 -50, 12 -42 C 22 -30, 16 -6, 0 -6 Z" fill="var(--accent)" />
          <circle cy="-31" r="6.5" fill="#1a0f09" />
        </g>
      </g>
    </svg>
  );
}
