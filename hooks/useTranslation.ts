
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { translations } from '../constants';

export const useTranslation = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useTranslation must be used within an AppContextProvider');
  }

  const { language } = context;

  const t = (key: keyof typeof translations.en) => {
    return translations[language][key] || translations.en[key];
  };

  return { t, language: context.language, setLanguage: context.setLanguage };
};
