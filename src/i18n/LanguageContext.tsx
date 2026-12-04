"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";

export type Locale = "id" | "en" | "zh";

export const LOCALE_OPTIONS: {
  code: Locale;
  shortLabel: string;
  nativeLabel: string;
  htmlLang: string;
}[] = [
  {
    code: "id",
    shortLabel: "ID",
    nativeLabel: "Bahasa Indonesia",
    htmlLang: "id",
  },
  {
    code: "en",
    shortLabel: "EN",
    nativeLabel: "English",
    htmlLang: "en",
  },
  {
    code: "zh",
    shortLabel: "中文",
    nativeLabel: "简体中文",
    htmlLang: "zh-CN",
  },
];

const STORAGE_KEY = "asiagroup-locale";
const listeners = new Set<() => void>();

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
});

function isValidLocale(value: string | null): value is Locale {
  return value === "id" || value === "en" || value === "zh";
}

function getLocaleSnapshot(): Locale {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLocale(saved)) return saved;
  } catch {
    // Ignore storage access restrictions
  }
  return "id";
}

function getServerLocaleSnapshot(): Locale {
  return "id";
}

function subscribeLocale(onStoreChange: () => void) {
  listeners.add(onStoreChange);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) onStoreChange();
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(onStoreChange);
    window.removeEventListener("storage", handleStorage);
  };
}

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getServerLocaleSnapshot
  );

  useEffect(() => {
    const match = LOCALE_OPTIONS.find((opt) => opt.code === locale);
    if (match) {
      document.documentElement.lang = match.htmlLang;
    }
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage access restrictions
    }
    listeners.forEach((listener) => listener());
  }, []);

  return (
    <LanguageContext.Provider value={{ locale, setLocale }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
