
import React, { createContext, useState, useCallback } from 'react';
import { Notification } from '../types';

interface NotificationContextType {
  notifications: Notification[];
  showNotification: (message: string, type: Notification['type']) => void;
  dismissNotification: (id: number) => void;
}

// FIX: Export NotificationContext so it can be used in the dedicated hook file.
export const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export const NotificationProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);

  const dismissNotification = useCallback((id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  const showNotification = useCallback((message: string, type: Notification['type']) => {
    const newNotification: Notification = {
      id: Date.now(),
      message,
      type,
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  // FIX: Replaced JSX with React.createElement to resolve parsing issues in a .ts file.
  // The TypeScript compiler does not parse JSX in .ts files by default, which caused all the reported errors.
  return React.createElement(
    NotificationContext.Provider,
    { value: { notifications, showNotification, dismissNotification } },
    children
  );
};

// FIX: Moved useNotificationState and useNotification hooks to hooks/useNotification.ts to fix module resolution errors.
