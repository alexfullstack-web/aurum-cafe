import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const ToastContext = createContext(null);

/** Avisos rápidos (feedback visual de ações e de links demonstrativos). */
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), toast.duration || 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const notify = useCallback((text, options = {}) => {
    setToast({ id: Date.now() + Math.random(), text, ...options });
  }, []);

  const value = useMemo(() => ({ toast, notify, dismiss: () => setToast(null) }), [toast, notify]);
  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>;
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast precisa estar dentro de <ToastProvider>');
  return ctx;
}
