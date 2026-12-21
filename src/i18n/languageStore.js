import { createContext, useContext } from 'react';

export const LANG_STORAGE_KEY = 'scalemind-lang';

export function getInitialLang() {
  if (typeof window === 'undefined') return 'id';
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  return stored === 'en' ? 'en' : 'id';
}

export function localize(value, lang) {
  if (
    value &&
    typeof value === 'object' &&
    !Array.isArray(value) &&
    ('id' in value || 'en' in value)
  ) {
    return value[lang] ?? value.id ?? value.en ?? '';
  }
  return value;
}

export const LanguageContext = createContext({
  lang: 'id',
  isEn: false,
  setLang: () => {},
  toggleLang: () => {},
  pick: (idText) => idText,
  localize: (val) => localize(val, 'id'),
});

export function useLanguage() {
  return useContext(LanguageContext);
}
