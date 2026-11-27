import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import SmartImage from './SmartImage';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { useInView } from '../../hooks/useInView';
import './Carousel.css';

const pad = (n) => String(n).padStart(2, '0');

/**
 * Carrossel de fotos: autoplay, setas, indicadores com progresso,
 * swipe no celular, teclado, pausa no hover/foco e zoom 2D discreto.
 */
export default function Carousel({ slides, interval = 5500, label = 'Galeria de fotos' }) {
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false); // pausa temporária (hover/foco/aba oculta)
  const [stopped, setStopped] = useState(false); // pausa escolhida pelo usuário
  const [loaded, setLoaded] = useState(() => new Set([0, 1, total - 1]));
  const reduced = useReducedMotion();
  const [viewRef, inView] = useInView({ threshold: 0.25, once: false });
  const touch = useRef(null);

  const autoplay = !reduced && !stopped && !paused && inView;

  const goTo = useCallback(
    (i) => {
      const next = (i + total) % total;
      setIndex(next);
      setLoaded((prev) => {
        const s = new Set(prev);
        s.add(next);
        s.add((next + 1) % total);
        s.add((next - 1 + total) % total);
        return s;
      });
    },
    [total]
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    if (!autoplay) return undefined;
    const t = setTimeout(next, interval);
    return () => clearTimeout(t);
  }, [autoplay, next, interval, index]);

  useEffect(() => {
    const onVis = () => setPaused(document.hidden);
    document.addEventListener('visibilitychange', onVis);
    return () => document.removeEventListener('visibilitychange', onVis);
  }, []);

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      next();
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      prev();
    }
  };

  const onTouchStart = (e) => {
    const t = e.touches[0];
    touch.current = { x: t.clientX, y: t.clientY };
  };

  const onTouchEnd = (e) => {
    if (!touch.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touch.current.x;
    const dy = t.clientY - touch.current.y;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) next();
      else prev();
    }
    touch.current = null;
  };

  return (
    <div
      ref={viewRef}
      className={`carousel ${autoplay ? 'is-playing' : ''}`}
      role="region"
      aria-roledescription="carrossel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setPaused(false)}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      style={{ '--interval': `${interval}ms` }}
    >
      <div className="carousel__stage">
        {slides.map((slide, i) => {
          const active = i === index;
          return (
            <div
              key={slide.title}
              className={`carousel__slide ${active ? 'is-active' : ''}`}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} de ${total}: ${slide.title}`}
              aria-hidden={!active}
            >
              <div className="carousel__media">
                {loaded.has(i) && (
                  <SmartImage
                    image={slide.image}
                    priority={i === 0}
                    sizes="(max-width: 860px) 100vw, 620px"
                    className="carousel__img"
                  />
                )}
              </div>
              <div className="carousel__caption">
                <span className="carousel__count">
                  {pad(i + 1)} <i>/ {pad(total)}</i>
                </span>
                {slide.kicker && <span className="carousel__kicker">{slide.kicker}</span>}
                <h3>{slide.title}</h3>
                <p>{slide.caption}</p>
              </div>
            </div>
          );
        })}

        <button type="button" className="carousel__arrow carousel__arrow--prev" onClick={prev} aria-label="Foto anterior">
          <ChevronLeft size={22} aria-hidden="true" />
        </button>
        <button type="button" className="carousel__arrow carousel__arrow--next" onClick={next} aria-label="Próxima foto">
          <ChevronRight size={22} aria-hidden="true" />
        </button>
      </div>

      <div className="carousel__controls">
        <div className="carousel__dots" role="tablist" aria-label="Escolher foto">
          {slides.map((slide, i) => (
            <button
              key={slide.title}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Mostrar foto ${i + 1}: ${slide.title}`}
              className={`carousel__dot ${i === index ? 'is-active' : ''}`}
              onClick={() => goTo(i)}
            >
              <span key={i === index ? `on-${index}` : 'off'} className="carousel__dot-fill" />
            </button>
          ))}
        </div>
        {!reduced && (
          <button
            type="button"
            className="carousel__toggle"
            onClick={() => setStopped((v) => !v)}
            aria-label={stopped ? 'Retomar apresentação automática' : 'Pausar apresentação automática'}
          >
            {stopped ? <Play size={15} aria-hidden="true" /> : <Pause size={15} aria-hidden="true" />}
          </button>
        )}
      </div>
      <p className="sr-only" aria-live="polite">
        Foto {index + 1} de {total}: {slides[index].title}
      </p>
    </div>
  );
}
