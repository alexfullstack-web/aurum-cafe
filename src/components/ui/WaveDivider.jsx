import './WaveDivider.css';

/**
 * Transição entre seções: ondas de "café" em SVG que deslizam devagar.
 * position="top" fica no início de uma seção clara; "bottom" no fim.
 */
export default function WaveDivider({ position = 'top', color = 'var(--paper)' }) {
  return (
    <div className={`wave wave--${position}`} aria-hidden="true" style={{ '--wave-color': color }}>
      <svg className="wave__layer wave__layer--back" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 70 C 240 20, 480 20, 720 70 S 1200 120, 1440 70 S 1920 20, 2160 70 S 2640 120, 2880 70 V 120 H 0 Z" />
      </svg>
      <svg className="wave__layer wave__layer--front" viewBox="0 0 2880 120" preserveAspectRatio="none">
        <path d="M0 80 C 360 40, 720 40, 1080 80 S 1440 110, 1440 80 C 1800 40, 2160 40, 2520 80 S 2880 110, 2880 80 V 120 H 0 Z" />
      </svg>
    </div>
  );
}
