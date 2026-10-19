import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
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

export default function App() {
  const [resetKey, setResetKey] = useState(0);
  const [topCard, setTopCard] = useState('projetos');

  // Detecta quando a tela é pequena.
  const [isMobile, setIsMobile] = useState(
    () => window.matchMedia('(max-width: 768px)').matches
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 768px)');

    const handleScreenChange = (event) => {
      setIsMobile(event.matches);
    };

    setIsMobile(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleScreenChange);

    return () => {
      mediaQuery.removeEventListener('change', handleScreenChange);
    };
  }, []);

  const handleReset = () => {
    setResetKey((prev) => prev + 1);
    setTopCard('projetos');
  };

  return (
    <>
      {!isMobile && (
        <DefButton
          onClick={handleReset}
          className="reset-floating-btn"
        >
          Resetar Posições
        </DefButton>
      )}

      <main className={`appContainer ${isMobile ? 'mobile-layout' : ''}`}>
        <div className="tabs-stack">

          {/* Card Sobre */}
          <motion.div
            key={`sobre-${resetKey}`}
            drag={!isMobile}
            dragConstraints={{
              top: -200,
              left: -200,
              right: 200,
              bottom: 200
            }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setTopCard('sobre')}
            style={{
              zIndex: isMobile ? 'auto' : topCard === 'sobre' ? 3 : 1
            }}
            whileDrag={
              !isMobile
                ? {
                    scale: 1.02,
                    cursor: 'grabbing',
                    transition: { duration: 0 }
                  }
                : undefined
            }
            transition={{ duration: 0 }}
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
                  <nav
                    className="sobre-esquerda"
                    aria-label="Links de contato"
                  >
                    <h2 style={{ color: 'orange', fontSize: '16px', paddingBottom: '8px' }}>Outros links</h2>
                    {contacts.map((contact, index) => (
                      <div key={contact.label}>
                        <a
                          href={contact.href}
                          target={
                            contact.href.startsWith('http')
                              ? '_blank'
                              : undefined
                          }
                          rel={
                            contact.href.startsWith('http')
                              ? 'noreferrer'
                              : undefined
                          }
                        >
                          {contact.icon}
                          {contact.label}
                        </a>

                        {index < contacts.length - 1 && <Divider />}
                      </div>
                    ))}
                  </nav>

                  <section className="sobre-direita">
                    <h2 style={{ fontWeight: 'bold', fontSize: '24px' }}>Sobre mim</h2>

                    <p>
                      Sou designer de produtos com 2 anos de experiência em
                      pesquisa UX e design de produtos digitais. Trabalhei em
                      discovery, entrevistas, arquitetura da informação e
                      prototipação no Figma. Busco oportunidades como product
                      designer, UX/UI designer ou UX researcher. Gosto de
                      assistir séries e aprender novos idiomas.
                    </p>

                    <h2 style={{ color: 'orange', fontSize: '24px' }}>Sou boa nisso!</h2>

                    <div className="skills">
                      {designTools.map((skill) => (
                        <span className="tag-item" key={skill}>
                          {skill}
                        </span>
                      ))}

                      {devSkills.map((skill) => (
                        <span className="tag-item" key={skill}>
                          {skill}
                        </span>
                      ))}

                      {hardSkills.map((skill) => (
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
            drag={!isMobile}
            dragConstraints={{
              top: -200,
              left: -200,
              right: 200,
              bottom: 200
            }}
            dragElastic={0}
            dragMomentum={false}
            onDragStart={() => setTopCard('projetos')}
            style={{
              zIndex: isMobile ? 'auto' : topCard === 'projetos' ? 3 : 1
            }}
            whileDrag={
              !isMobile
                ? {
                    scale: 1.02,
                    cursor: 'grabbing',
                    transition: { duration: 0 }
                  }
                : undefined
            }
            transition={{ duration: 0 }}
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