import { useEffect, useState } from 'react';
import { Check, Eye, Plus } from 'lucide-react';
import SmartImage from '../ui/SmartImage';
import { formatPrice } from '../../data/menu';
import { useCart } from '../../context/CartContext';
import './MenuCard.css';

export default function MenuCard({ product, index, onDetails }) {
  const { add } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (!added) return undefined;
    const t = setTimeout(() => setAdded(false), 1400);
    return () => clearTimeout(t);
  }, [added]);

  return (
    <article className="menu-card" style={{ '--i': index }}>
      <button type="button" className="menu-card__media" onClick={() => onDetails(product)} aria-label={`Ver detalhes de ${product.name}`}>
        <SmartImage image={product.image} position={product.imagePosition} sizes="(max-width: 640px) 92vw, (max-width: 1024px) 45vw, 380px" />
        {product.tag && <span className="menu-card__tag">{product.tag}</span>}
        <span className="menu-card__peek" aria-hidden="true">
          <Eye size={16} /> Ver detalhes
        </span>
      </button>

      <div className="menu-card__body">
        <div className="menu-card__head">
          <h3 className="menu-card__name">{product.name}</h3>
          <span className="menu-card__price">{formatPrice(product.price)}</span>
        </div>
        <p className="menu-card__desc">{product.short}</p>
        <div className="menu-card__actions">
          <button type="button" className="menu-card__link" onClick={() => onDetails(product)}>
            Detalhes
          </button>
          <button
            type="button"
            className={`menu-card__add ${added ? 'is-added' : ''}`}
            onClick={() => {
              add(product);
              setAdded(true);
            }}
            aria-label={`Adicionar ${product.name} ao pedido`}
          >
            {added ? <Check size={17} aria-hidden="true" /> : <Plus size={17} aria-hidden="true" />}
            <span>{added ? 'Adicionado' : 'Adicionar'}</span>
          </button>
        </div>
      </div>
    </article>
  );
}
