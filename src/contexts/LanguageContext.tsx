import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type Language = 'no' | 'en';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

function getBrowserLanguage(): Language {
  if (typeof window === 'undefined') return 'en';

  const preferred = (navigator.languages?.[0] ?? navigator.language ?? 'en').toLowerCase();
  return preferred.startsWith('no') || preferred.startsWith('nb') || preferred.startsWith('nn') ? 'no' : 'en';
}

function getInitialLanguage(): { language: Language; source: 'saved' | 'browser' } {
  if (typeof window === 'undefined') return { language: 'en', source: 'browser' };

  const saved = localStorage.getItem('language');
  if (saved === 'no' || saved === 'en') return { language: saved, source: 'saved' };

  return { language: getBrowserLanguage(), source: 'browser' };
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(getInitialLanguage);
  const [language, setLanguage] = useState<Language>(initial.language);

  // Record session data once per page load: the language the site opened in,
  // and whether the browser is driven by automation (navigator.webdriver, set
  // by Selenium, Puppeteer, Playwright and similar). Such visits are kept and
  // labelled, not dropped, since a recruiter's tool may be one of them.
  // identify() is not a custom event, so it does not change the bounce count.
  useEffect(() => {
    (window as Window & {
      umami?: { identify: (data: Record<string, string>) => void };
    }).umami?.identify({
      site_language: initial.language,
      language_source: initial.source,
      automated: navigator.webdriver ? 'ja' : 'nei',
    });
  }, [initial]);

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language === 'no' ? 'nb' : 'en';
  }, [language]);

  const value = useMemo<LanguageContextType>(() => {
    return {
      language,
      setLanguage,
      toggleLanguage: () => setLanguage((prev) => (prev === 'en' ? 'no' : 'en')),
    };
  }, [language]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within a LanguageProvider');
  return ctx;
}
