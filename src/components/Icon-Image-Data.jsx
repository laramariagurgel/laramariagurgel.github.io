import { useState } from 'react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import RoundButton from './Round-Button/Round-Button.jsx';
import './icon-img-data.css';

const modules = import.meta.glob(
  '../assets/icons/*.{jpg,png,jpeg,webp}',
  { eager: true, import: 'default' }
);

const imgs = Object.values(modules);

export default function IconGallery() {
  const [idx, setIdx] = useState(() => {
    if (!imgs.length) return 0;
    return Math.floor(Math.random() * imgs.length);
  });

  const prev = () => {
    if (!imgs.length) return;
    setIdx((curr) => (curr === 0 ? imgs.length - 1 : curr - 1));
  };

  const next = () => {
    if (!imgs.length) return;
    setIdx((curr) => (curr + 1) % imgs.length);
  };

  if (!imgs.length) {
    return <div className="empty-message">Sem ícones</div>;
  }

  return (
    <div className="igcontainer">
      <RoundButton onClick={prev}>
        <FaChevronLeft />
      </RoundButton>

      <img src={imgs[idx]} alt="Ícone de perfil" loading="lazy" />

      <RoundButton onClick={next}>
        <FaChevronRight />
      </RoundButton>
    </div>
  );
}