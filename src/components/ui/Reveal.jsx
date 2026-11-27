import { useInView } from '../../hooks/useInView';
import './Reveal.css';

/**
 * Scroll reveal: o conteúdo surge suavemente quando entra na tela.
 * effect: "up" | "fade" | "left" | "right" | "zoom"
 */
export default function Reveal({ as: Tag = 'div', effect = 'up', delay = 0, className = '', children, style, ...rest }) {
  const [ref, inView] = useInView();
  return (
    <Tag
      ref={ref}
      className={`reveal reveal--${effect} ${inView ? 'is-visible' : ''} ${className}`}
      style={{ '--reveal-delay': `${delay}ms`, ...style }}
      {...rest}
    >
      {children}
    </Tag>
  );
}
