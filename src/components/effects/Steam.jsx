import './Steam.css';

// Trilhas do vapor: curvas suaves que sobem em "S".
const WISPS = [
  { d: 'M0 0 C -26 -40, 24 -70, 0 -110 S -24 -180, 4 -230', x: -26, delay: 0, dur: 6.2, drift: -10, width: 7 },
  { d: 'M0 0 C 22 -36, -26 -78, 0 -118 S 26 -176, -2 -240', x: 0, delay: 1.6, dur: 7, drift: 8, width: 9 },
  { d: 'M0 0 C -18 -44, 28 -64, 2 -104 S -20 -170, 6 -214', x: 26, delay: 3.1, dur: 6.6, drift: 12, width: 7 },
  { d: 'M0 0 C 16 -30, -18 -62, 0 -96 S 18 -150, -4 -196', x: -10, delay: 4.4, dur: 5.8, drift: -6, width: 5 },
  { d: 'M0 0 C -14 -34, 20 -60, 0 -98 S -16 -160, 2 -206', x: 14, delay: 2.4, dur: 6.9, drift: 4, width: 5 },
];

/**
 * Vapor em SVG — deve ser posicionado com transform no centro da boca da xícara.
 * Cada fio sobe, ondula e desaparece em loop, com atrasos diferentes,
 * resultando em um movimento contínuo e orgânico.
 */
export default function Steam({ x = 0, y = 0, scale = 1, idPrefix = 'steam' }) {
  return (
    <g className="steam" transform={`translate(${x} ${y}) scale(${scale})`}>
      <defs>
        <linearGradient id={`${idPrefix}-grad`} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#fff6e6" stopOpacity="0" />
          <stop offset="0.18" stopColor="#fff6e6" stopOpacity="0.85" />
          <stop offset="0.7" stopColor="#f4e6cf" stopOpacity="0.45" />
          <stop offset="1" stopColor="#f4e6cf" stopOpacity="0" />
        </linearGradient>
        <filter id={`${idPrefix}-blur`} x="-50%" y="-20%" width="200%" height="140%">
          <feGaussianBlur stdDeviation="3.2" />
        </filter>
      </defs>
      <g filter={`url(#${idPrefix}-blur)`}>
        {WISPS.map((w, i) => (
          <g
            key={i}
            className="steam__wisp"
            style={{
              '--delay': `${w.delay}s`,
              '--dur': `${w.dur}s`,
              '--drift': `${w.drift}px`,
            }}
          >
            <g className="steam__sway" style={{ '--sway-dur': `${w.dur * 0.6}s` }}>
              <path
                className="steam__path"
                d={w.d}
                transform={`translate(${w.x} 0)`}
                stroke={`url(#${idPrefix}-grad)`}
                strokeWidth={w.width}
                strokeLinecap="round"
                fill="none"
              />
            </g>
          </g>
        ))}
      </g>
    </g>
  );
}
