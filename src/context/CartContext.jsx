import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { useToast } from './ToastContext';

/*
 * Carrinho DEMONSTRATIVO: guarda os itens no navegador e simula a finalização.
 * Não existe pagamento, cadastro nem envio de dados.
 */
const CartContext = createContext(null);
const STORAGE_KEY = 'aroma-coffee:cart';

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const qty = action.qty || 1;
      const found = state.find((i) => i.id === action.item.id);
      if (found) return state.map((i) => (i.id === action.item.id ? { ...i, qty: i.qty + qty } : i));
      return [...state, { id: action.item.id, name: action.item.name, price: action.item.price, qty }];
    }
    case 'inc':
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty + 1 } : i));
    case 'dec':
      return state.map((i) => (i.id === action.id ? { ...i, qty: i.qty - 1 } : i)).filter((i) => i.qty > 0);
    case 'remove':
      return state.filter((i) => i.id !== action.id);
    case 'clear':
      return [];
    default:
      return state;
  }
}

function loadInitial() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
    return Array.isArray(parsed) ? parsed.filter((i) => i && i.id && i.qty > 0) : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial);
  const [isOpen, setIsOpen] = useState(false);
  const [order, setOrder] = useState(null); // pedido demonstrativo concluído
  const { notify } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      /* sem armazenamento: o carrinho funciona só em memória */
    }
  }, [items]);

  const add = useCallback(
    (item, qty = 1) => {
      dispatch({ type: 'add', item, qty });
      notify(`${qty > 1 ? `${qty}× ` : ''}${item.name} adicionado ao pedido`, { action: 'cart' });
    },
    [notify]
  );

  const value = useMemo(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);
    return {
      items,
      count,
      total,
      isOpen,
      order,
      add,
      inc: (id) => dispatch({ type: 'inc', id }),
      dec: (id) => dispatch({ type: 'dec', id }),
      remove: (id) => dispatch({ type: 'remove', id }),
      clear: () => dispatch({ type: 'clear' }),
      open: () => setIsOpen(true),
      close: () => {
        setIsOpen(false);
        setOrder(null);
      },
      // Simula a finalização: gera um número fictício e esvazia o carrinho.
      checkout: () => {
        const code = `AR-${String(Math.floor(1000 + Math.random() * 9000))}`;
        setOrder({ code, total, count });
        dispatch({ type: 'clear' });
      },
    };
  }, [items, isOpen, order, add]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart precisa estar dentro de <CartProvider>');
  return ctx;
}
