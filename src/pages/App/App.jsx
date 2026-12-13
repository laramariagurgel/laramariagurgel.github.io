import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useDragControls } from 'framer-motion';
import { FaBehance, FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

import Card from '../../components/Card/Card.jsx';
import IconGallery from '../../components/Icon-Image-Data.jsx';
import Divider from '../../components/Divider/Divider.jsx';
import ProjectCard from '../../components/Project-Card/Project-Card.jsx';
import T from '../../components/T.jsx';
import { useLanguage, useTranslatedText } from '../../context/LanguageContext.jsx';
import { projectData } from '../../components/project-data.js';
import tituloImg from '../../assets/titulo.png';

import './app.css';

const designTools = ['Figma', 'Adobe (Photoshop, Illustrator, XD)'];

const devSkills = [
  'JavaScript',
  'TypeScript',
  'HTML',
  'CSS',
  'SQL',
  'Firebase',
  'Cloudinary',
  'React & React Native',
  'Node.js',
  'Git',
  'Expo'
];

const hardSkills = [
  'Design Gráfico',
  'Design de Interface',
  'Web Design',
  'Mobile Design',
  'Experiência do Usuário (UX)',
  'Processos de Design',
  'Teste de Usabilidade',
  'Comunicação visual'
];

const allSkills = [...designTools, ...devSkills, ...hardSkills];

const contacts = [
  {
    href: 'mailto:laramariagurgel0@gmail.com',
    icon: <MdEmail />,
    label: 'Email',
    sublabel: 'laramariagurgel0@gmail.com'
  },
  {
    href: 'https://www.linkedin.com/in/laramgurgel/',
    icon: <FaLinkedin />,
    label: 'LinkedIn',
    sublabel: 'in/laramgurgel'
  },
  {
    href: 'https://github.com/laralara1116',
    icon: <FaGithub />,
    label: 'GitHub',
    sublabel: 'laralara1116'
  },
  {
    href: 'https://www.behance.net/laramariagurgel',
    icon: <FaBehance />,
    label: 'Behance',
    sublabel: 'laramariagurgel'
  }
];

function FlagBrazil() {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flag-svg"
      aria-hidden="true"
    >
      <rect width="24" height="16" rx="2" fill="#009B3A" />
      <polygon points="12,2.2 21.4,8 12,13.8 2.6,8" fill="#FFDF00" />
      <circle cx="12" cy="8" r="3.4" fill="#002776" />
      <path
        d="M8.8 7.4C10.8 6.8 13.2 7.1 15.2 8.3"
        stroke="#FFFFFF"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}

function FlagUS() {
  return (
    <svg
      width="20"
      height="14"
      viewBox="0 0 24 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="flag-svg"
      aria-hidden="true"
    >
      <rect width="24" height="16" rx="2" fill="#FFFFFF" />
      <rect y="0" width="24" height="2.28" fill="#B22234" />
      <rect y="4.57" width="24" height="2.28" fill="#B22234" />
      <rect y="9.14" width="24" height="2.28" fill="#B22234" />
      <rect y="13.71" width="24" height="2.29" fill="#B22234" />
      <rect width="10.5" height="9.14" fill="#3C3B6E" />
      <circle cx="2.6" cy="2.3" r="0.85" fill="#FFFFFF" />
      <circle cx="5.25" cy="2.3" r="0.85" fill="#FFFFFF" />
      <circle cx="7.9" cy="2.3" r="0.85" fill="#FFFFFF" />
      <circle cx="3.9" cy="4.6" r="0.85" fill="#FFFFFF" />
      <circle cx="6.55" cy="4.6" r="0.85" fill="#FFFFFF" />
      <circle cx="2.6" cy="6.9" r="0.85" fill="#FFFFFF" />
      <circle cx="5.25" cy="6.9" r="0.85" fill="#FFFFFF" />
      <circle cx="7.9" cy="6.9" r="0.85" fill="#FFFFFF" />
    </svg>
  );
}

function WindowsResetIcon() {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="skeuo-icon-svg"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="arrowBlueGrad"
          x1="12"
          y1="8"
          x2="52"
          y2="56"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#7CE3FF" />
          <stop offset="45%" stopColor="#1D8FE1" />
          <stop offset="100%" stopColor="#0A4B94" />
        </linearGradient>

        <linearGradient
          id="arrowGloss"
          x1="32"
          y1="6"
          x2="32"
          y2="34"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
        </linearGradient>

        <filter id="skeuoShadow" x="-15%" y="-15%" width="130%" height="135%">
          <feDropShadow
            dx="0"
            dy="3"
            stdDeviation="2.5"
            floodColor="#000000"
            floodOpacity="0.55"
          />
        </filter>
      </defs>

      <g filter="url(#skeuoShadow)">
        <path
          d="M16 28C16 19.163 23.163 12 32 12C37.2 12 41.82 14.48 44.75 18.32L40 23H54V9L49.1 13.9C45.02 9.07 38.88 6 32 6C19.85 6 10 15.85 10 28H16Z"
          fill="url(#arrowBlueGrad)"
          stroke="#08366D"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M15.2 26C15.9 17.5 23.1 11 32 11C37.6 11 42.5 13.6 45.6 17.7L49.5 13.8C45.4 9.2 39.1 6.5 32 6.5C20.4 6.5 11 15.6 10.6 26H15.2Z"
          fill="url(#arrowGloss)"
        />

        <path
          d="M48 36C48 44.837 40.837 52 32 52C26.8 52 22.18 49.52 19.25 45.68L24 41H10V55L14.9 50.1C18.98 54.93 25.12 58 32 58C44.15 58 54 48.15 54 36H48Z"
          fill="url(#arrowBlueGrad)"
          stroke="#08366D"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M48.8 38C48.1 46.5 40.9 53 32 53C26.4 53 21.5 50.4 18.4 46.3L14.5 50.2C18.6 54.8 24.9 57.5 32 57.5C43.6 57.5 53 48.4 53.4 38H48.8Z"
          fill="url(#arrowGloss)"
        />
      </g>
    </svg>
  );
}

const keepInsideViewport = (element, x, y, viewportBounds) => {
  if (!element) return;

  const rect = element.getBoundingClientRect();
  const padding = 8;

  let dx = 0;
  let dy = 0;

  if (rect.right > viewportBounds.width - padding) {
    dx = viewportBounds.width - padding - rect.right;
  }
  if (rect.left + dx < padding) {
    dx = padding - rect.left;
  }

  if (rect.bottom > viewportBounds.height - padding) {
    dy = viewportBounds.height - padding - rect.bottom;
  }
  if (rect.top + dy < padding) {
    dy = padding - rect.top;
  }

  if (dx) x.set(x.get() + dx);
  if (dy) y.set(y.get() + dy);
};

export default function App() {
  const { lang, setLang } = useLanguage();
  const { text: sobreTitle } = useTranslatedText('Sobre');
  const { text: projetosTitle } = useTranslatedText('Projetos');
  const { text: frameAlt } = useTranslatedText('Moldura da foto');
  const { text: resetLabel } = useTranslatedText('Resetar posições');

  const [resetKey, setResetKey] = useState(0);
  const [topCard, setTopCard] = useState('projetos');

  const sobreX = useMotionValue(0);
  const sobreY = useMotionValue(0);
  const projetosX = useMotionValue(0);
  const projetosY = useMotionValue(0);
  const sobreControls = useDragControls();
  const projetosControls = useDragControls();
  const sobreRef = useRef(null);
  const projetosRef = useRef(null);
  const bounds = useRef({ width: 0, height: 0 });

  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 768px)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');
    const handleScreenChange = (event) => setIsMobile(event.matches);

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleScreenChange);

    return () => mediaQuery.removeEventListener('change', handleScreenChange);
  }, []);

  const handleReset = () => {
    [sobreX, sobreY, projetosX, projetosY].forEach((value) => value.set(0));
    setResetKey((prev) => prev + 1);
    setTopCard('projetos');
  };

  const dragProps = (name, ref, x, y, controls) => ({
    ref,
    drag: !isMobile,
    dragListener: false,
    dragControls: controls,
    onPointerDownCapture: () => {
      if (!isMobile) setTopCard(name);
    },
    onPointerDown: (event) => {
      if (isMobile || event.button !== 0) return;
      if (event.target.closest('.maincard')) return;
      event.preventDefault();
      controls.start(event);
    },
    dragElastic: 0,
    dragMomentum: false,
    onDragStart: () => {
      setTopCard(name);
      bounds.current = {
        width: window.innerWidth,
        height: window.innerHeight
      };
    },
    onDrag: () => keepInsideViewport(ref.current, x, y, bounds.current),
    style: { x, y, zIndex: isMobile ? 'auto' : topCard === name ? 3 : 1 },
    whileDrag: !isMobile
      ? { scale: 1.02, cursor: 'grabbing', transition: { duration: 0 } }
      : undefined,
    transition: { duration: 0 }
  });

  return (
    <>
      <div className="lang-buttons-dock" role="group" aria-label="Idioma / Language">
        <button
          type="button"
          onClick={() => setLang('pt')}
          aria-pressed={lang === 'pt'}
          className={`skeuo-lang-btn ${lang === 'pt' ? 'is-active' : ''}`}
          title="Português (PT-BR)"
        >
          <FlagBrazil />
          <span>PT-BR</span>
        </button>

        <button
          type="button"
          onClick={() => setLang('en')}
          aria-pressed={lang === 'en'}
          className={`skeuo-lang-btn ${lang === 'en' ? 'is-active' : ''}`}
          title="English (EN)"
        >
          <FlagUS />
          <span>EN</span>
        </button>
      </div>

      {!isMobile && (
        <button
          type="button"
          onClick={handleReset}
          className="reset-shortcut-btn"
          title={resetLabel}
        >
          <span className="reset-shortcut-icon">
            <WindowsResetIcon />
          </span>
          <span className="reset-shortcut-label">
            <T>Resetar posições</T>
          </span>
        </button>
      )}

      <main className={`appContainer ${isMobile ? 'mobile-layout' : ''}`}>
        <div className="tabs-stack">
          <motion.div
            key={`sobre-${resetKey}`}
            {...dragProps('sobre', sobreRef, sobreX, sobreY, sobreControls)}
            className="tab-card tab-1"
          >
            <Card title={sobreTitle}>
              <section className="sobre msn-sobre">
                <header className="sobre-topo msn-header">
                  <div className="msn-avatar-frame">
                    <div className="image-container">
                      <div className="avatar-content">
                        <IconGallery />
                      </div>

                      <img
                        className="frame-overlay"
                        src="https://res.cloudinary.com/mwshocat/image/upload/v1790622663/frame.png"
                        alt={frameAlt}
                      />
                    </div>
                  </div>

                  <div className="sobre-topo-texto msn-profile-info">
                    <div className="msn-name-row">
                      <h2>Lara Maria</h2>
                      <span className="msn-status">
                        (<T>Online</T>)
                      </span>
                    </div>

                    <h3>
                      <T>
                        Design Digital | Product Designer | UX/UI Designer | UX
                        Researcher | Front-end
                      </T>
                    </h3>
                  </div>

                  <div className="msn-hill-decor" aria-hidden="true" />
                </header>

                <div className="sobre-base msn-body">
                  <nav className="sobre-esquerda msn-contacts" aria-label="Links de contato">
                    <h2 className="sobre-esquerda-titulo">
                      <T>Outros links</T>
                    </h2>

                    {contacts.map((contact, index) => {
                      const isExternal = contact.href.startsWith('http');

                      return (
                        <div key={contact.label} className="msn-contact-item">
                          <a
                            href={contact.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noreferrer' : undefined}
                          >
                            <span className="msn-contact-icon">{contact.icon}</span>
                            <span className="msn-contact-text">
                              <strong>
                                <T>{contact.label}</T>
                              </strong>
                              <small>{contact.sublabel}</small>
                            </span>
                          </a>

                          {index < contacts.length - 1 && <Divider />}
                        </div>
                      );
                    })}
                  </nav>

                  <section className="sobre-direita msn-content">
                    <h2 className="sobre-titulo">
                      <T>Sobre mim</T>
                    </h2>

                    <p>
                      <T>
                        Sou designer de produtos com 2 anos de experiência em
                        pesquisa UX e design de produtos digitais. Trabalhei em
                        discovery, entrevistas, arquitetura da informação e
                        prototipação no Figma. Busco oportunidades como product
                        designer, UX/UI designer ou UX researcher. Gosto de
                        assistir séries e aprender novos idiomas.
                      </T>
                    </p>

                    <h2 className="sobre-titulo sobre-titulo-destaque">
                      <T>Sou boa nisso!</T>
                    </h2>

                    <div className="skills">
                      {allSkills.map((skill) => (
                        <span className="tag-item" key={skill}>
                          <T>{skill}</T>
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </section>
            </Card>
          </motion.div>

          <motion.div
            key={`projetos-${resetKey}`}
            {...dragProps(
              'projetos',
              projetosRef,
              projetosX,
              projetosY,
              projetosControls
            )}
            className="tab-card tab-2"
          >
            <Card title={projetosTitle}>
              <section className="projects-wrapper y2k-projects-stage">
                <header className="projects-header">
                  <img
                    src={tituloImg}
                    alt={projetosTitle}
                    className="projects-title-img"
                  />
                </header>

                {projectData.map((project) => (
                  <ProjectCard
                    key={project.id}
                    id={project.id}
                    title={project.title}
                    category={project.category}
                    overview={project.overview}
                    tags={project.tags}
                    url={project.cover}
                  />
                ))}
              </section>
            </Card>
          </motion.div>
        </div>
      </main>
    </>
  );
}