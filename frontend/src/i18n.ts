import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: 'en',
    resources: {
      en: {
        translation: {
          title: "SignBridge AI",
          person: "Person",
          gesture: "Gesture",
          emotion: "Emotion",
          unknown: "Unknown",
          none: "None",
          neutral: "Neutral"
        }
      },
      te: {
        translation: {
          title: "సైన్‌బ్రిడ్జ్ AI",
          person: "వ్యక్తి",
          gesture: "సంజ్ఞ",
          emotion: "భావోద్వేగం",
          unknown: "తెలియదు",
          none: "ఏదీ లేదు",
          neutral: "తటస్థం"
        }
      },
      hi: {
        translation: {
          title: "साइनब्रिज AI",
          person: "व्यक्ति",
          gesture: "संकेत",
          emotion: "भावना",
          unknown: "अज्ञात",
          none: "कोई नहीं",
          neutral: "तटस्थ"
        }
      }
    }
  });

export default i18n;
