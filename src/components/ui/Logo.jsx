import './Logo.css';

/**
 * Logotipo tipográfico AROMA COFFEE.
 * O "O" ganha um fio de vapor animado — o símbolo da marca.
 */
export default function Logo({ size = 'md', showTagline = false, className = '' }) {
  return (
    <span className={`logo logo--${size} ${className}`}>
      <span className="logo__word" aria-label="AROMA COFFEE">
        <span aria-hidden="true">AR</span>
        <span className="logo__o" aria-hidden="true">
          O
          <svg className="logo__steam" viewBox="0 0 24 30" aria-hidden="true">
            <path d="M8 28c-5-6 5-9 0-15s3-8 1-12" />
            <path d="M16 28c-5-6 5-9 0-15s3-8 1-12" />
          </svg>
        </span>
        <span aria-hidden="true">MA</span>
      </span>
      <span className="logo__sub" aria-hidden="true">
        <i /> COFFEE <i />
      </span>
      {showTagline && <span className="logo__tagline">Mais que café, uma experiência.</span>}
    </span>
  );
}
