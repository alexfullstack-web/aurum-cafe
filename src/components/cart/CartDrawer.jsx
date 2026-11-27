import { useEffect, useRef } from 'react';
import { CheckCircle2, Coffee, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useBodyLock } from '../../hooks/useBodyLock';
import { formatPrice } from '../../data/menu';
import './CartDrawer.css';

/** Painel do pedido DEMONSTRATIVO — simula a finalização, sem pagamento real. */
export default function CartDrawer() {
  const { items, total, count, isOpen, order, close, inc, dec, remove, clear, checkout } = useCart();
  const panelRef = useRef(null);

  useBodyLock(isOpen);

  useEffect(() => {
    if (!isOpen) return undefined;
    const previous = document.activeElement;
    const t = setTimeout(() => panelRef.current?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') close();
      if (e.key === 'Tab' && panelRef.current) {
        const els = panelRef.current.querySelectorAll('button, a[href]');
        if (!els.length) return;
        const first = els[0];
        const last = els[els.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener('keydown', onKey);
      previous?.focus?.({ preventScroll: true });
    };
  }, [isOpen, close]);

  return (
    <div className={`cart ${isOpen ? 'cart--open' : ''}`} aria-hidden={!isOpen}>
      <div className="cart__backdrop" onClick={close} />
      <aside ref={panelRef} className="cart__panel" role="dialog" aria-modal="true" aria-labelledby="cart-title" tabIndex={-1}>
        <header className="cart__header">
          <div>
            <h2 id="cart-title">Seu pedido</h2>
            <p>{order ? 'Pedido demonstrativo concluído' : count ? `${count} ${count === 1 ? 'item' : 'itens'}` : 'Nenhum item ainda'}</p>
          </div>
          <button type="button" className="cart__close" onClick={close} aria-label="Fechar pedido">
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        {order ? (
          <div className="cart__done" role="status">
            <span className="cart__done-icon">
              <CheckCircle2 size={40} strokeWidth={1.6} aria-hidden="true" />
            </span>
            <p className="cart__done-title">Pedido recebido!</p>
            <p>
              Pedido <strong>{order.code}</strong> · {order.count} {order.count === 1 ? 'item' : 'itens'} ·{' '}
              {formatPrice(order.total)}
            </p>
            <small>
              Esta é uma simulação: nenhum pagamento foi processado e nenhum dado foi enviado.
            </small>
            <button type="button" className="cart__browse" onClick={close}>
              Continuar navegando
            </button>
          </div>
        ) : items.length === 0 ? (
          <div className="cart__empty">
            <span className="cart__empty-icon">
              <Coffee size={30} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <p>Seu pedido está vazio.</p>
            <small>Escolha seus favoritos no cardápio e eles aparecerão aqui.</small>
            <a href="#cardapio" className="cart__browse" onClick={close}>
              Ver cardápio
            </a>
          </div>
        ) : (
          <>
            <ul className="cart__list">
              {items.map((item) => (
                <li key={item.id} className="cart__item">
                  <div className="cart__item-info">
                    <strong>{item.name}</strong>
                    <span>{formatPrice(item.price)} cada</span>
                  </div>
                  <div className="cart__qty">
                    <button type="button" onClick={() => dec(item.id)} aria-label={`Diminuir ${item.name}`}>
                      <Minus size={14} aria-hidden="true" />
                    </button>
                    <span aria-label={`Quantidade: ${item.qty}`}>{item.qty}</span>
                    <button type="button" onClick={() => inc(item.id)} aria-label={`Aumentar ${item.name}`}>
                      <Plus size={14} aria-hidden="true" />
                    </button>
                  </div>
                  <strong className="cart__item-total">{formatPrice(item.qty * item.price)}</strong>
                  <button type="button" className="cart__remove" onClick={() => remove(item.id)} aria-label={`Remover ${item.name}`}>
                    <Trash2 size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <footer className="cart__footer">
              <div className="cart__total">
                <span>Total</span>
                <strong>{formatPrice(total)}</strong>
              </div>
              <button type="button" className="cart__checkout" onClick={checkout}>
                <ShoppingBag size={17} aria-hidden="true" />
                Finalizar pedido
              </button>
              <p className="cart__demo">Carrinho demonstrativo · sem pagamento real</p>
              <button type="button" className="cart__clear" onClick={clear}>
                Limpar pedido
              </button>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
