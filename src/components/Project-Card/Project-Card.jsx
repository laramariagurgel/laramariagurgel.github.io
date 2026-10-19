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
          <img
            className="projectcard-img"
            src={url}
            alt={title}
            width="672"
            height="635"
            loading="lazy"
          />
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
              Me mostre mais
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