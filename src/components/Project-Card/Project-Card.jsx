import { Link } from 'react-router-dom';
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
  return (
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

        <div>
          <Link to={`/projeto/${id}`}>
            <DefButton>Ver detalhes</DefButton>
          </Link>
        </div>
      </div>
    </article>
  );
}