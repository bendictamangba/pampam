'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'motion/react';
import type { CategoryId, Lang } from '@/src/data/boutique';

export type ThemeMode = 'light' | 'dark';
export type CategoryFilter = 'all' | CategoryId;

interface AppPreferencesValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  theme: ThemeMode;
  setTheme: (theme: ThemeMode) => void;
  toggleTheme: () => void;
  activeCategory: CategoryFilter;
  setActiveCategory: (category: CategoryFilter) => void;
  mounted: boolean;
}

const AppPreferencesContext = createContext<AppPreferencesValue | null>(null);

function applyTheme(theme: ThemeMode) {
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
    root.style.colorScheme = 'dark';
  } else {
    root.classList.remove('dark');
    root.style.colorScheme = 'light';
  }
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('fr');
  const [theme, setThemeState] = useState<ThemeMode>('light');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const storedLang = window.localStorage.getItem('pam_lang');
      if (storedLang === 'fr' || storedLang === 'en') {
        setLangState(storedLang);
        document.documentElement.lang = storedLang;
      }
      const storedTheme = window.localStorage.getItem('pam_theme');
      const initialTheme: ThemeMode = storedTheme === 'dark' ? 'dark' : 'light';
      setThemeState(initialTheme);
      applyTheme(initialTheme);
    } catch {
      // Préférences indisponibles : valeurs par défaut conservées.
    }
    setMounted(true);
  }, []);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem('pam_lang', next);
    } catch {
      // Stockage indisponible.
    }
    document.documentElement.lang = next;
  }, []);

  const setTheme = useCallback((next: ThemeMode) => {
    setThemeState(next);
    applyTheme(next);
    try {
      window.localStorage.setItem('pam_theme', next);
    } catch {
      // Stockage indisponible.
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: ThemeMode = prev === 'light' ? 'dark' : 'light';
      applyTheme(next);
      try {
        window.localStorage.setItem('pam_theme', next);
      } catch {
        // Stockage indisponible.
      }
      return next;
    });
  }, []);

  return (
    <AppPreferencesContext.Provider
      value={{
        lang,
        setLang,
        theme,
        setTheme,
        toggleTheme,
        activeCategory,
        setActiveCategory,
        mounted,
      }}
    >
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </AppPreferencesContext.Provider>
  );
}

export function useAppPreferences(): AppPreferencesValue {
  const ctx = useContext(AppPreferencesContext);
  if (!ctx) {
    throw new Error('useAppPreferences must be used within AppPreferencesProvider');
  }
  return ctx;
}
