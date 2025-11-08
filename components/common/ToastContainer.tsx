import React from 'react';
import { useNotificationState } from '../../hooks/useNotification';
import Toast from './Toast';

const ToastContainer: React.FC = () => {
  const { notifications, dismissNotification } = useNotificationState();

  return (
    <div className="fixed top-5 right-5 z-[100] w-full max-w-sm">
      {notifications.map(notification => (
        <Toast
          key={notification.id}
          notification={notification}
          onDismiss={dismissNotification}
        />
      ))}
    </div>
  );
};

export default ToastContainer;
