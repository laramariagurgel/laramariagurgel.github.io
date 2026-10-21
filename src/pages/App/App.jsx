import { useState, useEffect, useRef } from 'react';
import { motion, useMotionValue, useDragControls } from 'framer-motion';
import { FaBehance, FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

import Card from '../../components/Card/Card.jsx';
import IconGallery from '../../components/Icon-Image-Data.jsx';
import Divider from '../../components/Divider/Divider.jsx';
import ProjectCard from '../../components/Project-Card/Project-Card.jsx';
import DefButton from '../../components/Def-Button/Def-Button.jsx';
import { projectData } from '../../components/project-data.js';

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
    label: 'Email'
  },
  {
    href: 'https://www.linkedin.com/in/laramgurgel/',
    icon: <FaLinkedin />,
    label: 'LinkedIn'
  },
  {
    href: 'https://github.com/laralara1116',
    icon: <FaGithub />,
    label: 'GitHub'
  },
  {
    href: 'https://www.behance.net/laramariagurgel',
    icon: <FaBehance />,
    label: 'Behance'
  }
];

/**
 * Mantém o card dentro da página enquanto ele é arrastado.
 * Usa as dimensões da página medidas no início do arrastar (bounds),
 * para a área não crescer conforme o card é puxado para baixo.
 */
const keepInsidePage = (element, x, y, bounds) => {
  if (!element) return;

  const rect = element.getBoundingClientRect();
  const left = rect.left + window.scrollX;
  const right = rect.right + window.scrollX;
  const top = rect.top + window.scrollY;
  const bottom = rect.bottom + window.scrollY;

  let dx = 0;
  let dy = 0;

  if (right > bounds.width) dx = bounds.width - right;
  if (left + dx < 0) dx = -left;

  if (bottom > bounds.height) dy = bounds.height - bottom;
  if (top + dy < 0) dy = -top;

  if (dx) x.set(x.get() + dx);
  if (dy) y.set(y.get() + dy);
};

export default function App() {
  const [resetKey, setResetKey] = useState(0);
  const [topCard, setTopCard] = useState('projetos');

  // Posição de cada card e referência ao elemento, para limitar o arraste
  const sobreX = useMotionValue(0);
  const sobreY = useMotionValue(0);
  const projetosX = useMotionValue(0);
  const projetosY = useMotionValue(0);
  const sobreControls = useDragControls();
  const projetosControls = useDragControls();
  const sobreRef = useRef(null);
  const projetosRef = useRef(null);
  const bounds = useRef({ width: 0, height: 0 });

  // Detecta quando a tela é pequena.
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

  // O arraste só começa ao clicar na parte azul (barra de título e bordas),
  // nunca no conteúdo branco (.maincard).
  const dragProps = (name, ref, x, y, controls) => ({
    ref,
    drag: !isMobile,
    dragListener: false,
    dragControls: controls,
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
      // Mede a página uma vez no início do arraste
      bounds.current = {
        width: document.documentElement.clientWidth,
        height: Math.max(
          document.documentElement.scrollHeight,
          window.innerHeight
        )
      };
    },
    onDrag: () => keepInsidePage(ref.current, x, y, bounds.current),
    style: { x, y, zIndex: isMobile ? 'auto' : topCard === name ? 3 : 1 },
    whileDrag: !isMobile
      ? { scale: 1.02, cursor: 'grabbing', transition: { duration: 0 } }
      : undefined,
    transition: { duration: 0 }
  });

  return (
    <>
      {!isMobile && (
        <DefButton onClick={handleReset} className="reset-floating-btn">
          Resetar Posições
        </DefButton>
      )}

      <main className={`appContainer ${isMobile ? 'mobile-layout' : ''}`}>
        <div className="tabs-stack">
          {/* Card Sobre */}
          <motion.div
            key={`sobre-${resetKey}`}
            {...dragProps('sobre', sobreRef, sobreX, sobreY, sobreControls)}
            className="tab-card tab-1"
          >
            <Card title="Sobre">
              <section className="sobre">
                <header className="sobre-topo">
                  <div className="image-container">
                    <div className="avatar-content">
                      <IconGallery />
                    </div>

                    <img
                      className="frame-overlay"
                      src="https://res.cloudinary.com/mwshocat/image/upload/v1790622663/frame.png"
                      alt="Moldura da foto"
                    />
                  </div>

                  <div className="sobre-topo-texto">
                    <h2>Lara Maria</h2>

                    <h3>
                      Design Digital | Product Designer | UX/UI Designer |
                      UX Researcher | Desenvolvimento Front-end
                    </h3>
                  </div>
                </header>

                <div className="sobre-base">
                  <nav className="sobre-esquerda" aria-label="Links de contato">
                    <h2 className="sobre-esquerda-titulo">Outros links</h2>

                    {contacts.map((contact, index) => {
                      const isExternal = contact.href.startsWith('http');

                      return (
                        <div key={contact.label}>
                          <a
                            href={contact.href}
                            target={isExternal ? '_blank' : undefined}
                            rel={isExternal ? 'noreferrer' : undefined}
                          >
                            {contact.icon}
                            {contact.label}
                          </a>

                          {index < contacts.length - 1 && <Divider />}
                        </div>
                      );
                    })}
                  </nav>

                  <section className="sobre-direita">
                    <h2 className="sobre-titulo">Sobre mim</h2>

                    <p>
                      Sou designer de produtos com 2 anos de experiência em
                      pesquisa UX e design de produtos digitais. Trabalhei em
                      discovery, entrevistas, arquitetura da informação e
                      prototipação no Figma. Busco oportunidades como product
                      designer, UX/UI designer ou UX researcher. Gosto de
                      assistir séries e aprender novos idiomas.
                    </p>

                    <h2 className="sobre-titulo sobre-titulo-destaque">
                      Sou boa nisso!
                    </h2>

                    <div className="skills">
                      {allSkills.map((skill) => (
                        <span className="tag-item" key={skill}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </section>
                </div>
              </section>
            </Card>
          </motion.div>

          {/* Card Projetos */}
          <motion.div
            key={`projetos-${resetKey}`}
            {...dragProps('projetos', projetosRef, projetosX, projetosY, projetosControls)}
            className="tab-card tab-2"
          >
            <Card title="Projetos">
              <section className="projects-wrapper">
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