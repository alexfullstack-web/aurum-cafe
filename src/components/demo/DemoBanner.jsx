import { useState } from 'react';
import { Info } from 'lucide-react';
import DemoInfoModal from './DemoInfoModal';
import './DemoBanner.css';

export const DEMO_TEXT =
  'Esta cafeteria é fictícia. Este site foi desenvolvido pela Alex Sousa Tech exclusivamente para demonstração de serviços e tecnologias.';

/**
 * Aviso fixo no topo, acima do menu: deixa claro que a AROMA COFFEE é fictícia
 * e que o site é uma demonstração da Alex Sousa Tech.
 * Fica fora do <main>, então permanece visível em toda a navegação.
 */
export default function DemoBanner({ ready = true }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <aside className={`demo-banner ${ready ? 'is-ready' : ''}`} aria-label="Aviso: projeto demonstrativo">
        <div className="demo-banner__inner">
          <span className="demo-banner__icon" aria-hidden="true">
            <Info size={15} strokeWidth={2.2} />
          </span>
          <strong className="demo-banner__title">Projeto demonstrativo</strong>
          <span className="demo-banner__sep" aria-hidden="true" />
          {/* Texto completo (computador) e versão curta (celular); o completo também está no modal */}
          <p className="demo-banner__text demo-banner__text--full" title={DEMO_TEXT}>
            {DEMO_TEXT}
          </p>
          <p className="demo-banner__text demo-banner__text--short" aria-hidden="true">
            Cafeteria fictícia · Alex Sousa Tech
          </p>
          <button
            type="button"
            className="demo-banner__btn"
            onClick={() => setOpen(true)}
            aria-haspopup="dialog"
          >
            Saiba mais
          </button>
        </div>
        <span className="demo-banner__shine" aria-hidden="true" />
      </aside>

      <DemoInfoModal open={open} onClose={() => setOpen(false)} />
    </>
  );
}
