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
    window.setTimeout(() => navigate('/'), 250);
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

  const getFigmaEmbedUrl = (url) => {
    if (!url) return '';
    if (url.includes('figma.com/embed')) return url;
    return `https://www.figma.com/embed?embed_host=share&url=${encodeURIComponent(url)}`;
  };

  if (!project) {
    return (
      <div className="project-wrapper">
        <div className={`project-container ${isClosing ? 'closing' : 'opening'}`}>
          <div className="project-top-bar">
            <BackButton />
            <span className="title">Projeto</span>
          </div>
          <div className="project-scroll-content">
            <h2>Projeto não encontrado!</h2>
          </div>
        </div>
      </div>
    );
  }

  const previewUrl = project.linkSite
    ? project.linkSite
    : project.linkFigma
      ? getFigmaEmbedUrl(project.linkFigma)
      : null;

  const { resultados } = project;
  const hasLinks = project.linkSite || project.linkFigma || project.linkGithub;
  const hasDetails =
    project.objetivo ||
    project.usuarios?.length ||
    project.requisitosFuncionais ||
    project.requisitosNaoFuncionais;

  return (
    <Card title="Projeto" style={{ borderRadius: '0px' }}>
      <div className="project-wrapper">
        <div
          className={`project-container ${isClosing ? 'closing' : 'opening'} ${
            project.noBorder ? 'no-border' : ''
          }`}
        >
          <div className="project-top-bar">
            <BackButton />
            {project.category && (
              <span className="project-category-badge">{project.category}</span>
            )}
          </div>

          <div className="project-scroll-content">
            <header className="project-header">
              <h1>{project.title}</h1>

              {project.resume && (
                <p className="project-resume">{project.resume}</p>
              )}

              {project.role && (
                <p className="project-role">
                  <strong>Meu papel:</strong> {project.role}
                </p>
              )}

              {project.tags?.length > 0 && (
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
              <div className={`iframe-wrapper ${project.previewFormat === 'mobile' ? 'iframe-wrapper--mobile' : ''}`}>                <iframe
                  className="project-iframe"
                  src={previewUrl}
                  title={`Preview interativo de ${project.title}`}
                  allowFullScreen
                />
              </div>
            )}

            {hasLinks && (
              <section className="project-section">
                <div className="project-links-group">
                  {project.linkSite && (
                    <DefButton href={project.linkSite} target="_blank" rel="noopener noreferrer">
                      Acessar Site
                    </DefButton>
                  )}
                  {project.linkFigma && (
                    <DefButton href={project.linkFigma} target="_blank" rel="noopener noreferrer">
                      Acessar protótipo Figma
                    </DefButton>
                  )}
                  {project.linkGithub && (
                    <DefButton href={project.linkGithub} target="_blank" rel="noopener noreferrer">
                      Acessar repositório GitHub
                    </DefButton>
                  )}
                </div>
              </section>
            )}

            {/* 1. PROBLEMA */}
            {(project.challenge || project.contexto) && (
              <section className="project-section">
                <h2>O problema</h2>
                {project.contexto && <p>{project.contexto}</p>}
                {project.challenge && (
                  <div className="info-box challenge-box">
                    <h3>Pergunta do projeto</h3>
                    <p>{project.challenge}</p>
                  </div>
                )}
              </section>
            )}

            {/* 2. PROCESSO */}
            {project.processo?.length > 0 && (
              <section className="project-section">
                <h2>Como resolvi</h2>

                <ol className="process-steps" aria-label="Etapas do processo">
                  {project.processo.map((step, index) => (
                    <li className="process-step" key={step.titulo}>
                      <span className="process-number" aria-hidden="true">
                        {index + 1}
                      </span>
                      <div>
                        <h3>{step.titulo}</h3>
                        <p>{step.descricao}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {project.overview && (
                  <p className="solution-text">
                    <strong>A solução:</strong> {project.overview}
                  </p>
                )}
              </section>
            )}

            {/* 3. RESULTADOS */}
            {resultados && (
              <section className="project-section">
                <h2>Resultados</h2>

                {resultados.metricas?.length > 0 && (
                  <ul className="metrics-grid">
                    {resultados.metricas.map((m) => (
                      <li className="info-box metric-card" key={m.rotulo}>
                        <span className="metric-value">{m.valor}</span>
                        <span className="metric-label">{m.rotulo}</span>
                        {m.nota && <span className="metric-note">{m.nota}</span>}
                      </li>
                    ))}
                  </ul>
                )}

                {resultados.antesDepois?.length > 0 && (
                  <div className="compare-wrapper">
                    <table className="compare-table">
                      <caption className="sr-only">Antes e depois do projeto</caption>
                      <thead>
                        <tr>
                          <th scope="col">Antes</th>
                          <th scope="col">Depois</th>
                          <th scope="col">Por que importa</th>
                        </tr>
                      </thead>
                      <tbody>
                        {resultados.antesDepois.map((row) => (
                          <tr key={row.antes}>
                            <td>{row.antes}</td>
                            <td>{row.depois}</td>
                            <td>{row.importa}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {resultados.entregues?.length > 0 && (
                  <div className="info-box">
                    <h3>O que foi entregue</h3>
                    <ul>
                      {resultados.entregues.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            )}

            {/* APRENDIZADOS: como eu penso */}
            {project.aprendizados?.length > 0 && (
              <section className="project-section">
                <h2>O que levei do projeto</h2>
                <div className="grid-2col">
                  {project.aprendizados.map((item) => (
                    <div className="info-box" key={item.titulo}>
                      <h3>{item.titulo}</h3>
                      <p>{item.descricao}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* DETALHES TÉCNICOS: recolhidos para não competir com a história */}
            {hasDetails && (
              <details className="project-details">
                <summary>Detalhes técnicos: objetivo, usuários e requisitos</summary>

                {project.objetivo && (
                  <section className="project-section">
                    <h2>Objetivo</h2>
                    <p>{project.objetivo}</p>
                  </section>
                )}

                {project.usuarios?.length > 0 && (
                  <section className="project-section">
                    <h2>Usuários do sistema</h2>
                    <div className="grid-2col">
                      {project.usuarios.map((user) => (
                        <div className="info-box" key={user.nome}>
                          <h3>{user.nome}</h3>
                          <p>{user.descricao}</p>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {(project.requisitosFuncionais || project.requisitosNaoFuncionais) && (
                  <section className="project-section">
                    <h2>Requisitos do sistema</h2>
                    <div className="grid-2col">
                      {project.requisitosFuncionais && (
                        <div className="info-box">
                          <h3>Requisitos funcionais</h3>
                          <ul>
                            {project.requisitosFuncionais.map((req) => (
                              <li key={req}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                      {project.requisitosNaoFuncionais && (
                        <div className="info-box">
                          <h3>Requisitos não funcionais</h3>
                          <ul>
                            {project.requisitosNaoFuncionais.map((req) => (
                              <li key={req}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </section>
                )}
              </details>
            )}

            {(project.equipe || project.autor) && (
              <footer>
                {project.equipe && (
                  <p>
                    <strong>Equipe:</strong>{' '}
                    {Array.isArray(project.equipe) ? project.equipe.join(', ') : project.equipe}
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
      </div>
    </Card>
  );
}