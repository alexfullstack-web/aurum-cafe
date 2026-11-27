import { useEffect } from 'react';

// Contador compartilhado: vários painéis podem travar a rolagem ao mesmo tempo
// sem que o fechamento de um destrave a página enquanto outro continua aberto.
let lockCount = 0;

/** Trava a rolagem da página enquanto um painel (menu/carrinho) está aberto. */
export function useBodyLock(locked) {
  useEffect(() => {
    if (!locked) return undefined;
    lockCount += 1;
    document.body.classList.add('is-locked');
    return () => {
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) document.body.classList.remove('is-locked');
    };
  }, [locked]);
}
