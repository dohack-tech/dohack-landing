import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import enTranslations from "../en.translations.json";

i18n.use(initReactI18next).init({
  resources: {
    en: enTranslations,
  },
  lng: "en",
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});
