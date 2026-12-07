"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useSyncExternalStore,
} from "react";
import {
  Language,
  UI_TRANSLATIONS,
  UITranslations,
} from "@/i18n/translations";

const STORAGE_KEY = "benjie-code-camp-lang";
const LANG_EVENT = "benjie-lang-change";

function isValidLanguage(value: string | null): value is Language {
  return value === "en" || value === "km" || value === "fr";
}

function detectBrowserLanguage(): Language {
  if (typeof navigator === "undefined") return "en";
  const langs = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];
  for (const raw of langs) {
    const lower = (raw || "").toLowerCase();
    if (lower.startsWith("km")) return "km";
    if (lower.startsWith("fr")) return "fr";
    if (lower.startsWith("en")) return "en";
  }
  return "en";
}

function getClientLanguageSnapshot(): Language {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isValidLanguage(saved)) return saved;
  } catch {
    // Ignore storage access errors
  }
  return detectBrowserLanguage();
}

function getServerLanguageSnapshot(): Language {
  return "en";
}

function subscribeLanguage(callback: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) callback();
  };
  window.addEventListener("storage", onStorage);
  window.addEventListener(LANG_EVENT, callback);
  return () => {
    window.removeEventListener("storage", onStorage);
    window.removeEventListener(LANG_EVENT, callback);
  };
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: UITranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: "en",
  setLanguage: () => {},
  t: UI_TRANSLATIONS.en,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const language = useSyncExternalStore(
    subscribeLanguage,
    getClientLanguageSnapshot,
    getServerLanguageSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((nextLang: Language) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, nextLang);
    } catch {
      // Ignore storage access errors
    }
    window.dispatchEvent(new Event(LANG_EVENT));
  }, []);

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        t: UI_TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
