import { Link } from 'react-router-dom';
import './ActionButton.css';

export default function ActionButton({
  children,
  to,
  onClick,
  type = 'button',
  variant = 'gold',
  size = 'arrow',
  icon,
  disabled = false,
  className = '',
  ariaLabel,
}) {
  const classes = [
    'action-btn',
    `action-btn--${variant}`,
    `action-btn--${size}`,
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const content = (
    <>
      <span>{children}</span>
      {icon ? <img src={icon} alt="" aria-hidden="true" className="action-btn__icon" /> : null}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} onClick={onClick} aria-label={ariaLabel}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      onClick={onClick}
      disabled={disabled}
      aria-label={ariaLabel}
    >
      {content}
    </button>
  );
}
