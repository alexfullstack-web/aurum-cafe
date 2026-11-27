import { CheckCircle2, Info } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { useCart } from '../../context/CartContext';
import './Toast.css';

/** Aviso flutuante com feedback das ações (e atalho para o pedido). */
export default function Toast() {
  const { toast, dismiss } = useToast();
  const { open, isOpen } = useCart();
  const visible = toast && !(toast.action === 'cart' && isOpen);
  const Icon = toast?.type === 'info' ? Info : CheckCircle2;

  return (
    <div className="toast-region" aria-live="polite">
      {visible && (
        <div key={toast.id} className="toast" style={{ '--toast-life': `${(toast.duration || 2600) - 400}ms` }}>
          <Icon size={18} aria-hidden="true" />
          <span>{toast.text}</span>
          {toast.action === 'cart' && (
            <button
              type="button"
              onClick={() => {
                dismiss();
                open();
              }}
            >
              Ver pedido
            </button>
          )}
        </div>
      )}
    </div>
  );
}
