import React from 'react';

interface DashboardCardProps {
  icon: 'total' | 'pending' | 'accepted' | 'rejected' | 'users';
  title: string;
  value: React.ReactNode;
}

const ICONS: Record<DashboardCardProps['icon'], { component: React.FC<React.SVGProps<SVGSVGElement>>; bg: string; text: string }> = {
    total: {
        component: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 1.99 2H18c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z"></path></svg>,
        bg: 'bg-blue-100', text: 'text-blue-600',
    },
    pending: {
        component: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z"></path></svg>,
        bg: 'bg-yellow-100', text: 'text-yellow-600',
    },
    accepted: {
        component: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"></path></svg>,
        bg: 'bg-green-100', text: 'text-green-600',
    },
    rejected: {
        component: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 2C6.47 2 2 6.47 2 12s4.47 10 10 10 10-4.47 10-10S17.53 2 12 2zm5 13.59L15.59 17 12 13.41 8.41 17 7 15.59 10.59 12 7 8.41 8.41 7 12 10.59 15.59 7 17 8.41 13.41 12 17 15.59z"></path></svg>,
        bg: 'bg-red-100', text: 'text-red-600',
    },
    users: {
        component: (props) => <svg viewBox="0 0 24 24" fill="currentColor" {...props}><path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"></path></svg>,
        bg: 'bg-indigo-100', text: 'text-indigo-600',
    },
};

const DashboardCard: React.FC<DashboardCardProps> = ({ icon, title, value }) => {
  const Icon = ICONS[icon].component;
  return (
    <div className="bg-white p-5 rounded-lg shadow-sm border border-gray-200 flex items-center space-x-4 transition-transform transform hover:-translate-y-1 hover:shadow-lg">
      <div className={`p-3 rounded-full ${ICONS[icon].bg} ${ICONS[icon].text}`}>
        <Icon className="h-6 w-6"/>
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <p className="text-2xl font-bold text-gray-800">{value}</p>
      </div>
    </div>
  );
};

export default DashboardCard;
