import { useState } from 'react';
import './SmartImage.css';

/**
 * Imagem com lazy loading, fade-in ao carregar e fallback local automático.
 * Recebe um objeto do catálogo (data/images.js): { src, srcSm, alt, fallback }.
 * Nunca exibe imagem quebrada: se a remota falhar, troca pela local.
 */
export default function SmartImage({
  image,
  sizes = '(max-width: 700px) 100vw, 50vw',
  priority = false,
  position,
  className = '',
  imgClassName = '',
}) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  const useFallback = failed && image.fallback;
  const src = useFallback ? image.fallback : image.src;
  const srcSet =
    !useFallback && image.srcSm && image.srcSm !== image.src ? `${image.srcSm} 700w, ${image.src} 1400w` : undefined;

  const handleError = () => {
    if (!failed && image.fallback) {
      setFailed(true);
      setLoaded(false);
    } else {
      setLoaded(true); // sem fallback: remove o shimmer e mantém o fundo elegante
    }
  };

  return (
    <span className={`smart-image ${loaded ? 'is-loaded' : ''} ${className}`}>
      <img
        key={src}
        src={src}
        srcSet={srcSet}
        sizes={srcSet ? sizes : undefined}
        alt={image.alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchpriority={priority ? 'high' : undefined}
        referrerPolicy="no-referrer"
        onLoad={() => setLoaded(true)}
        onError={handleError}
        className={imgClassName}
        style={position ? { objectPosition: position } : undefined}
      />
    </span>
  );
}
