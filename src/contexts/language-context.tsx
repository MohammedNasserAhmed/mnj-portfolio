'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { translations } from '@/lib/translations';

type Language = 'en' | 'ar';
type TranslationKeys = keyof (typeof translations)['en'];

type LanguageContextType = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (key: TranslationKeys) => string;
  isRtl: boolean;
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [lang, setLang] = useState<Language>('en');

  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    if (lang === 'ar') {
      root.lang = 'ar';
      root.dir = 'rtl';
      body.classList.add('font-arabic');
    } else {
      root.lang = 'en';
      root.dir = 'ltr';
      body.classList.remove('font-arabic');
    }
  }, [lang]);

  const t = useCallback((key: TranslationKeys): string => {
    return translations[lang][key] || translations['en'][key];
  }, [lang]);

  const value = {
    lang,
    setLang,
    t,
    isRtl: lang === 'ar',
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
