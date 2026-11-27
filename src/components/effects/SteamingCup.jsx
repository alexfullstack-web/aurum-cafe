import Steam from './Steam';
import './SteamingCup.css';

/**
 * Xícara de café quente em SVG 2D (sem 3D): pires, xícara de porcelana,
 * superfície com crema e latte art, reflexo de luz em movimento e vapor contínuo.
 */
export default function SteamingCup({ className = '', label = 'Xícara de café quente soltando vapor' }) {
  return (
    <figure className={`steaming-cup ${className}`}>
      <div className="steaming-cup__glow" aria-hidden="true" />
      <svg viewBox="0 0 420 470" role="img" aria-label={label}>
        <defs>
          <radialGradient id="cup-porcelain" cx="35%" cy="35%" r="80%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.55" stopColor="#f1e8da" />
            <stop offset="1" stopColor="#c9b8a0" />
          </radialGradient>
          <linearGradient id="cup-body" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#d9cbb5" />
            <stop offset="0.22" stopColor="#fbf6ee" />
            <stop offset="0.45" stopColor="#ffffff" />
            <stop offset="0.8" stopColor="#e4d6c1" />
            <stop offset="1" stopColor="#b9a68b" />
          </linearGradient>
          <radialGradient id="cup-coffee" cx="50%" cy="45%" r="65%">
            <stop offset="0" stopColor="#c98a4b" />
            <stop offset="0.45" stopColor="#9a5a2c" />
            <stop offset="0.85" stopColor="#5e3218" />
            <stop offset="1" stopColor="#3a1d0e" />
          </radialGradient>
          <linearGradient id="cup-shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff3dc" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <clipPath id="cup-surface-clip">
            <ellipse cx="210" cy="246" rx="104" ry="21" />
          </clipPath>
          <radialGradient id="cup-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#000" stopOpacity="0.55" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Sombra projetada */}
        <ellipse cx="214" cy="430" rx="190" ry="30" fill="url(#cup-shadow)" />

        {/* Pires */}
        <ellipse cx="210" cy="402" rx="178" ry="40" fill="#bfae95" />
        <ellipse cx="210" cy="396" rx="178" ry="38" fill="url(#cup-porcelain)" />
        <ellipse cx="210" cy="394" rx="120" ry="22" fill="#e6dac7" />
        <ellipse cx="210" cy="392" rx="96" ry="15" fill="#d8c9b2" opacity="0.7" />

        {/* Alça */}
        <path
          d="M300 280 C 372 262, 386 338, 318 352"
          fill="none"
          stroke="url(#cup-body)"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path d="M304 288 C 356 280, 362 330, 318 340" fill="none" stroke="#b9a68b" strokeWidth="3" opacity="0.5" />

        {/* Corpo da xícara */}
        <path
          d="M102 246 C 104 318, 132 372, 176 386 L 244 386 C 288 372, 316 318, 318 246 Z"
          fill="url(#cup-body)"
        />
        {/* Brilho vertical da porcelana */}
        <path d="M128 262 C 132 312, 148 350, 170 368" stroke="#fff" strokeWidth="9" strokeLinecap="round" opacity="0.65" fill="none" />
        {/* Filete dourado discreto */}
        <path d="M108 288 C 170 306, 250 306, 312 288" stroke="#c9a45c" strokeWidth="2" fill="none" opacity="0.75" />

        {/* Borda */}
        <ellipse cx="210" cy="246" rx="108" ry="24" fill="#fbf6ee" />
        <ellipse cx="210" cy="246" rx="108" ry="24" fill="none" stroke="#d8c9b2" strokeWidth="1.2" />

        {/* Café */}
        <ellipse cx="210" cy="248" rx="104" ry="21" fill="url(#cup-coffee)" />
        <g clipPath="url(#cup-surface-clip)">
          {/* Latte art: coração em camadas (roseta simplificada) */}
          <g className="steaming-cup__art">
            <ellipse cx="210" cy="249" rx="40" ry="11" fill="#d9a66d" opacity="0.55" />
            <path d="M210 262 C 186 254, 178 244, 190 238 C 198 234, 206 238, 210 243 C 214 238, 222 234, 230 238 C 242 244, 234 254, 210 262 Z" fill="#f6e7cf" />
            <path d="M210 257 C 196 252, 192 246, 198 242 C 203 240, 207 242, 210 246 C 213 242, 217 240, 222 242 C 228 246, 224 252, 210 257 Z" fill="#c98a4b" opacity="0.55" />
            <path d="M210 252 C 203 250, 202 247, 205 245 C 207 244, 209 245, 210 247 C 211 245, 213 244, 215 245 C 218 247, 217 250, 210 252 Z" fill="#f6e7cf" />
            <path d="M184 249 Q 210 251 238 247" stroke="#f6e7cf" strokeWidth="1.2" fill="none" opacity="0.8" />
          </g>
          {/* Reflexo de luz que desliza sobre a bebida */}
          <rect className="steaming-cup__shine" x="120" y="226" width="60" height="44" fill="url(#cup-shine)" />
          {/* Pequenas bolhas da crema */}
          <g fill="#e9c08d" opacity="0.5">
            <circle className="steaming-cup__bubble" cx="160" cy="250" r="1.6" />
            <circle className="steaming-cup__bubble" cx="268" cy="244" r="1.3" style={{ animationDelay: '1.2s' }} />
            <circle className="steaming-cup__bubble" cx="246" cy="258" r="1.1" style={{ animationDelay: '2.1s' }} />
          </g>
        </g>

        {/* Vapor */}
        <Steam x={210} y={236} scale={1} idPrefix="hero-steam" />
      </svg>
    </figure>
  );
}
