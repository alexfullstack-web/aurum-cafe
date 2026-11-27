import { ArrowUp, Mail, MessageCircle } from 'lucide-react';
import Logo from '../ui/Logo';
import InstagramIcon from '../ui/InstagramIcon';
import { NAV_LINKS, SITE, fullAddress } from '../../data/site';
import { useToast } from '../../context/ToastContext';
import './Footer.css';

export default function Footer() {
  const { notify } = useToast();
  const year = new Date().getFullYear();

  const demoLink = (channel) => (e) => {
    e.preventDefault();
    notify(`Link demonstrativo: em um site real, abriria o ${channel} da cafeteria.`, { type: 'info', duration: 3400 });
  };

  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo showTagline />
          <div className="footer__social">
            <a href="#contato" onClick={demoLink('Instagram')} aria-label="Instagram (link demonstrativo)">
              <InstagramIcon size={18} />
            </a>
            <a href="#contato" onClick={demoLink('WhatsApp')} aria-label="WhatsApp (link demonstrativo)">
              <MessageCircle size={18} aria-hidden="true" />
            </a>
            <a href="#contato" onClick={demoLink('e-mail')} aria-label="E-mail (link demonstrativo)">
              <Mail size={18} aria-hidden="true" />
            </a>
          </div>
        </div>

        <nav aria-label="Links do rodapé">
          <h3 className="footer__title">Navegação</h3>
          <ul className="footer__list">
            {NAV_LINKS.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`}>{l.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className="footer__title">Visite-nos</h3>
          <p className="footer__address">{fullAddress()}</p>
          <ul className="footer__hours">
            {SITE.hours.map((h) => (
              <li key={h.days}>
                <span>{h.days}</span>
                <span>{h.time}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container footer__bottom">
        <p>
          © {year} {SITE.name} · Marca fictícia
        </p>
        <p className="footer__credit">{SITE.credit}</p>
        <a href="#inicio" className="footer__top">
          Voltar ao topo <ArrowUp size={15} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
