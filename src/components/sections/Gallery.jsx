import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import Carousel from '../ui/Carousel';
import { GALLERY } from '../../data/gallery';

export default function Gallery() {
  return (
    <section id="galeria" className="section" aria-labelledby="gallery-title">
      <div className="container">
        <SectionTitle eyebrow="Galeria" title={<>Uma vitrine de <em>sabores</em></>} id="gallery-title">
          Do espresso intenso às sobremesas da casa: um passeio pelo que servimos todos os dias.
        </SectionTitle>
        <Reveal effect="zoom" delay={120}>
          <Carousel slides={GALLERY} label="Galeria de fotos da AROMA COFFEE" />
        </Reveal>
      </div>
    </section>
  );
}
