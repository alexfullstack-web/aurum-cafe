import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';
import SectionTitle from '../ui/SectionTitle';
import { IMG } from '../../data/images';
import './Story.css';

const MILESTONES = [
  { year: '2016', title: 'A primeira xícara', text: 'Um balcão pequeno, uma máquina de espresso e a vontade de servir café de verdade.' },
  { year: '2018', title: 'Torrefação própria', text: 'Passamos a torrar nossos grãos em pequenos lotes, toda semana.' },
  { year: '2021', title: 'Confeitaria da casa', text: 'Croissants, bolos e doces criados para harmonizar com cada café.' },
  { year: 'Hoje', title: 'Uma experiência', text: 'Um lugar para desacelerar, conversar e descobrir novos sabores.' },
];

export default function Story() {
  return (
    <section id="historia" className="section story" aria-labelledby="story-title">
      <div className="container story__grid">
        <div className="story__media">
          <Reveal effect="zoom" className="story__photo story__photo--main">
            <SmartImage image={IMG.xicaraEscura} sizes="(max-width: 900px) 90vw, 42vw" />
          </Reveal>
          <Reveal effect="up" delay={220} className="story__photo story__photo--small">
            <SmartImage image={IMG.extracao} sizes="(max-width: 900px) 45vw, 18vw" />
          </Reveal>
          <Reveal effect="fade" delay={380} className="story__stamp">
            <svg viewBox="0 0 120 120" aria-hidden="true">
              <defs>
                <path id="stamp-circle" d="M60 60 m-44 0 a44 44 0 1 1 88 0 a44 44 0 1 1 -88 0" />
              </defs>
              <text>
                <textPath href="#stamp-circle">MAIS QUE CAFÉ · UMA EXPERIÊNCIA ·</textPath>
              </text>
            </svg>
            <strong>2016</strong>
          </Reveal>
        </div>

        <div className="story__content">
          <SectionTitle eyebrow="Nossa história" title={<>Do grão à xícara, <em>com propósito</em></>} align="left" id="story-title">
            A AROMA COFFEE nasceu da paixão por transformar um gesto simples — tomar um café — em um momento para
            ser lembrado. Selecionamos produtores, torramos na casa e preparamos cada bebida com calma.
          </SectionTitle>

          <ol className="story__timeline">
            {MILESTONES.map((m, i) => (
              <Reveal as="li" key={m.year} delay={120 + i * 120} className="story__step">
                <span className="story__year">{m.year}</span>
                <div>
                  <h3>{m.title}</h3>
                  <p>{m.text}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
