import { FaBehance, FaGithub, FaLinkedin } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

import Card from '../../components/Card/Card.jsx';
import IconGallery from '../../components/Icon-Image-Data.jsx';
import Divider from '../../components/Divider/Divider.jsx';
import ProjectCard from '../../components/Project-Card/Project-Card.jsx';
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
  'Expo',
];

const hardSkills = [
  'Design Gráfico',
  'Design de Interface',
  'Web Design',
  'Mobile Design',
  'Experiência do Usuário (UX)',
  'Processos de Design',
  'Teste de Usabilidade',
  'Comunicação visual',
];

export default function App() {
  return (
    <div className="appContainer">
      <div className="contentCol">
        <div className="contentRow">
          <Card title="Sobre">
            <main>
              <h2>Olá, me chamo Lara Maria!</h2>

              <p>
                Desenvolvedora Front-end e UX/UI Designer apaixonada por criar
                interfaces intuitivas, acessíveis e com personalidade visual
                marcante.
              </p>

              <h2>Hard Skills</h2>

              <section>
                <div className="icon-container">
                  {designTools.map((item) => (
                    <div key={item} className="tag-item">
                      {item}
                    </div>
                  ))}

                  <span className="tag-divider">|</span>

                  {devSkills.map((item) => (
                    <div key={item} className="tag-item">
                      {item}
                    </div>
                  ))}

                  <span className="tag-divider">|</span>

                  {hardSkills.map((item) => (
                    <div key={item} className="tag-item">
                      {item}
                    </div>
                  ))}
                </div>
              </section>
            </main>
          </Card>

          <div className="profileFrame">
            <div className="image-container">
              <img
                className="frame-overlay"
                src="https://res.cloudinary.com/mwshocat/image/upload/v1786387228/frame.webp"
                alt="Overlay Frame"
              />
              <IconGallery />
            </div>

            <div className="profileContent">
              <main>
                <h1>Lara Maria</h1>
                <h3>
                  Design Digital | Product Designer | UX/UI Designer |
                  UX Researcher | Desenvolvimento Front-end
                </h3>
              </main>

              <Divider />

              <a href="mailto:laramariagurgel0@gmail.com">
                <MdEmail /> Email
              </a>

              <Divider />

              <a
                href="https://www.linkedin.com/in/laramgurgel/"
                target="_blank"
                rel="noreferrer"
              >
                <FaLinkedin /> LinkedIn
              </a>

              <Divider />

              <a
                href="https://github.com/laralara1116"
                target="_blank"
                rel="noreferrer"
              >
                <FaGithub /> GitHub
              </a>

              <Divider />

              <a
                href="https://www.behance.net/laramariagurgel"
                target="_blank"
                rel="noreferrer"
              >
                <FaBehance /> Behance
              </a>
            </div>
          </div>
        </div>

        <div className="projects-container">
          <span className="title">Projetos</span>
          <div className="projects-wrapper">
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
          </div>
        </div>
      </div>
    </div>
  );
}