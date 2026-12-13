import { useTranslatedText } from '../context/LanguageContext.jsx';
import './t-wave.css';

export default function T({ children }) {
  const rawText = typeof children === 'string' ? children : '';
  const { text, loading } = useTranslatedText(rawText);

  if (typeof children !== 'string') {
    return children;
  }

  if (loading && rawText.trim()) {
    const words = rawText.trim().split(/\s+/);

    return (
      <span className="t-wave-words" aria-busy="true" aria-label="Traduzindo">
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            className="t-wave-word"
            style={{ '--word-index': idx }}
          >
            <span className="t-wave-dots" aria-hidden="true">
              <span className="t-wave-dot">.</span>
              <span className="t-wave-dot">.</span>
              <span className="t-wave-dot">.</span>
            </span>
          </span>
        ))}
      </span>
    );
  }

  return text;
}