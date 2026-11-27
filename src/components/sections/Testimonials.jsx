import { Quote, Star } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import { TESTIMONIALS } from '../../data/testimonials';
import './Testimonials.css';

const initials = (name) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2);

export default function Testimonials() {
  return (
    <section id="depoimentos" className="section testimonials" aria-labelledby="testimonials-title">
      <div className="container">
        <SectionTitle eyebrow="Depoimentos" title={<>Quem prova, <em>volta</em></>} id="testimonials-title">
          Exemplos de avaliações para ilustrar esta seção.
        </SectionTitle>

        <Reveal className="testimonials__notice" delay={100}>
          Depoimentos fictícios, criados exclusivamente para demonstração.
        </Reveal>

        <ul className="testimonials__grid">
          {TESTIMONIALS.map((t, i) => (
            <Reveal as="li" key={t.name} delay={i * 110} className="testimonial">
              <Quote className="testimonial__quote" size={34} aria-hidden="true" />
              <div className="testimonial__stars" role="img" aria-label={`Avaliação: ${t.rating} de 5 estrelas`}>
                {Array.from({ length: 5 }, (_, s) => (
                  <Star key={s} size={15} aria-hidden="true" className={s < t.rating ? 'is-on' : ''} />
                ))}
              </div>
              <blockquote>
                <p>{t.text}</p>
              </blockquote>
              <footer className="testimonial__author">
                <span className="testimonial__avatar" aria-hidden="true">
                  {initials(t.name)}
                </span>
                <span>
                  <strong>{t.name}</strong>
                  <small>{t.role}</small>
                </span>
                <span className="testimonial__badge">Demo</span>
              </footer>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
