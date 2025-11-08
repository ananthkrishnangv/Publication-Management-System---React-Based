
import React, { createContext } from 'react';
import { User, Language } from '../types';

interface AppContextType {
  user: User | null;
  setUser: React.Dispatch<React.SetStateAction<User | null>>;
  language: Language;
  setLanguage: React.Dispatch<React.SetStateAction<Language>>;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppContextProvider = AppContext.Provider;
