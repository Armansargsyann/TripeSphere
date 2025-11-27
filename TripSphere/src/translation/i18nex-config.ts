import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';


import hyTranslation from './hy.json';
import enTranslation from './en.json';
import ruTranslation from './ru.json'

const resources = {
  en: {
    translation: enTranslation
  },
  hy: {
    translation: hyTranslation
  },
  ru: {
    translation: ruTranslation
  }
};

i18n
  .use(LanguageDetector) 
  .use(initReactI18next) 
  .init({
    resources,
    fallbackLng: 'en', 
    interpolation: {
      escapeValue: false 
    },
   
    ns: ['translation'],
    defaultNS: 'translation'
  });

export default i18n;