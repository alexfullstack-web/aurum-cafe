import { ArrowRight, ChevronDown, Coffee } from 'lucide-react';
import Button from '../ui/Button';
import Bean from '../ui/Bean';
import SmartImage from '../ui/SmartImage';
import CoffeeCup from '../effects/CoffeeCup';
import { IMG } from '../../data/images';
import { useInView } from '../../hooks/useInView';
import './Hero.css';

// Grãos que flutuam ao redor da xícara (posição em %, tamanho em px)
const ORBIT_BEANS = [
  { top: 14, left: 6, size: 26, dur: 7, delay: 0, rot: -30, tone: 'light' },
  { top: 48, left: -2, size: 18, dur: 9, delay: 1.2, rot: 40, tone: 'medium' },
  { top: 78, left: 10, size: 30, dur: 8, delay: 0.6, rot: 12, tone: 'dark' },
  { top: 8, left: 70, size: 16, dur: 10, delay: 2, rot: 60, tone: 'medium' },
  { top: 60, left: 92, size: 24, dur: 7.5, delay: 0.3, rot: -50, tone: 'light' },
  { top: 86, left: 82, size: 18, dur: 9.5, delay: 1.6, rot: 20, tone: 'medium' },
];

export default function Hero({ ready }) {
  // No celular a xícara fica abaixo do texto: o café só é servido quando ela aparece.
  const [cupRef, cupInView] = useInView({ threshold: 0.35 });

  return (
    <section id="inicio" className={`hero ${ready ? 'is-ready' : ''}`} aria-labelledby="hero-title">
      <div className="hero__banner" aria-hidden="true">
        <SmartImage image={IMG.graosFlutuando} priority sizes="100vw" className="hero__banner-img" />
        <div className="hero__banner-overlay" />
        <div className="hero__spotlight" />
      </div>

      <div className="container hero__grid">
        <div className="hero__content">
          <p className="hero__eyebrow hero__anim" style={{ '--d': '0ms' }}>
            <Coffee size={14} aria-hidden="true" /> Cafeteria de especialidade
          </p>

          <h1 id="hero-title" className="hero__title">
            <span className="hero__mask">
              <span className="hero__line" style={{ '--d': '150ms' }}>Desperte</span>
            </span>
            <span className="hero__mask">
              <span className="hero__line" style={{ '--d': '280ms' }}>
                seus <em>sentidos.</em>
              </span>
            </span>
          </h1>

          <p className="hero__text hero__anim" style={{ '--d': '520ms' }}>
            Descubra o verdadeiro sabor do café em uma experiência preparada especialmente para você.
          </p>

          <div className="hero__actions hero__anim" style={{ '--d': '660ms' }}>
            <Button href="#cardapio" icon={ArrowRight}>
              Explorar cardápio
            </Button>
            <Button href="#historia" variant="ghost">
              Conhecer nossa cafeteria
            </Button>
          </div>

          <ul className="hero__facts hero__anim" style={{ '--d': '800ms' }}>
            <li>
              <strong>100%</strong> arábica
            </li>
            <li>
              <strong>Torra</strong> semanal
            </li>
            <li>
              <strong>Feito</strong> à mão
            </li>
          </ul>
        </div>

        <div ref={cupRef} className="hero__visual hero__anim hero__anim--zoom" style={{ '--d': '250ms' }}>
          <div className="hero__ring" aria-hidden="true" />
          {ORBIT_BEANS.map((b, i) => (
            <span
              key={i}
              className="hero__bean"
              aria-hidden="true"
              style={{
                top: `${b.top}%`,
                left: `${b.left}%`,
                '--dur': `${b.dur}s`,
                '--delay': `${b.delay}s`,
                '--rot': `${b.rot}deg`,
              }}
            >
              <Bean size={b.size} tone={b.tone} />
            </span>
          ))}
          <CoffeeCup start={ready && cupInView} />
        </div>
      </div>

      <a href="#cardapio" className="hero__scroll" aria-label="Rolar para o cardápio">
        <span>Role</span>
        <ChevronDown size={18} aria-hidden="true" />
      </a>
    </section>
  );
}
