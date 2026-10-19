import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaX } from 'react-icons/fa6';
import { projectData } from '../../components/project-data.js';
import Card from '../../components/Card/Card.jsx';
import DefButton from '../../components/Def-Button/Def-Button.jsx';

import './project.css';

export default function Project() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [isClosing, setIsClosing] = useState(false);

  const project = projectData.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleGoBack = (event) => {
    event?.preventDefault();

    if (isClosing) return;

    setIsClosing(true);

    window.setTimeout(() => {
      navigate('/');
    }, 250); // Deve corresponder ao tempo da animação CSS (.closing)
  };

  const BackButton = () => (
    <Link
      to="/"
      className="back-button"
      aria-label="Fechar janela"
      onClick={handleGoBack}
      aria-disabled={isClosing}
    >
      <FaX className="back-icon" /> Fechar
    </Link>
  );

  if (!project) {
    return (
      <div className="project-wrapper">
        <div className={`project-container ${isClosing ? 'closing' : 'opening'}`}>
          <span className="title">Projeto</span>
          <BackButton />
          <h2>Projeto não encontrado!</h2>
        </div>
      </div>
    );
  }

  const getFigmaEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('figma.com/embed')) return url;

    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  };

  const previewUrl = project.linkSite
    ? project.linkSite
    : project.linkFigma
      ? getFigmaEmbedUrl(project.linkFigma)
      : null;

  return (
    <Card title="Projeto">
      <div className="project-wrapper">
        <div className={`project-container ${isClosing ? 'closing' : 'opening'}`}>
          <header className="project-header">
            <BackButton />

            {project.category && (
              <span className="project-category-badge">
                {project.category}
              </span>
            )}

            <h1>{project.title}</h1>

            {project.tags && project.tags.length > 0 && (
              <ul className="tags-list">
                {project.tags.map((tag) => (
                  <li className="tag-item" key={tag}>
                    {tag}
                  </li>
                ))}
              </ul>
            )}
          </header>

          {previewUrl && (
            <div className="iframe-wrapper">
              <iframe
                className="project-iframe"
                src={previewUrl}
                title={`Preview interativo de ${project.title}`}
                allowFullScreen
              />
            </div>
          )}

          {(project.linkSite ||
            project.linkFigma ||
            project.linkGithub) && (
            <section className="project-section">
              <div className="project-links-group">
                {project.linkSite && (
                  <DefButton
                    href={project.linkSite}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acessar Site
                  </DefButton>
                )}

                {project.linkFigma && (
                  <DefButton
                    href={project.linkFigma}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acessar protótipo Figma
                  </DefButton>
                )}

                {project.linkGithub && (
                  <DefButton
                    href={project.linkGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Acessar repositório GitHub
                  </DefButton>
                )}
              </div>
            </section>
          )}

          {project.resume && (
            <div className="project-header-info">
              <p>{project.resume}</p>
            </div>
          )}

          {project.role && (
            <div className="project-header-info">
              <p>
                <strong>Meu papel:</strong> {project.role}
              </p>
            </div>
          )}

          {project.challenge && (
            <section className="project-section">
              <h2>Desafio</h2>
              <div className="info-box">
                <p>{project.challenge}</p>
              </div>
            </section>
          )}

          {project.overview && (
            <section className="project-section">
              <h2>Sobre</h2>
              <p>{project.overview}</p>
            </section>
          )}

          {project.objetivo && (
            <section className="project-section">
              <h2>Objetivo</h2>
              <p>{project.objetivo}</p>
            </section>
          )}

          {project.usuarios && project.usuarios.length > 0 && (
            <section className="project-section">
              <h2>Usuários do Sistema</h2>
              <div className="grid-2col">
                {project.usuarios.map((user, index) => (
                  <div className="info-box" key={user.nome || index}>
                    <h3>{user.nome}</h3>
                    <p>{user.descricao}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {(project.requisitosFuncionais ||
            project.requisitosNaoFuncionais) && (
            <section className="project-section">
              <h2>Requisitos do Sistema</h2>

              <div className="grid-2col">
                {project.requisitosFuncionais && (
                  <div className="info-box">
                    <h3>Requisitos Funcionais</h3>
                    <ul>
                      {project.requisitosFuncionais.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.requisitosNaoFuncionais && (
                  <div className="info-box">
                    <h3>Requisitos Não Funcionais</h3>
                    <ul>
                      {project.requisitosNaoFuncionais.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </section>
          )}

          {(project.entregues || project.aprendizados) && (
            <section className="project-section">
              <h2>Conclusão e Aprendizados</h2>

              <div className="grid-2col">
                {project.entregues && project.entregues.length > 0 && (
                  <div className="info-box">
                    <h3>O que foi entregue</h3>
                    <ul>
                      {project.entregues.map((item, index) => (
                        <li key={index}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.aprendizados &&
                  project.aprendizados.length > 0 && (
                    <div className="info-box">
                      <h3>Aprendizados</h3>
                      <ul>
                        {project.aprendizados.map((item, index) => (
                          <li key={index}>
                            {typeof item === 'string' ? (
                              item
                            ) : (
                              <>
                                <strong>{item.titulo}:</strong>{' '}
                                {item.descricao}
                              </>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
              </div>
            </section>
          )}

          {(project.equipe || project.autor) && (
            <footer>
              {project.equipe && (
                <p>
                  <strong>Equipe:</strong>{' '}
                  {Array.isArray(project.equipe)
                    ? project.equipe.join(', ')
                    : project.equipe}
                </p>
              )}

              {project.autor && (
                <p>
                  <strong>Autor:</strong> {project.autor}
                </p>
              )}
            </footer>
          )}
        </div>
      </div>
    </Card>
  );
}