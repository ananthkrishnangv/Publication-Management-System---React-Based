import React from 'react';
import { CSIR_SERC_LOGO_URL, INDIA_EMBLEM_URL, translations } from '../constants';
import { useTranslation } from '../hooks/useTranslation';

interface LoginPageProps {
  onLogin: (role: 'Author' | 'Admin') => void;
}

const AuthorIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-brand-600 mb-2"><path d="M14 22h-4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2Z"></path><path d="M9 12h7"></path><path d="M9 16h4"></path><path d="M14 8h-2"></path></svg>;
const AdminIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-gray-600 mb-2"><rect width="18" height="18" x="3" y="4" rx="2" ry="2"></rect><line x1="16" x2="16" y1="2" y2="6"></line><line x1="8" x2="8" y1="2" y2="6"></line><line x1="3" x2="21" y1="10" y2="10"></line><path d="m9 16 2 2 4-4"></path></svg>;

const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const { t, language, setLanguage } = useTranslation();

    const toggleLanguage = () => {
        setLanguage(lang => (lang === 'en' ? 'hi' : 'en'));
    };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center p-4">
        <div className="absolute top-4 right-4 z-10">
            <button onClick={toggleLanguage} className="font-semibold text-brand-600 hover:text-brand-800 transition-colors focus-ring rounded-md px-3 py-1">
                {language === 'en' ? 'हिन्दी' : 'English'}
            </button>
        </div>
      <div className="w-full max-w-4xl mx-auto">
        <div className="text-center mb-8">
            <div className='flex items-center justify-center gap-x-6'>
                <img src={INDIA_EMBLEM_URL} alt="National Emblem of India" className="h-16" />
                <img src={CSIR_SERC_LOGO_URL} alt="CSIR-SERC Logo" className="h-20" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-bold text-csir-blue mt-4">
            CSIR-Structural Engineering Research Centre
            </h1>
            <p className="text-lg text-gray-600 mt-2">{t('welcome')} {t('appName')}</p>
        </div>
      
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-xl p-8">
            <h2 className="text-xl font-semibold text-center text-gray-700 mb-6">{t('loginAs')}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <LoginCard 
                    icon={<AuthorIcon/>} 
                    title={t('authorPortal')} 
                    onClick={() => onLogin('Author')}
                    isPrimary
                />
                 <LoginCard 
                    icon={<AdminIcon/>} 
                    title={t('adminPanel')} 
                    onClick={() => onLogin('Admin')}
                />
            </div>
        </div>

        <p className="text-xs text-gray-500 mt-8 text-center">
            © {new Date().getFullYear()} CSIR-SERC, Ministry of Science & Technology, Govt. of India.
        </p>
      </div>
    </div>
  );
};

interface LoginCardProps {
    icon: React.ReactNode;
    title: string;
    onClick: () => void;
    isPrimary?: boolean;
}

const LoginCard: React.FC<LoginCardProps> = ({ icon, title, onClick, isPrimary = false}) => {
    const baseClasses = 'group text-center p-6 border-2 rounded-lg cursor-pointer transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl focus-ring';
    const primaryClasses = 'border-brand-500 bg-brand-50 hover:border-brand-600';
    const secondaryClasses = 'border-gray-300 bg-white hover:border-gray-400';
    
    return (
        <button onClick={onClick} className={`${baseClasses} ${isPrimary ? primaryClasses : secondaryClasses}`}>
            {icon}
            <span className={`font-bold text-lg ${isPrimary ? 'text-brand-700' : 'text-gray-700'}`}>
                {title}
            </span>
        </button>
    );
}

export default LoginPage;
