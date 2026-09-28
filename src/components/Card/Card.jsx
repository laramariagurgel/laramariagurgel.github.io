import './card.css';

export default function Card({ title, children }) {
  return (
    <div className="card-wrapper">
      <span className='tittle'>{title}</span>
      <div className="maincard">
        <div className="cardcontent">{children}</div>
      </div>
    </div>
  );
}