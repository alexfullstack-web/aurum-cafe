import { Award, Coffee, Leaf } from 'lucide-react';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';
import SectionTitle from '../ui/SectionTitle';
import { IMG } from '../../data/images';
import './About.css';

const PILLARS = [
  { icon: Coffee, title: 'Torra própria', text: 'Pequenos lotes torrados toda semana, no ponto ideal de cada grão.' },
  { icon: Leaf, title: 'Origem rastreada', text: 'Compramos direto de produtores do Sul de Minas, Mogiana e Cerrado.' },
  { icon: Award, title: 'Baristas certificados', text: 'Equipe treinada em extração, vaporização e análise sensorial.' },
];

export default function About() {
  return (
    <section id="cafeteria" className="section about" aria-labelledby="about-title">
      <div className="container about__grid">
        <div className="about__media">
          <Reveal effect="zoom" className="about__photo about__photo--main">
            <SmartImage image={IMG.interior} sizes="(max-width: 900px) 90vw, 40vw" />
          </Reveal>
          <Reveal effect="up" delay={200} className="about__photo about__photo--small">
            <SmartImage image={IMG.extracao} sizes="(max-width: 900px) 45vw, 18vw" />
          </Reveal>
          <Reveal effect="fade" delay={350} className="about__badge">
            <strong>10+</strong>
            <span>anos servindo cafés memoráveis</span>
          </Reveal>
        </div>

        <div className="about__content">
          <SectionTitle eyebrow="Nossa cafeteria" title={<>Uma história escrita <em>xícara por xícara</em></>} align="left" id="about-title">
            A Aurum Café nasceu em 2014 do sonho de dois irmãos baristas: criar um lugar onde o café fosse tratado
            como arte — da fazenda à xícara — sem perder o aconchego de uma casa.
          </SectionTitle>

          <Reveal as="p" delay={100} className="about__text">
            Hoje torramos nossos próprios grãos, assamos a confeitaria todas as manhãs e recebemos cada cliente como
            um convidado. Nossa proposta é simples: ingredientes honestos, preparo cuidadoso e tempo para apreciar.
          </Reveal>

          <ul className="about__pillars">
            {PILLARS.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={150 + i * 120} className="about__pillar">
                <span className="about__pillar-icon">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </Reveal>
            ))}
          </ul>

          <Reveal as="p" delay={500} className="about__signature">
            — Rafael &amp; Helena Moretti, fundadores
          </Reveal>
        </div>
      </div>
    </section>
  );
}
