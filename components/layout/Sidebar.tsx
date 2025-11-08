import React, { useContext, useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { AppContext } from '../../context/AppContext';
import { CSIR_SERC_LOGO_URL } from '../../constants';

const icons: { [key: string]: React.FC<React.SVGProps<SVGSVGElement>> } = {
  dashboard: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M13 3v6h8V3h-8zM3 13v8h8v-8H3zm6 6H5v-4h4v4zm-6-8h8V3H3v8zm6 0H5V5h4v4zm4 8h8v-6h-8v6zm2-4h4v2h-4v-2z"></path></svg>,
  publications: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M20 2H4c-1.1 0-2 .9-2 2v16c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2zM8 20H4v-4h4v4zm0-6H4v-4h4v4zm0-6H4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4zm6 12h-4v-4h4v4zm0-6h-4v-4h4v4zm0-6h-4V4h4v4z"></path></svg>,
  submit: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M19 13h-6v6h-2v-6H5v-2h6V5h2v6h6v2z"></path></svg>,
  analytics: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z"></path></svg>,
  userManagement: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3zm-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3zm0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5zm8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5z"></path></svg>,
  system: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M19.43 12.98c.04-.32.07-.64.07-.98s-.03-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.39-.3-.61-.22l-2.49 1c-.52-.4-1.08-.73-1.69-.98l-.38-2.65C14.46 2.18 14.25 2 14 2h-4c-.25 0-.46.18-.49.42l-.38 2.65c-.61.25-1.17.59-1.69.98l-2.49-1c-.23-.09-.49 0-.61.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.04.32-.07.65-.07.98s.03.66.07.98l-2.11 1.65c-.19.15-.24.42-.12.64l2 3.46c.12.22.39.3.61.22l2.49-1c.52.4 1.08.73 1.69.98l.38 2.65c.03.24.24.42.49.42h4c.25 0 .46-.18.49-.42l.38-2.65c.61-.25 1.17-.59 1.69-.98l2.49 1c.23.09.49 0 .61-.22l2-3.46c.12-.22.07-.49-.12-.64l-2.11-1.65zM12 15.5c-1.93 0-3.5-1.57-3.5-3.5s1.57-3.5 3.5-3.5 3.5 1.57 3.5 3.5-1.57 3.5-3.5 3.5z"></path></svg>,
};


interface SidebarProps {
  activePage: string;
  setActivePage: (page: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activePage, setActivePage }) => {
  const { t } = useTranslation();
  const { user } = useContext(AppContext)!;
  
  const NavLink = ({ page, icon, label }: { page: string, icon: string, label: string }) => {
    const IconComponent = icons[icon];
    const isActive = activePage === page;
    return (
        <a
            href="#"
            onClick={(e) => { e.preventDefault(); setActivePage(page); }}
            className={`flex items-center px-3 py-2.5 text-sm font-medium rounded-md transition-colors duration-200 group ${
                isActive 
                ? 'bg-brand-500 text-white shadow-sm' 
                : 'text-gray-600 hover:bg-brand-50 hover:text-brand-700'
            }`}
            aria-current={isActive ? 'page' : undefined}
        >
            <IconComponent className="w-5 h-5 mr-3" />
            <span>{label}</span>
        </a>
    );
  };

  const authorNavLinks = [
    { page: 'dashboard', icon: 'dashboard', label: t('dashboard') },
    { page: 'publications', icon: 'publications', label: t('publications') },
    { page: 'submit', icon: 'submit', label: t('submitNew') },
    { page: 'analytics', icon: 'analytics', label: t('analytics') },
  ];

  const adminNavLinks = [
    { page: 'dashboard', icon: 'dashboard', label: t('dashboard') },
    { page: 'publications', icon: 'publications', label: t('publications') },
    { page: 'analytics', icon: 'analytics', label: t('analytics') },
    { page: 'userManagement', icon: 'userManagement', label: t('userManagement') },
  ];
  
  const commonLinks = [
      { page: 'system', icon: 'system', label: t('system') }
  ];

  const navLinks = user?.role === 'Admin' ? adminNavLinks : authorNavLinks;

  return (
    <aside className="w-64 bg-white border-r border-gray-200 flex-col h-full hidden lg:flex">
        <div className="flex items-center justify-center h-16 border-b border-gray-200 px-4">
             <h2 className="text-lg font-bold text-center text-csir-blue">
                {user?.role === 'Admin' ? t('adminPanel') : t('authorPortal')}
            </h2>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          {/* FIX: Explicitly passing props to NavLink to resolve a TypeScript error where the 'key' prop was incorrectly being considered part of the component's props. */}
          {navLinks.map((link) => (
            <NavLink key={link.page} page={link.page} icon={link.icon} label={link.label} />
          ))}
          <div className="!mt-6 pt-4 border-t border-gray-200">
          {/* FIX: Explicitly passing props to NavLink to resolve a TypeScript error where the 'key' prop was incorrectly being considered part of the component's props. */}
          {commonLinks.map((link) => (
            <NavLink key={link.page} page={link.page} icon={link.icon} label={link.label} />
          ))}
          </div>
        </nav>
        <div className="p-4 border-t border-gray-200">
            <p className="text-xs text-center text-gray-500">&copy; {new Date().getFullYear()} CSIR-SERC</p>
        </div>
    </aside>
  );
};

export default Sidebar;
