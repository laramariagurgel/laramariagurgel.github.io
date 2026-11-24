import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DefButton from '../Def-Button/Def-Button.jsx';
import './project-card.css';

export default function ProjectCard({
  id,
  title,
  category,
  overview,
  tags = [],
  url,
}) {
  const navigate = useNavigate();
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenProject = () => {
    if (isOpening) return;

    setIsOpening(true);

    window.setTimeout(() => {
      navigate(`/projeto/${id}`);
    }, 350);
  };

  return (
    <>
      <article className="projectcard">
        <div className="projectcard-img-container">
          <div className="ps2-stage">
            <div className="ps2-float">
              <div className="ps2-cube">
                <div className="ps2-cube-face ps2-cube-face--front">
                  <img
                    className="projectcard-img ps2-retro-img"
                    src={url}
                    alt={title}
                    width="672"
                    height="635"
                    loading="lazy"
                  />
                </div>

                <div
                  className="ps2-cube-face ps2-cube-face--back"
                  aria-hidden="true"
                >
                  <img
                    className="projectcard-img ps2-retro-img"
                    src={url}
                    alt=""
                    width="672"
                    height="635"
                    loading="lazy"
                  />
                </div>

                <div
                  className="ps2-cube-face ps2-cube-face--right"
                  aria-hidden="true"
                />
                <div
                  className="ps2-cube-face ps2-cube-face--left"
                  aria-hidden="true"
                />
                <div
                  className="ps2-cube-face ps2-cube-face--top"
                  aria-hidden="true"
                />
                <div
                  className="ps2-cube-face ps2-cube-face--bottom"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="ps2-ground-shadow" aria-hidden="true" />
          </div>
        </div>

        <div className="projectcard-info">
          <div>
            <h1>{title}</h1>
            <h3>{category}</h3>
            <p>{overview}</p>

            {tags.length > 0 && (
              <div className="tags-container">
                {tags.map((tag) => (
                  <span key={tag} className="tag-item">
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="projectcard-action">
            <DefButton
              onClick={handleOpenProject}
              disabled={isOpening}
            >
              Venha ver mais
            </DefButton>
          </div>
        </div>
      </article>

      {isOpening && (
        <div className="windows-opening-overlay">
          <div className="windows-opening-window" />
        </div>
      )}
    </>
  );
}