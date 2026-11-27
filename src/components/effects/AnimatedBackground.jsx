import { useMemo } from 'react';
import Bean from '../ui/Bean';
import './AnimatedBackground.css';

/*
 * Fundo animado 100% 2D (SVG + CSS), fixo atrás de todo o site:
 *  - gradientes de marrom e caramelo em movimento;
 *  - feixes de luz suaves;
 *  - grãos de café flutuando em 3 camadas de profundidade (desfoque = distância);
 *  - grãos caindo lentamente, de tempos em tempos;
 *  - partículas de luz subindo como poeira ao sol;
 *  - pequenos elementos decorativos (anéis e estrelinhas).
 * Só anima transform e opacity (leve para a GPU). Em telas pequenas
 * parte dos elementos é ocultada e com prefers-reduced-motion tudo para.
 */

// Gerador pseudoaleatório com semente: posições iguais em todo carregamento.
function seeded(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

export default function AnimatedBackground() {
  const { floating, falling, particles, sparkles } = useMemo(() => {
    const r = seeded(42);
    const between = (a, b) => a + r() * (b - a);

    const floating = Array.from({ length: 12 }, (_, i) => {
      const layer = i % 3; // 0 = longe, 2 = perto
      return {
        left: between(2, 96),
        top: between(4, 94),
        size: [12, 20, 30][layer] + between(-3, 3),
        blur: [2.5, 1, 0][layer],
        opacity: [0.22, 0.34, 0.5][layer],
        dur: between(14, 24),
        delay: -between(0, 20),
        rot: between(0, 360),
        tone: ['dark', 'medium', 'light'][layer],
      };
    });

    const falling = Array.from({ length: 6 }, () => ({
      left: between(4, 94),
      size: between(14, 24),
      dur: between(22, 34),
      delay: -between(0, 30),
      sway: between(30, 80),
      spin: between(180, 540) * (r() > 0.5 ? 1 : -1),
    }));

    const particles = Array.from({ length: 34 }, () => ({
      left: between(0, 100),
      size: between(1.5, 3.6),
      dur: between(16, 32),
      delay: -between(0, 32),
      drift: between(-40, 40),
      opacity: between(0.25, 0.7),
    }));

    const sparkles = Array.from({ length: 8 }, () => ({
      left: between(5, 95),
      top: between(5, 95),
      size: between(8, 14),
      dur: between(4, 8),
      delay: -between(0, 8),
    }));

    return { floating, falling, particles, sparkles };
  }, []);

  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient__gradient" />
      <div className="ambient__blob ambient__blob--a" />
      <div className="ambient__blob ambient__blob--b" />
      <div className="ambient__blob ambient__blob--c" />
      <div className="ambient__beam ambient__beam--1" />
      <div className="ambient__beam ambient__beam--2" />

      <svg className="ambient__rings" viewBox="0 0 1000 1000" preserveAspectRatio="xMidYMid slice">
        <circle cx="880" cy="160" r="160" />
        <circle cx="880" cy="160" r="210" strokeDasharray="2 10" />
        <circle cx="90" cy="820" r="120" />
        <circle cx="90" cy="820" r="170" strokeDasharray="2 10" />
      </svg>

      <div className="ambient__layer">
        {particles.map((p, i) => (
          <span
            key={`p${i}`}
            className="ambient__particle"
            style={{
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              '--dur': `${p.dur}s`,
              '--delay': `${p.delay}s`,
              '--drift': `${p.drift}px`,
              '--o': p.opacity,
            }}
          />
        ))}

        {floating.map((b, i) => (
          <span
            key={`f${i}`}
            className="ambient__float"
            style={{
              left: `${b.left}%`,
              top: `${b.top}%`,
              filter: b.blur ? `blur(${b.blur}px)` : undefined,
              opacity: b.opacity,
              '--dur': `${b.dur}s`,
              '--delay': `${b.delay}s`,
              '--rot': `${b.rot}deg`,
            }}
          >
            <Bean size={b.size} tone={b.tone} />
          </span>
        ))}

        {falling.map((b, i) => (
          <span
            key={`d${i}`}
            className="ambient__fall"
            style={{
              left: `${b.left}%`,
              '--dur': `${b.dur}s`,
              '--delay': `${b.delay}s`,
              '--sway': `${b.sway}px`,
              '--spin': `${b.spin}deg`,
            }}
          >
            <Bean size={b.size} tone="medium" />
          </span>
        ))}

        {sparkles.map((s, i) => (
          <svg
            key={`s${i}`}
            className="ambient__sparkle"
            viewBox="0 0 20 20"
            style={{ left: `${s.left}%`, top: `${s.top}%`, width: s.size, height: s.size, '--dur': `${s.dur}s`, '--delay': `${s.delay}s` }}
          >
            <path d="M10 0 L11.6 8.4 L20 10 L11.6 11.6 L10 20 L8.4 11.6 L0 10 L8.4 8.4 Z" />
          </svg>
        ))}
      </div>

      <div className="ambient__grain" />
      <div className="ambient__vignette" />
    </div>
  );
}
