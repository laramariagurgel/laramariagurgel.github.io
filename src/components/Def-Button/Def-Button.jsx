import './def-button.css';

export default function DefButton({
  children = 'Ver projeto',
  onClick,
  href,
  target,
  rel,
}) {
  if (href) {
    return (
      <a className="project-button" href={href} target={target} rel={rel}>
        {children}
      </a>
    );
  }

  return (
    <button className="project-button" onClick={onClick}>
      {children}
    </button>
  );
}