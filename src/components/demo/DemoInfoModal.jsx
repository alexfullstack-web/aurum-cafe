import { Ban, Code2, Info, MessageSquareQuote, ShoppingBag, Store, Tag } from 'lucide-react';
import Modal from '../ui/Modal';
import { DEMO_TEXT } from './DemoBanner';
import './DemoInfoModal.css';

const FICTIONAL = [
  { icon: Store, text: 'A marca AROMA COFFEE, o endereço, os horários e os contatos' },
  { icon: Tag, text: 'Os produtos, as descrições e os preços do cardápio' },
  { icon: MessageSquareQuote, text: 'Os depoimentos de clientes' },
  { icon: ShoppingBag, text: 'O carrinho e os pedidos: nenhum pagamento é processado' },
  { icon: Ban, text: 'O formulário de contato: nenhum dado é enviado ou armazenado' },
];

const TECH = ['React', 'Vite', 'JavaScript', 'CSS3', 'SVG', 'Lucide React', 'Animações 2D', 'Design responsivo', 'Acessibilidade'];

/** Modal "Saiba mais" do aviso demonstrativo. */
export default function DemoInfoModal({ open, onClose }) {
  return (
    <Modal open={open} onClose={onClose} labelledBy="demo-info-title" className="demo-info">
      <div className="demo-info__body">
        <span className="demo-info__badge">
          <Info size={16} aria-hidden="true" /> Projeto demonstrativo
        </span>
        <h2 id="demo-info-title">
          Uma cafeteria fictícia, <em>um site real</em>
        </h2>
        <p className="demo-info__lead">{DEMO_TEXT}</p>
        <p className="demo-info__text">
          O objetivo é mostrar, na prática, o nível de acabamento, as animações e a experiência que a Alex Sousa Tech
          pode entregar no site de um negócio de verdade.
        </p>

        <div className="demo-info__section">
          <h3>O que é fictício</h3>
          <ul className="demo-info__list">
            {FICTIONAL.map(({ icon: Icon, text }) => (
              <li key={text}>
                <Icon size={17} aria-hidden="true" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="demo-info__section">
          <h3>
            <Code2 size={16} aria-hidden="true" /> Tecnologias utilizadas
          </h3>
          <ul className="demo-info__chips">
            {TECH.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>

        <footer className="demo-info__footer">
          <p>
            Desenvolvido por <strong>Alex Sousa Tech</strong>
          </p>
          <button type="button" className="demo-info__ok" onClick={onClose}>
            Entendi, continuar navegando
          </button>
        </footer>
      </div>
    </Modal>
  );
}
