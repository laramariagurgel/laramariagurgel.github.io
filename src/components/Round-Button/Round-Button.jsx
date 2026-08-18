import './round-button.css';

export default function RoundButton({ onClick, children, className = '' }) {
  return (
    <button
      className={`arrowbutton ${className}`}
      onClick={onClick}
      type="button"
    >
      {children}
    </button>
  );
}