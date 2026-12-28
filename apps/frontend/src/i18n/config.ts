import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";
import en from "./locales/en/translation.json";
import pl from "./locales/pl/translation.json";

if (!i18n.isInitialized) {
  void i18n
    .use(LanguageDetector)
    .use(initReactI18next)
    .init({
      resources: {
        pl: { translation: pl },
        en: { translation: en },
      },
      fallbackLng: "pl",
      supportedLngs: ["pl", "en"],
      load: "languageOnly",
      nonExplicitSupportedLngs: true,
      interpolation: {
        escapeValue: false,
      },
      detection: {
        order: ["localStorage", "navigator"],
        caches: ["localStorage"],
        lookupLocalStorage: "mali-language",
      },
    });
}

export default i18n;
