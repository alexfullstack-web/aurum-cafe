import Reveal from './Reveal';
import './SectionTitle.css';

/** Título padrão das seções: sobrescrito + título + texto de apoio. */
export default function SectionTitle({ eyebrow, title, children, align = 'center', id }) {
  return (
    <header className={`section-title section-title--${align}`}>
      {eyebrow && (
        <Reveal as="span" className="section-title__eyebrow">
          {eyebrow}
        </Reveal>
      )}
      <Reveal as="h2" delay={80} className="section-title__title" id={id}>
        {title}
      </Reveal>
      {children && (
        <Reveal as="p" delay={160} className="section-title__text">
          {children}
        </Reveal>
      )}
    </header>
  );
}
