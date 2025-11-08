import React, { useEffect, useState } from 'react';
import { Notification } from '../../types';

interface ToastProps {
  notification: Notification;
  onDismiss: (id: number) => void;
}

const ICONS = {
    success: (props: React.SVGProps<SVGSVGElement>) => <svg fill="currentColor" viewBox="0 0 20 20" {...props}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>,
    error: (props: React.SVGProps<SVGSVGElement>) => <svg fill="currentColor" viewBox="0 0 20 20" {...props}><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"></path></svg>,
    info: (props: React.SVGProps<SVGSVGElement>) => <svg fill="currentColor" viewBox="0 0 20 20" {...props}><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd"></path></svg>,
};

const STYLES = {
    success: { bg: 'bg-green-500', icon: 'text-white' },
    error: { bg: 'bg-red-500', icon: 'text-white' },
    info: { bg: 'bg-blue-500', icon: 'text-white' },
};


const Toast: React.FC<ToastProps> = ({ notification, onDismiss }) => {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
        handleDismiss();
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setExiting(true);
    setTimeout(() => onDismiss(notification.id), 300);
  };

  const Icon = ICONS[notification.type];
  const style = STYLES[notification.type];

  return (
    <div
      className={`relative flex items-center p-4 rounded-lg shadow-lg text-white my-2 transition-all duration-300 transform ${style.bg} ${exiting ? 'opacity-0 translate-x-full' : 'opacity-100 translate-x-0'}`}
      role="alert"
    >
      <div className={`flex-shrink-0 ${style.icon}`}>
        <Icon className="h-5 w-5"/>
      </div>
      <div className="ml-3 text-sm font-medium">{notification.message}</div>
      <button onClick={handleDismiss} className="ml-auto -mx-1.5 -my-1.5 p-1.5 rounded-full inline-flex hover:bg-white/20">
        <span className="sr-only">Dismiss</span>
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20"><path d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"></path></svg>
      </button>
    </div>
  );
};

export default Toast;
