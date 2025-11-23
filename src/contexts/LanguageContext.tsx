// Context for managing language state across the application
'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'tr' | 'ru' | 'de';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  content: any;
  setContent: (content: any) => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children, initialContent }: { children: React.ReactNode; initialContent: any }) {
  const [language, setLanguageState] = useState<Language>('en');
  const [content, setContent] = useState(initialContent);

  useEffect(() => {
    // Load language from content on mount
    if (content?.settings?.currentLanguage) {
      setLanguageState(content.settings.currentLanguage);
    }
  }, [content]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, content, setContent }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

/**
 * Helper function to get translated text
 * @param textObj - Object containing translations or a string
 * @param language - Current language
 * @returns Translated text
 */
export function getTranslation(textObj: any, language: Language): string {
  if (typeof textObj === 'string') return textObj;
  if (typeof textObj === 'object' && textObj !== null) {
    return textObj[language] || textObj['en'] || '';
  }
  return '';
}

