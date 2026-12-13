import { createContext, useContext, useState, useEffect } from 'react';
import { translateText } from '../utils/translate.js';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    const saved = window.localStorage.getItem('portfolio_lang');
    return saved === 'en' || saved === 'pt' ? saved : 'pt';
  });

  useEffect(() => {
    window.localStorage.setItem('portfolio_lang', lang);
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
  }, [lang]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'pt' ? 'en' : 'pt'));
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage precisa estar dentro de LanguageProvider');
  return ctx;
}

export function useTranslatedText(text) {
  const { lang } = useLanguage();
  const [output, setOutput] = useState(text);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let active = true;

    if (!text || lang === 'pt') {
      setOutput(text);
      setLoading(false);
      return;
    }

    setLoading(true);

    translateText(text, 'pt', 'en')
      .then((result) => {
        if (!active) return;
        setOutput(result);
        setLoading(false);
      })
      .catch(() => {
        if (!active) return;
        setOutput(text);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [text, lang]);

  return { text: output, loading };
}