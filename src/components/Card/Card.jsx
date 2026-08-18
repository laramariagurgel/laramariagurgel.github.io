import './card.css';

export default function Card({ title, children }) {
  return (
    <div className="card-wrapper">
      {title && <span className="title">{title}</span>}
      <div className="maincard">
        <div className="cardcontent">{children}</div>
      </div>
    </div>
  );
}