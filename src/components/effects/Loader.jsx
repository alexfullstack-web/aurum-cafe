import { useEffect, useState } from 'react';
import Logo from '../ui/Logo';
import Steam from './Steam';
import './Loader.css';

const MIN_TIME = 1900; // tempo mínimo para a animação ser apreciada
const MAX_TIME = 4500; // nunca fica preso: sai mesmo que algo demore

/**
 * Tela de carregamento: logotipo, xícara enchendo, vapor, barra de progresso
 * e transição elegante para a página. Chama onFinish ao terminar.
 */
export default function Loader({ onFinish }) {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const start = performance.now();
    let pageReady = document.readyState === 'complete';
    let done = false;
    let raf = 0;
    let exitTimer;

    const onLoad = () => {
      pageReady = true;
    };
    window.addEventListener('load', onLoad);

    const finish = () => {
      if (done) return;
      done = true;
      setProgress(100);
      setLeaving(true);
      exitTimer = setTimeout(onFinish, 750);
    };

    const tick = (now) => {
      const elapsed = now - start;
      // Progresso suave: avança até ~90% sozinho e completa quando a página carregou.
      const target = pageReady ? 100 : 90;
      const pct = Math.min(target, (elapsed / MIN_TIME) * 100);
      setProgress(Math.round(pct));
      if ((pageReady && elapsed >= MIN_TIME) || elapsed >= MAX_TIME) {
        finish();
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      window.removeEventListener('load', onLoad);
    };
  }, [onFinish]);

  return (
    <div
      className={`loader ${leaving ? 'loader--leaving' : ''}`}
      role="status"
      aria-live="polite"
      aria-label="Carregando o site da AROMA COFFEE"
    >
      <div className="loader__inner">
        <Logo size="lg" className="loader__logo" />

        <svg className="loader__cup" viewBox="0 0 200 200" aria-hidden="true">
          <defs>
            <clipPath id="loader-cup-clip">
              <path d="M52 92 C 54 132, 70 158, 92 164 L 118 164 C 140 158, 156 132, 158 92 Z" />
            </clipPath>
            <linearGradient id="loader-coffee" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#c98a4b" />
              <stop offset="0.35" stopColor="#7a4424" />
              <stop offset="1" stopColor="#3a1d0e" />
            </linearGradient>
          </defs>
          <ellipse cx="105" cy="172" rx="72" ry="10" fill="#000" opacity="0.35" />
          <ellipse cx="105" cy="168" rx="70" ry="12" fill="none" stroke="var(--accent)" strokeWidth="2" />
          <path d="M156 104 C 186 98, 188 138, 152 142" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" />
          <path className="loader__drip" d="M105 0 V 150" stroke="#8a4b22" strokeWidth="4" strokeLinecap="round" />
          <g clipPath="url(#loader-cup-clip)">
            <rect x="40" y="40" width="130" height="140" fill="rgba(244,235,220,0.06)" />
            <g className="loader__fill">
              <path className="loader__wave" d="M20 0 Q 37 -6 55 0 T 90 0 T 125 0 T 160 0 T 195 0 T 230 0 V 140 H 20 Z" fill="url(#loader-coffee)" />
            </g>
          </g>
          <path
            d="M52 92 C 54 132, 70 158, 92 164 L 118 164 C 140 158, 156 132, 158 92"
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <ellipse cx="105" cy="92" rx="53" ry="9" fill="none" stroke="var(--accent)" strokeWidth="3" />
          <g className="loader__steam">
            <Steam x={105} y={86} scale={0.34} idPrefix="loader-steam" />
          </g>
        </svg>

        <div className="loader__progress" aria-hidden="true">
          <span className="loader__bar" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>
        <p className="loader__text">
          Preparando seu café<span className="loader__dots" aria-hidden="true">...</span>
        </p>
        <span className="sr-only">{progress}% carregado</span>
      </div>
    </div>
  );
}
