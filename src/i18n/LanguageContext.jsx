import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  getInitialLang,
  LANG_STORAGE_KEY,
  LanguageContext,
  localize,
} from './languageStore';

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(getInitialLang);

  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = lang;
    }
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    }
  }, [lang]);

  const setLang = useCallback((nextLang) => {
    setLangState(nextLang === 'en' ? 'en' : 'id');
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === 'en' ? 'id' : 'en'));
  }, []);

  const value = useMemo(() => {
    const isEn = lang === 'en';
    return {
      lang,
      isEn,
      setLang,
      toggleLang,
      pick: (idText, enText) => (isEn ? enText : idText),
      localize: (val) => localize(val, lang),
    };
  }, [lang, setLang, toggleLang]);

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
