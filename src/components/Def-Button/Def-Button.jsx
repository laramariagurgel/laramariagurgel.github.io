import './def-button.css';

export default function DefButton({
  children = 'Ver projeto',
  onClick,
  href,
  target,
  rel,
  disabled = false,
  className = '', // Aceita classes adicionais
}) {
  const combinedClasses = `project-button ${className}`.trim();

  if (href) {
    return (
      <a className={combinedClasses} href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button
      className={combinedClasses}
      onClick={onClick}
      disabled={disabled}
      type="button"
    >
      {children}
    </button>
  );
}