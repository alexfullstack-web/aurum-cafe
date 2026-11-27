import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import Logo from '../ui/Logo';
import { NAV_LINKS } from '../../data/site';
import { useCart } from '../../context/CartContext';
import { useScrollSpy } from '../../hooks/useScrollSpy';
import { useBodyLock } from '../../hooks/useBodyLock';
import './Header.css';

const SECTION_IDS = NAV_LINKS.map((l) => l.id);

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const active = useScrollSpy(SECTION_IDS);
  const { count, open: openCart } = useCart();

  useBodyLock(menuOpen);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && setMenuOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menuOpen]);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1181px)');
    const onChange = (e) => e.matches && setMenuOpen(false);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <header className={`header ${scrolled ? 'header--scrolled' : ''} ${menuOpen ? 'header--open' : ''}`}>
      <div className="container header__inner">
        <a href="#inicio" className="header__brand" onClick={close} aria-label="AROMA COFFEE — voltar ao início">
          <Logo />
        </a>

        <nav className="header__nav" id="menu-principal" aria-label="Menu principal">
          <ul className="header__links">
            {NAV_LINKS.map((link, i) => (
              <li key={link.id} style={{ '--i': i }}>
                <a
                  href={`#${link.id}`}
                  className={`header__link ${active === link.id ? 'is-active' : ''}`}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="header__cart"
            onClick={() => {
              close();
              openCart();
            }}
            aria-label={`Abrir pedido${count ? `, ${count} ${count === 1 ? 'item' : 'itens'}` : ''}`}
          >
            <ShoppingBag size={20} aria-hidden="true" />
            {count > 0 && (
              <span key={count} className="header__badge">
                {count}
              </span>
            )}
          </button>

          <button
            type="button"
            className="header__toggle"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="menu-principal"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
          >
            {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </div>
      <div className="header__backdrop" onClick={close} aria-hidden="true" />
    </header>
  );
}
