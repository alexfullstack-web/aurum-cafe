import { useEffect, useState } from 'react';
import { RotateCcw } from 'lucide-react';
import Steam from './Steam';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import './CoffeeCup.css';

/*
 * Cena da xícara (destaque da home) — 100% SVG + CSS, sem imagens e sem 3D.
 *
 * Linha do tempo:
 *   empty  → a xícara aparece com pouco café
 *   tilt   → a chaleira gooseneck inclina
 *   pour   → o fio de café cai, o nível sobe, surgem ondulações e gotas
 *   settle → o fio termina (a "cauda" cai) e a chaleira volta
 *   idle   → superfície balançando suave, reflexo de luz e vapor contínuo
 *   drain  → usado no botão "Servir outra dose" para recomeçar
 */
const TIMELINE = { empty: 350, tilt: 750, pour: 3800, settle: 900 };

export default function CoffeeCup({ start = true }) {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState(reduced ? 'idle' : 'empty');
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    if (reduced) {
      setPhase('idle');
      return undefined;
    }
    if (!start) return undefined;

    setPhase('empty');
    const timers = [];
    let t = TIMELINE.empty;
    timers.push(setTimeout(() => setPhase('tilt'), t));
    t += TIMELINE.tilt;
    timers.push(setTimeout(() => setPhase('pour'), t));
    t += TIMELINE.pour;
    timers.push(setTimeout(() => setPhase('settle'), t));
    t += TIMELINE.settle;
    timers.push(setTimeout(() => setPhase('idle'), t));
    return () => timers.forEach(clearTimeout);
  }, [start, cycle, reduced]);

  const replay = () => {
    if (phase !== 'idle') return;
    setPhase('drain');
    setTimeout(() => setCycle((c) => c + 1), 900);
  };

  const busy = phase !== 'idle';
  const status = {
    empty: 'Preparando a xícara',
    tilt: 'Preparando a xícara',
    pour: 'Servindo o café',
    settle: 'Café servido',
    idle: 'Café quente servido',
    drain: 'Preparando outra dose',
  }[phase];

  return (
    <figure className={`cup-scene phase-${phase}`}>
      <div className="cup-scene__halo" aria-hidden="true" />

      <svg viewBox="0 0 440 540" role="img" aria-label={`Ilustração animada: chaleira servindo café quente em uma xícara. ${status}.`}>
        <defs>
          <linearGradient id="cs-kettle" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#4a3a33" />
            <stop offset="0.45" stopColor="#241b17" />
            <stop offset="1" stopColor="#0f0b09" />
          </linearGradient>
          <linearGradient id="cs-porcelain" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#cdbba2" />
            <stop offset="0.2" stopColor="#f7efe3" />
            <stop offset="0.42" stopColor="#ffffff" />
            <stop offset="0.78" stopColor="#e6d6c0" />
            <stop offset="1" stopColor="#b09a7d" />
          </linearGradient>
          <radialGradient id="cs-saucer" cx="40%" cy="30%" r="80%">
            <stop offset="0" stopColor="#ffffff" />
            <stop offset="0.6" stopColor="#efe4d4" />
            <stop offset="1" stopColor="#c4b096" />
          </radialGradient>
          <linearGradient id="cs-inner" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#d9c8b0" />
            <stop offset="1" stopColor="#f4ebdf" />
          </linearGradient>
          <radialGradient id="cs-coffee" cx="46%" cy="42%" r="62%">
            <stop offset="0" stopColor="#d1915a" />
            <stop offset="0.35" stopColor="#a5622f" />
            <stop offset="0.75" stopColor="#5e3018" />
            <stop offset="1" stopColor="#2e160a" />
          </radialGradient>
          <linearGradient id="cs-stream" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3a1c0c" />
            <stop offset="0.45" stopColor="#8a4b22" />
            <stop offset="0.7" stopColor="#5a2c13" />
            <stop offset="1" stopColor="#2a1408" />
          </linearGradient>
          <linearGradient id="cs-shine" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#ffe8c8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="cs-shadow" cx="50%" cy="50%" r="50%">
            <stop offset="0" stopColor="#000" stopOpacity="0.6" />
            <stop offset="1" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <clipPath id="cs-mouth">
            <ellipse cx="220" cy="301" rx="112" ry="23.5" />
          </clipPath>
          <clipPath id="cs-stream-clip">
            <rect className="cup-scene__stream-clip" x="196" y="128" width="40" height="182" />
          </clipPath>
        </defs>

        {/* Sombra e pires */}
        <ellipse cx="226" cy="488" rx="200" ry="30" fill="url(#cs-shadow)" />
        <ellipse cx="222" cy="460" rx="184" ry="42" fill="#b5a084" />
        <ellipse cx="222" cy="454" rx="184" ry="40" fill="url(#cs-saucer)" />
        <ellipse cx="222" cy="452" rx="122" ry="23" fill="#e7dac7" />
        <ellipse cx="222" cy="450" rx="96" ry="15" fill="#d6c5ac" opacity="0.7" />

        {/* Alça da xícara */}
        <path d="M334 334 C 404 316, 414 396, 326 404" fill="none" stroke="url(#cs-porcelain)" strokeWidth="22" strokeLinecap="round" />
        <path d="M338 342 C 390 334, 396 384, 330 392" fill="none" stroke="#a8927a" strokeWidth="3" opacity="0.45" />

        {/* Corpo da xícara */}
        <path d="M100 300 C 102 382, 136 432, 182 444 L 258 444 C 304 432, 338 382, 340 300 Z" fill="url(#cs-porcelain)" />
        <path d="M126 318 C 130 370, 146 408, 170 428" stroke="#fff" strokeWidth="10" strokeLinecap="round" opacity="0.6" fill="none" />
        <path d="M106 336 C 176 356, 264 356, 334 336" stroke="var(--accent)" strokeWidth="2.4" fill="none" opacity="0.9" />
        <text x="220" y="398" textAnchor="middle" className="cup-scene__brand">AROMA</text>

        {/* Borda */}
        <ellipse cx="220" cy="300" rx="120" ry="27" fill="#fbf5ec" />
        <ellipse cx="220" cy="300" rx="120" ry="27" fill="none" stroke="#d8c7ae" strokeWidth="1.2" />

        {/* Interior + café */}
        <g clipPath="url(#cs-mouth)">
          <ellipse cx="220" cy="301" rx="112" ry="23.5" fill="url(#cs-inner)" />
          <g className="cup-scene__liquid">
            <g className="cup-scene__surface">
              <ellipse cx="220" cy="304" rx="112" ry="23" fill="url(#cs-coffee)" />
              <ellipse cx="220" cy="304" rx="106" ry="20" fill="none" stroke="#2a1309" strokeWidth="5" opacity="0.35" />
              {/* Espiral de crema: desenhada em círculo e "achatada" para ficar
                  deitada na superfície; o giro acontece no plano do líquido */}
              <g transform="translate(220 304) scale(1 0.2)">
                <g className="cup-scene__crema">
                  <path d="M0 -70 C 40 -70, 72 -38, 72 0 C 72 44, 34 72, -6 70 C -42 68, -62 36, -58 4 C -54 -26, -28 -44, 0 -42 C 24 -40, 40 -20, 38 4 C 36 24, 18 34, 0 32 C -16 30, -22 16, -18 4" fill="none" stroke="#e8b47a" strokeWidth="9" strokeLinecap="round" opacity="0.5" />
                </g>
              </g>
              {/* Reflexo de luz deslizando */}
              <rect className="cup-scene__shine" x="120" y="282" width="56" height="44" fill="url(#cs-shine)" />
              {/* Bolhinhas de crema */}
              <g fill="#f0c48f">
                <circle className="cup-scene__bubble" cx="168" cy="306" r="1.8" />
                <circle className="cup-scene__bubble" cx="262" cy="300" r="1.4" style={{ animationDelay: '0.9s' }} />
                <circle className="cup-scene__bubble" cx="242" cy="313" r="1.2" style={{ animationDelay: '1.7s' }} />
                <circle className="cup-scene__bubble" cx="196" cy="296" r="1.1" style={{ animationDelay: '2.4s' }} />
              </g>
              {/* Ondulações no ponto onde o café cai */}
              <g className="cup-scene__ripples" fill="none" stroke="#f2cfa3" strokeWidth="1.6">
                <ellipse className="cup-scene__ripple" cx="212" cy="305" rx="12" ry="3" />
                <ellipse className="cup-scene__ripple" cx="212" cy="305" rx="12" ry="3" />
                <ellipse className="cup-scene__ripple" cx="212" cy="305" rx="12" ry="3" />
              </g>
            </g>
          </g>
        </g>
        {/* Gotas que respingam durante o despejo */}
        <g className="cup-scene__drops" fill="#7a3f1c">
          <circle className="cup-scene__drop" cx="212" cy="300" r="2.4" style={{ '--dx': '-16px', '--dy': '-22px' }} />
          <circle className="cup-scene__drop" cx="212" cy="300" r="1.8" style={{ '--dx': '14px', '--dy': '-18px', animationDelay: '0.2s' }} />
          <circle className="cup-scene__drop" cx="212" cy="300" r="1.5" style={{ '--dx': '-6px', '--dy': '-28px', animationDelay: '0.38s' }} />
          <circle className="cup-scene__drop" cx="212" cy="300" r="1.6" style={{ '--dx': '20px', '--dy': '-12px', animationDelay: '0.55s' }} />
        </g>

        {/* Fio de café */}
        <g clipPath="url(#cs-stream-clip)" className="cup-scene__stream">
          <path d="M210.6 128 C 209.6 190, 208.4 250, 208.6 308 L 215.6 308 C 215.8 250, 215.4 190, 217.6 128 Z" fill="url(#cs-stream)" />
          <path className="cup-scene__flow" d="M213.8 128 C 213 190, 212 250, 212 308" fill="none" stroke="#c9844c" strokeWidth="1.4" strokeLinecap="round" />
        </g>

        {/* Chaleira gooseneck */}
        <g className="cup-scene__kettle">
          <path d="M378 70 C 424 64, 426 124, 384 120" fill="none" stroke="#1b1411" strokeWidth="9" strokeLinecap="round" />
          <path d="M296 112 C 262 126, 248 164, 234 152 C 225 145, 219 138, 214 131" fill="none" stroke="#1b1411" strokeWidth="8" strokeLinecap="round" />
          <path d="M296 112 C 262 126, 248 164, 234 152" fill="none" stroke="#6a5144" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          <path d="M302 62 C 302 44, 374 44, 374 62 L 384 120 C 386 136, 290 136, 292 120 Z" fill="url(#cs-kettle)" />
          <path d="M296 104 C 318 112, 358 112, 382 104" stroke="var(--accent)" strokeWidth="2" fill="none" />
          <path d="M312 66 L 306 114" stroke="#8b7366" strokeWidth="3" strokeLinecap="round" opacity="0.45" />
          <ellipse cx="338" cy="54" rx="34" ry="7" fill="#2c221d" />
          <ellipse cx="338" cy="44" rx="7" ry="6" fill="var(--accent)" />
        </g>

        {/* Vapor */}
        <g className="cup-scene__steam">
          <Steam x={220} y={292} scale={1.05} idPrefix="hero-steam" />
        </g>
      </svg>

      <figcaption className="cup-scene__controls">
        <span className="sr-only" aria-live="polite">{status}</span>
        <button type="button" className="cup-scene__replay" onClick={replay} disabled={busy}>
          <RotateCcw size={15} aria-hidden="true" />
          {busy ? 'Servindo…' : 'Servir outra dose'}
        </button>
      </figcaption>
    </figure>
  );
}
