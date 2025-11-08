import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import PublicationForm from '../components/publications/PublicationForm';

interface SubmitPublicationPageProps {
  setActivePage: (page: string) => void;
}

const SuccessIcon = () => (
    <svg className="h-20 w-20 text-green-500 mx-auto" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <style>{`
            .checkmark__circle {
                stroke-dasharray: 166;
                stroke-dashoffset: 166;
                stroke-width: 2;
                stroke-miterlimit: 10;
                stroke: #4CAF50;
                fill: none;
                animation: stroke 0.6s cubic-bezier(0.65, 0, 0.45, 1) forwards;
            }
            .checkmark__check {
                transform-origin: 50% 50%;
                stroke-dasharray: 48;
                stroke-dashoffset: 48;
                stroke-width: 3;
                stroke-linecap: round;
                stroke: #4CAF50;
                fill: none;
                animation: stroke 0.3s cubic-bezier(0.65, 0, 0.45, 1) 0.8s forwards;
            }
            @keyframes stroke {
                100% { stroke-dashoffset: 0; }
            }
        `}</style>
        <circle className="checkmark__circle" cx="12" cy="12" r="10" />
        <path className="checkmark__check" d="M7 13l3 3 7-7" />
    </svg>
);


const SubmitPublicationPage: React.FC<SubmitPublicationPageProps> = ({ setActivePage }) => {
  const { t } = useTranslation();
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSuccess = () => {
    setIsSubmitted(true);
  };
  
  if (isSubmitted) {
    return (
      <div className="container mx-auto flex items-center justify-center py-10">
        <div className="text-center bg-white p-8 sm:p-12 rounded-lg shadow-xl animate-scale-in max-w-lg w-full">
            <SuccessIcon />
            <h2 className="text-2xl font-bold text-gray-800 mt-4 mb-2">{t('submissionSuccess')}</h2>
            <p className="text-gray-600 mb-8">{t('submissionSuccessMsg')}</p>
            <button
                onClick={() => setActivePage('dashboard')}
                className="bg-brand-600 text-white font-bold py-2.5 px-6 rounded-lg hover:bg-brand-700 transition duration-300 focus-ring"
            >
                {t('backToDashboard')}
            </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t('newPublicationSubmission')}</h1>
      <div className="bg-white p-6 md:p-8 rounded-lg shadow-md max-w-4xl mx-auto">
        <PublicationForm onSuccess={handleSuccess} />
      </div>
    </div>
  );
};

export default SubmitPublicationPage;
