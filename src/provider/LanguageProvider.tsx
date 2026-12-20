"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";
import fa from "../locales/fa.json";
import en from "../locales/en.json";

const translations = { fa, en };

export type Language = "fa" | "en";

interface LanguageContextProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  isRtl: boolean;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextProps | undefined>(
  undefined,
);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguageState] = useState<Language>("en");
  const [mounted, setMounted] = useState(false);

  
  useEffect(() => {
    const savedLang = localStorage.getItem(
      "preferred-language",
    ) as Language | null;
    if (savedLang && (savedLang === "fa" || savedLang === "en")) {
      setLanguageState(savedLang);
    }
    setMounted(true);
  }, []);

 
  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("preferred-language", lang);
  };

  const toggleLanguage = () => {
    setLanguage(language === "fa" ? "en" : "fa");
  };

  // ۳. متد دسترسی به متون ترجمه (پشتیبانی از کلیدهای تودرتو)
  const t = (key: string): string => {
    const keys = key.split(".");
    let value: any = translations[language];

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) break;
    }

    return typeof value === "string" ? value : key;
  };

  const isRtl = language === "fa";

  return (
    <LanguageContext.Provider
      value={{ language, setLanguage, toggleLanguage, isRtl, t }}
    >
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={language}
        className={isRtl ? "font-sans" : ""}
      >
        {children}
      </div>
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
