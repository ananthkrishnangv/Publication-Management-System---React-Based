
import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext';

// FIX: Moved hooks from NotificationContext.ts to this dedicated file.
export const useNotificationState = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotificationState must be used within a NotificationProvider');
  }
  return context;
};

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (context === undefined) {
    throw new Error('useNotification must be used within a NotificationProvider');
  }
  return context.showNotification;
};
