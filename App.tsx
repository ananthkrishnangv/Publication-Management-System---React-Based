
import React, { useState, useMemo } from 'react';
import { AppContextProvider } from './context/AppContext';
import { NotificationProvider } from './context/NotificationContext';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import { User, Language } from './types';
import AdminPage from './pages/AdminPage';
import PublicationsPage from './pages/PublicationsPage';
import SubmitPublicationPage from './pages/SubmitPublicationPage';
import SystemPage from './pages/SystemPage';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import UserManagementPage from './pages/UserManagementPage';
import AnalyticsPage from './pages/AnalyticsPage';
import ToastContainer from './components/common/ToastContainer';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [activePage, setActivePage] = useState<string>('dashboard');

  const contextValue = useMemo(() => ({
    user,
    setUser,
    language,
    setLanguage,
  }), [user, language]);

  const handleLogin = (role: 'Author' | 'Admin') => {
    setUser({
      id: role === 'Admin' ? 'admin01' : 'author01',
      name: role === 'Admin' ? 'ICT Admin' : 'Dr. R. Kumar',
      email: role === 'Admin' ? 'admin@serc.res.in' : 'kumar.r@serc.res.in',
      role: role,
      status: 'Active',
    });
    setActivePage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setActivePage('dashboard');
  };

  const renderPage = () => {
    if (!user) return <LoginPage onLogin={handleLogin} />;
    
    switch (activePage) {
      case 'dashboard':
        return user.role === 'Admin' ? <AdminPage /> : <DashboardPage />;
      case 'publications':
        return <PublicationsPage />;
      case 'submit':
        return <SubmitPublicationPage setActivePage={setActivePage} />;
      case 'analytics':
        return <AnalyticsPage />;
      case 'userManagement':
        return user.role === 'Admin' ? <UserManagementPage /> : null;
      case 'system':
        return <SystemPage />;
      default:
        return user.role === 'Admin' ? <AdminPage /> : <DashboardPage />;
    }
  };
  
  const AppContent: React.FC = () => {
    if (!user) {
      return <LoginPage onLogin={handleLogin} />;
    }
    
    return (
      <div className="flex h-screen bg-gray-100">
        <Sidebar activePage={activePage} setActivePage={setActivePage} />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header onLogout={handleLogout} />
          <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 md:p-6 lg:p-8">
            <div key={activePage} className="animate-fade-in">
              {renderPage()}
            </div>
          </main>
        </div>
      </div>
    );
  };

  return (
    <AppContextProvider value={contextValue}>
      <NotificationProvider>
        <AppContent />
        <ToastContainer />
      </NotificationProvider>
    </AppContextProvider>
  );
};

export default App;