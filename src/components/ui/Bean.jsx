/** Grão de café em SVG com volume (gradiente, sulco e brilho) — 100% 2D. */
let uid = 0;

export default function Bean({ size = 24, className = '', style, tone = 'medium' }) {
  const id = `bean-${(uid += 1)}`;
  const colors = {
    light: ['#b07444', '#6b3d1f'],
    medium: ['#8a5530', '#3f2213'],
    dark: ['#6a3e22', '#2a160b'],
  }[tone];
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size * 1.35}
      viewBox="0 0 40 54"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={id} cx="38%" cy="30%" r="75%">
          <stop offset="0" stopColor={colors[0]} />
          <stop offset="1" stopColor={colors[1]} />
        </radialGradient>
      </defs>
      <ellipse cx="20" cy="27" rx="17" ry="24" fill={`url(#${id})`} />
      <path d="M20 4.5c-7 8 7 14.5 0 22.5s7 14.5 0 22.5" fill="none" stroke="#1d0e06" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M20 4.5c-7 8 7 14.5 0 22.5s7 14.5 0 22.5" fill="none" stroke="#d9955a" strokeOpacity="0.35" strokeWidth="1" strokeLinecap="round" transform="translate(1.6 0)" />
      <ellipse cx="11" cy="16" rx="3.4" ry="7" fill="#fff" opacity="0.18" transform="rotate(18 11 16)" />
    </svg>
  );
}
