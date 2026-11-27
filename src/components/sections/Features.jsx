import { Bean, Flame, HandHeart, Leaf, Sofa, Timer } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import SmartImage from '../ui/SmartImage';
import { IMG } from '../../data/images';
import './Features.css';

const FEATURES = [
  { icon: Bean, title: 'Grãos selecionados', text: 'Microlotes 100% arábica escolhidos na prova de xícara, direto de produtores parceiros.' },
  { icon: Flame, title: 'Torra artesanal', text: 'Pequenos lotes torrados toda semana para entregar frescor e doçura natural.' },
  { icon: Timer, title: 'Preparo preciso', text: 'Cada extração é pesada e cronometrada. Consistência em todas as xícaras.' },
  { icon: Leaf, title: 'Ingredientes de verdade', text: 'Leite fresco, manteiga de qualidade, chocolate nobre e frutas da estação.' },
  { icon: Sofa, title: 'Ambiente acolhedor', text: 'Luz quente, poltronas confortáveis e trilha sonora suave para desacelerar.' },
  { icon: HandHeart, title: 'Atendimento atencioso', text: 'Baristas que explicam, sugerem e lembram do seu café preferido.' },
];

export default function Features() {
  return (
    <section id="diferenciais" className="section features" aria-labelledby="features-title">
      <div className="container">
        <div className="features__layout">
          <div className="features__intro">
            <SectionTitle eyebrow="Diferenciais" title={<>O cuidado está em <em>cada detalhe</em></>} align="left" id="features-title">
              O que transforma um simples café em uma experiência que você quer repetir.
            </SectionTitle>
            <Reveal effect="zoom" delay={150} className="features__photo">
              <SmartImage image={IMG.fumacaGraos} sizes="(max-width: 980px) 90vw, 420px" />
            </Reveal>
          </div>

          <ul className="features__grid">
            {FEATURES.map(({ icon: Icon, title, text }, i) => (
              <Reveal as="li" key={title} delay={i * 90} className="feature">
                <span className="feature__icon">
                  <Icon size={24} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <h3>{title}</h3>
                <p>{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
