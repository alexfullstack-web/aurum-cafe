import './Button.css';

/**
 * Botão reutilizável. Renderiza <a> quando recebe "href", senão <button>.
 * Variantes: primary (dourado), ghost (contorno), dark (para fundos claros).
 */
export default function Button({
  children,
  href,
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'right',
  external = false,
  className = '',
  ...rest
}) {
  const classes = `btn btn--${variant} btn--${size} ${className}`;
  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon className="btn__icon" size={18} aria-hidden="true" />}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && <Icon className="btn__icon" size={18} aria-hidden="true" />}
    </>
  );

  if (href) {
    const extProps = external ? { target: '_blank', rel: 'noopener noreferrer' } : {};
    return (
      <a href={href} className={classes} {...extProps} {...rest}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}
