import { useRef, useState } from 'react';
import { FaX } from 'react-icons/fa6';
import './card.css';

function formatCardUrl(title = '') {
  const slug =
    title
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '') ||
    'pagina';

  return `http://www.${slug}.com/`;
}

export default function Card({ title, children, onClose, closeLabel = 'Fechar janela' }) {
  const addressUrl = formatCardUrl(title);
  const wrapperRef = useRef(null);
  const [size, setSize] = useState({ width: null, height: null });
  const [isResizing, setIsResizing] = useState(false);

  const handleResizeStart = (event) => {
    if (event.button !== 0 || !wrapperRef.current) return;
    event.preventDefault();
    event.stopPropagation();

    const rect = wrapperRef.current.getBoundingClientRect();
    const startX = event.clientX;
    const startY = event.clientY;
    const startWidth = rect.width;
    const startHeight = rect.height;

    const minWidth = 300;
    const minHeight = 230;
    const maxWidth = window.innerWidth - rect.left - 12;
    const maxHeight = window.innerHeight - rect.top - 12;

    // Enquanto arrasta, iframes (ex.: tela do notebook) não capturam o ponteiro
    setIsResizing(true);

    const onPointerMove = (moveEvent) => {
      const nextWidth = Math.min(
        Math.max(minWidth, startWidth + (moveEvent.clientX - startX)),
        Math.max(minWidth, maxWidth)
      );
      const nextHeight = Math.min(
        Math.max(minHeight, startHeight + (moveEvent.clientY - startY)),
        Math.max(minHeight, maxHeight)
      );

      setSize({
        width: `${nextWidth}px`,
        height: `${nextHeight}px`
      });
    };

    const onPointerUp = () => {
      setIsResizing(false);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
    };

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
  };

  const wrapperStyle = {
    ...(size.width ? { width: size.width, maxWidth: 'none' } : {}),
    ...(size.height ? { height: size.height, maxHeight: 'none' } : {})
  };

  return (
    <div
      ref={wrapperRef}
      className={`card-wrapper ${isResizing ? 'is-resizing' : ''}`}
      style={wrapperStyle}
    >
      <span className="tittle">{title}</span>

      {onClose && (
        <button
          type="button"
          className="card-close"
          onClick={onClose}
          aria-label={closeLabel}
          title={closeLabel}
        >
          <FaX aria-hidden="true" />
        </button>
      )}

      <div className="maincard">
        <div className="address-bar" aria-label={`Endereço de ${title}`}>
          <span className="address-bar-text">{addressUrl}</span>
        </div>

        <div className="cardcontent">{children}</div>
      </div>

      <div
        className="resize-handle"
        onPointerDown={handleResizeStart}
        title="Arraste para redimensionar"
        aria-hidden="true"
      />
    </div>
  );
}