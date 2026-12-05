"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import { usePathname } from "next/navigation";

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

const ROUTE_TITLES: Record<string, Record<Locale, string>> = {
  "/": {
    id: "Asia Group | Perusahaan Manufaktur Plastik Terkemuka Bertaraf Global",
    en: "Asia Group | Leading Global-Standard Plastic Manufacturing Group",
    zh: "Asia Group | 立足印尼、面向全球的领先塑料制造集团",
  },
  "/tentang-kami": {
    id: "Tentang Kami | Asia Group",
    en: "About Us | Asia Group",
    zh: "关于我们 | Asia Group",
  },
  "/lini-bisnis": {
    id: "Lini Bisnis | Asia Group",
    en: "Business Lines | Asia Group",
    zh: "业务板块 | Asia Group",
  },
  "/produk": {
    id: "Galeri Produk | Asia Group",
    en: "Product Gallery | Asia Group",
    zh: "产品图库 | Asia Group",
  },
  "/kredibilitas": {
    id: "Sertifikasi & Pelanggan | Asia Group",
    en: "Certifications & Customers | Asia Group",
    zh: "资质认证与客户 | Asia Group",
  },
  "/csr": {
    id: "CSR & Keberlanjutan | Asia Group",
    en: "CSR & Sustainability | Asia Group",
    zh: "社会责任与可持续发展 | Asia Group",
  },
  "/hubungi-kami": {
    id: "Hubungi Kami | Asia Group",
    en: "Contact Us | Asia Group",
    zh: "联系我们 | Asia Group",
  },
  "/company-profile": {
    id: "Company Profile PDF | Asia Group",
    en: "Company Profile Brochure (PDF) | Asia Group",
    zh: "集团宣传册 (PDF) | Asia Group",
  },
};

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
  const pathname = usePathname();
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
    const normalizedPath = pathname === "/" ? "/" : pathname.replace(/\/$/, "");
    const titleEntry = ROUTE_TITLES[normalizedPath] ?? ROUTE_TITLES["/"];
    if (titleEntry?.[locale]) {
      document.title = titleEntry[locale];
    }
  }, [locale, pathname]);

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
