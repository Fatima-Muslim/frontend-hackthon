import { createContext, useContext, useEffect, useState } from "react";
import { TRANSLATIONS } from "../i18n/translations.js";

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState("en");

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  }, [lang]);

  const toggleLanguage = (next) => {
    if (next === "en" || next === "ur") {
      setLang(next);
    } else {
      setLang((prev) => (prev === "en" ? "ur" : "en"));
    }
  };

  return (
    <LanguageContext.Provider
      value={{
        lang,
        isRtl: lang === "ur",
        t: TRANSLATIONS[lang],
        setLanguage: toggleLanguage,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
