import { useState, useEffect, useRef } from 'react';
import { MdPhotoCamera } from 'react-icons/md';
import './icon-img-data.css';

const modules = import.meta.glob(
  '../assets/icons/*.{jpg,png,jpeg,webp}',
  { eager: true, import: 'default' }
);

const iconsList = Object.entries(modules).map(([path, src], index) => {
  const fileName =
    path.split('/').pop()?.replace(/\.[^/.]+$/, '') || `Ícone ${index + 1}`;
  const cleanLabel = fileName
    .replace(/[-_]+/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return {
    id: path,
    fileName: fileName.toLowerCase(),
    label: cleanLabel,
    src
  };
});

function findDefaultIconIndex() {
  if (!iconsList.length) return 0;

  const preferredKeywords = [
    'default',
    'padrao',
    'padrão',
    'meu',
    'eu',
    'avatar',
    'perfil',
    'lara'
  ];
  const foundIndex = iconsList.findIndex((item) =>
    preferredKeywords.some((keyword) => item.fileName.includes(keyword))
  );

  return foundIndex !== -1 ? foundIndex : 0;
}

export default function IconGallery() {
  const defaultIndex = findDefaultIconIndex();
  const [selectedIdx, setSelectedIdx] = useState(defaultIndex);
  const [isOpen, setIsOpen] = useState(false);
  const wrapperRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen]);

  if (!iconsList.length) {
    return <div className="empty-message">Sem ícones</div>;
  }

  const currentIcon = iconsList[selectedIdx] || iconsList[0];

  const handleToggleDropdown = (event) => {
    event.stopPropagation();
    setIsOpen((prev) => !prev);
  };

  const handleSelectIcon = (event, index) => {
    event.stopPropagation();
    setSelectedIdx(index);
    setIsOpen(false);
  };

  return (
    <div ref={wrapperRef} className="ig-root">
      <div className="igcontainer">
        <img src={currentIcon.src} alt="Ícone de perfil" loading="lazy" />

        {iconsList.length > 1 && (
          <button
            type="button"
            className={`ig-picker-btn ${isOpen ? 'is-open' : ''}`}
            onClick={handleToggleDropdown}
            onPointerDown={(event) => event.stopPropagation()}
            title="Trocar foto de perfil"
            aria-label="Trocar foto de perfil"
            aria-expanded={isOpen}
          >
            <MdPhotoCamera />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          className="ig-dropdown"
          role="menu"
          onPointerDown={(event) => event.stopPropagation()}
        >
          <div className="ig-dropdown-header">Escolher ícone</div>
          <div className="ig-dropdown-list">
            {iconsList.map((icon, index) => {
              const isSelected = index === selectedIdx;

              return (
                <button
                  key={icon.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  className={`ig-dropdown-item ${isSelected ? 'is-selected' : ''}`}
                  onClick={(event) => handleSelectIcon(event, index)}
                >
                  <img
                    src={icon.src}
                    alt={icon.label}
                    className="ig-dropdown-thumb"
                  />
                  <span className="ig-dropdown-label">{icon.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}