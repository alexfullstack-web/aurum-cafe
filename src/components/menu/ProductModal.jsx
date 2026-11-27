import { useEffect, useState } from 'react';
import { Minus, Plus, ShoppingBag, Sparkles } from 'lucide-react';
import Modal from '../ui/Modal';
import SmartImage from '../ui/SmartImage';
import { formatPrice } from '../../data/menu';
import { useCart } from '../../context/CartContext';
import './ProductModal.css';

/** Detalhes do produto: descrição completa, notas, ingredientes e quantidade. */
export default function ProductModal({ product, onClose }) {
  const { add } = useCart();
  const [qty, setQty] = useState(1);

  useEffect(() => setQty(1), [product]);

  return (
    <Modal open={Boolean(product)} onClose={onClose} labelledBy="product-title" className="product-modal">
      {product && (
        <div className="product-modal__grid">
          <div className="product-modal__media">
            <SmartImage image={product.image} position={product.imagePosition} priority sizes="(max-width: 760px) 92vw, 440px" />
            {product.tag && <span className="product-modal__tag">{product.tag}</span>}
          </div>

          <div className="product-modal__body">
            <p className="product-modal__size">{product.size}</p>
            <h2 id="product-title">{product.name}</h2>
            <p className="product-modal__desc">{product.description}</p>

            <div className="product-modal__block">
              <h3>
                <Sparkles size={15} aria-hidden="true" /> Notas sensoriais
              </h3>
              <ul className="product-modal__chips">
                {product.notes.map((n) => (
                  <li key={n}>{n}</li>
                ))}
              </ul>
            </div>

            <div className="product-modal__block">
              <h3>Ingredientes</h3>
              <p>{product.ingredients.join(' · ')}</p>
            </div>

            <div className="product-modal__buy">
              <div className="product-modal__price">
                <strong>{formatPrice(product.price * qty)}</strong>
                <small>Preço fictício · demonstração</small>
              </div>
              <div className="product-modal__qty" role="group" aria-label="Quantidade">
                <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Diminuir quantidade" disabled={qty <= 1}>
                  <Minus size={16} aria-hidden="true" />
                </button>
                <output aria-live="polite">{qty}</output>
                <button type="button" onClick={() => setQty((q) => Math.min(20, q + 1))} aria-label="Aumentar quantidade">
                  <Plus size={16} aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              className="product-modal__add"
              onClick={() => {
                add(product, qty);
                onClose();
              }}
            >
              <ShoppingBag size={18} aria-hidden="true" />
              Adicionar ao pedido
            </button>
          </div>
        </div>
      )}
    </Modal>
  );
}
