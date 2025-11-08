import React, { useState, useContext } from 'react';
import { CSIR_SERC_LOGO_URL, INDIA_EMBLEM_URL } from '../../constants';
import { useTranslation } from '../../hooks/useTranslation';
import { AppContext } from '../../context/AppContext';

const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 12a5 5 0 1 1 0-10 5 5 0 0 1 0 10zm0-2a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 4c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5zm-8 6v-1.08c0-.83 2.13-2.42 8-2.42s8 1.59 8 2.42V20H4z"></path></svg>
);

const LanguageIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M5 8l6 6"></path><path d="m4 14 6-6 2-3"></path><path d="M2 5h12"></path><path d="M7 2h1"></path><path d="m22 22-5-10-5 10"></path><path d="M14 18h6"></path></svg>
);

const LogoutIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5-5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"></path></svg>
);

interface HeaderProps {
  onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  const { t, language, setLanguage } = useTranslation();
  const { user } = useContext(AppContext)!;
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const toggleLanguage = () => {
    setLanguage(lang => (lang === 'en' ? 'hi' : 'en'));
  };

  return (
    <header className="flex items-center justify-between px-4 sm:px-6 h-16 bg-white border-b border-gray-200 shadow-sm sticky top-0 z-30">
      <div className="flex items-center space-x-3">
         <img src={INDIA_EMBLEM_URL} alt="National Emblem of India" className="h-8 w-8 hidden sm:block" />
        <img src={CSIR_SERC_LOGO_URL} alt="CSIR-SERC Logo" className="h-10" />
        <div className='hidden md:block'>
            <h1 className="text-base font-semibold text-csir-blue">CSIR-SERC</h1>
            <p className="text-xs font-medium text-gray-600">{t('appName')}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2 sm:space-x-4">
        <button
          onClick={toggleLanguage}
          className="flex items-center space-x-2 p-2 rounded-md text-gray-600 hover:bg-gray-100 hover:text-gray-900 transition-colors focus-ring"
          aria-label="Switch language"
        >
          <LanguageIcon className="h-5 w-5" />
          <span className="text-sm font-semibold hidden sm:block">{language === 'en' ? 'हिन्दी' : 'English'}</span>
        </button>
        <div className="relative">
          <button 
            onClick={() => setDropdownOpen(!dropdownOpen)} 
            className="flex items-center space-x-2 p-1.5 rounded-full hover:bg-gray-100 transition-colors focus-ring"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            <div className="w-9 h-9 rounded-full bg-csir-blue text-white flex items-center justify-center font-bold text-sm">
                {user?.name.charAt(0)}
            </div>
            <div className='hidden sm:block text-left'>
                <p className="text-sm font-semibold text-gray-800">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.role}</p>
            </div>
          </button>
          {dropdownOpen && (
            <>
                <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)}></div>
                <div 
                    className="absolute right-0 mt-2 w-56 bg-white rounded-md shadow-lg py-1 z-50 animate-scale-in origin-top-right"
                    role="menu"
                    aria-orientation="vertical"
                >
                <div className="px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-semibold text-gray-900 truncate" role="none">{user?.name}</p>
                    <p className="text-sm text-gray-500 truncate" role="none">{user?.email}</p>
                </div>
                <a 
                    href="#" 
                    onClick={(e) => { e.preventDefault(); onLogout(); }} 
                    className="flex items-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:text-gray-900"
                    role="menuitem"
                >
                    <LogoutIcon className="w-5 h-5 mr-3 text-gray-500"/>
                    <span>{t('logout')}</span>
                </a>
                </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
