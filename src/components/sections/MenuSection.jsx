import { useMemo, useRef, useState } from 'react';
import { CakeSlice, Coffee, CupSoda, Milk, Sparkles } from 'lucide-react';
import SectionTitle from '../ui/SectionTitle';
import Reveal from '../ui/Reveal';
import WaveDivider from '../ui/WaveDivider';
import MenuCard from '../menu/MenuCard';
import ProductModal from '../menu/ProductModal';
import { CATEGORIES, PRODUCTS } from '../../data/menu';
import './MenuSection.css';

const ICONS = { classicos: Coffee, leite: Milk, gelados: CupSoda, especiais: Sparkles, confeitaria: CakeSlice };

export default function MenuSection() {
  const [active, setActive] = useState(CATEGORIES[0].id);
  const [selected, setSelected] = useState(null);
  const tabRefs = useRef([]);
  const items = useMemo(() => PRODUCTS.filter((p) => p.category === active), [active]);

  const onKeyDown = (e, index) => {
    const last = CATEGORIES.length - 1;
    const map = { ArrowRight: index === last ? 0 : index + 1, ArrowLeft: index === 0 ? last : index - 1, Home: 0, End: last };
    if (e.key in map) {
      e.preventDefault();
      setActive(CATEGORIES[map[e.key]].id);
      tabRefs.current[map[e.key]]?.focus();
    }
  };

  return (
    <>
      <WaveDivider position="top" />
      <section id="cardapio" className="section menu" aria-labelledby="menu-title">
        <div className="container">
          <SectionTitle eyebrow="Cardápio" title={<>Feito para <em>cada momento</em></>} id="menu-title">
            Bebidas preparadas na hora e uma confeitaria que sai do forno todos os dias. Toque em um produto para ver
            os detalhes.
          </SectionTitle>

          <Reveal className="menu__tabs-wrap" delay={100}>
            <div className="menu__tabs" role="tablist" aria-label="Categorias do cardápio">
              {CATEGORIES.map((cat, i) => {
                const Icon = ICONS[cat.id] || Coffee;
                const isActive = active === cat.id;
                return (
                  <button
                    key={cat.id}
                    ref={(el) => (tabRefs.current[i] = el)}
                    type="button"
                    role="tab"
                    id={`tab-${cat.id}`}
                    aria-selected={isActive}
                    aria-controls="menu-panel"
                    tabIndex={isActive ? 0 : -1}
                    className={`menu__tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => setActive(cat.id)}
                    onKeyDown={(e) => onKeyDown(e, i)}
                  >
                    <Icon size={17} aria-hidden="true" />
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </Reveal>

          <div id="menu-panel" role="tabpanel" aria-labelledby={`tab-${active}`} className="menu__grid" key={active}>
            {items.map((product, i) => (
              <MenuCard key={product.id} product={product} index={i} onDetails={setSelected} />
            ))}
          </div>

          <p className="menu__note">
            * Produtos, descrições e preços fictícios, utilizados apenas para demonstração.
          </p>
        </div>
      </section>
      <WaveDivider position="bottom" />
      <ProductModal product={selected} onClose={() => setSelected(null)} />
    </>
  );
}
