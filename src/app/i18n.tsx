import React, { createContext, useContext, useMemo, useState } from "react";

export type Language = "en" | "et";

type I18nValue = {
  lang: Language;
  setLang: (lang: Language) => void;
  t: (en: string, et: string) => string;
};

const I18nContext = createContext<I18nValue | null>(null);

export function I18nProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    const stored = localStorage.getItem("lang");
    if (stored === "en" || stored === "et") return stored;
    return "en";
  });

  const setLang = (next: Language) => {
    setLangState(next);
    localStorage.setItem("lang", next);
    document.documentElement.lang = next;
  };

  const value = useMemo<I18nValue>(() => {
    return {
      lang,
      setLang,
      t: (en, et) => (lang === "et" ? et : en),
    };
  }, [lang]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error("useI18n must be used within I18nProvider");
  }
  return ctx;
}
