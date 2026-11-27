import { CheckCircle2 } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import './CartToast.css';

/** Aviso rápido ao adicionar um item + botão para ver o pedido. */
export default function CartToast() {
  const { toast, open, isOpen } = useCart();
  const visible = Boolean(toast) && !isOpen;

  return (
    <div className="cart-toast-region" aria-live="polite">
      {visible && (
        <div key={toast.id} className="cart-toast">
          <CheckCircle2 size={18} aria-hidden="true" />
          <span>{toast.text}</span>
          <button type="button" onClick={open}>
            Ver pedido
          </button>
        </div>
      )}
    </div>
  );
}
