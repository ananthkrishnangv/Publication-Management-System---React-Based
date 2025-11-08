
import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getAnalyticsData, getPublications } from '../services/mockApiService';
import { AppContext } from '../context/AppContext';
import { Publication, PublicationStatus } from '../types';
import DashboardCard from '../components/dashboard/DashboardCard';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';
import Spinner from '../components/common/Spinner';
import TableSkeleton from '../components/common/TableSkeleton';
import Card from '../components/common/Card';

const getStatusBadge = (status: PublicationStatus) => {
    const baseClasses = 'px-2 py-1 text-xs font-semibold rounded-full inline-block';
    switch (status) {
        case 'Accepted': return <span className={`${baseClasses} bg-green-100 text-green-800`}>{status}</span>;
        case 'Rejected': return <span className={`${baseClasses} bg-red-100 text-red-800`}>{status}</span>;
        case 'Under Review': return <span className={`${baseClasses} bg-yellow-100 text-yellow-800`}>{status}</span>;
        case 'Revision Required': return <span className={`${baseClasses} bg-purple-100 text-purple-800`}>{status}</span>;
        default: return <span className={`${baseClasses} bg-blue-100 text-blue-800`}>{status}</span>;
    }
};

const DashboardPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useContext(AppContext)!;
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [recentPublications, setRecentPublications] = useState<Publication[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [analyticsData, allPublications] = await Promise.all([
          getAnalyticsData(),
          getPublications()
        ]);
        
        const authorPublications = allPublications.filter(p => p.submittedBy === user?.name);
        
        // FIX: Replaced multi-step object modification with a single object creation.
        // This avoids reassigning properties with a different type than what TypeScript inferred,
        // resolving the type errors for `byYear` and `byType`.
        const authorAnalytics = {
            summary: {
                total: authorPublications.length,
                pending: authorPublications.filter(p => p.status === 'Under Review' || p.status === 'Submitted').length,
                accepted: authorPublications.filter(p => p.status === 'Accepted').length,
            },
            byYear: Object.entries(allPublications.reduce((acc, p) => {
              if (p.submittedBy === user?.name) {
                const year = new Date(p.publishedDate).getFullYear();
                acc[year] = (acc[year] || 0) + 1;
              }
              return acc;
            }, {} as Record<string, number>)).map(([year, count]) => ({ name: year, publications: count })).sort((a,b) => a.name.localeCompare(b.name)),
            byType: Object.entries(allPublications.reduce((acc, p) => {
              if (p.submittedBy === user?.name) {
                acc[p.publicationType] = (acc[p.publicationType] || 0) + 1;
              }
              return acc;
            }, {} as Record<string, number>)).map(([type, count]) => ({ name: type, value: count })),
        };

        setAnalytics(authorAnalytics);
        setRecentPublications(authorPublications.slice(0, 5));
      } catch (error) {
        console.error("Failed to fetch dashboard data", error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  return (
    <div className="container mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t('myDashboard')}</h1>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <DashboardCard icon="total" title={t('totalPublications')} value={loading ? <Spinner size="sm"/> : analytics?.summary.total} />
        <DashboardCard icon="pending" title={t('pendingReview')} value={loading ? <Spinner size="sm"/> : analytics?.summary.pending} />
        <DashboardCard icon="accepted" title={t('accepted')} value={loading ? <Spinner size="sm"/> : analytics?.summary.accepted} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <Card className="lg:col-span-3">
          <div className='p-6'>
            <h2 className="text-xl font-semibold text-gray-700">{t('recentActivity')}</h2>
            <p className="text-sm text-gray-500 mt-1">Your 5 most recent submissions and their status.</p>
          </div>
          {loading ? <div className='p-6'><TableSkeleton rows={5} cols={3} /></div> : (
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className='bg-gray-50'>
                  <tr className="border-b">
                    <th className="py-3 px-6 font-semibold text-sm text-gray-600">{t('title')}</th>
                    <th className="py-3 px-6 font-semibold text-sm text-gray-600">{t('status')}</th>
                    <th className="py-3 px-6 font-semibold text-sm text-gray-600">{t('date')}</th>
                  </tr>
                </thead>
                <tbody>
                  {recentPublications.map(pub => (
                    <tr key={pub.id} className="border-b hover:bg-gray-50 text-sm">
                      <td className="py-3 px-6 text-gray-800 font-medium truncate max-w-xs">{pub.title}</td>
                      <td className="py-3 px-6">{getStatusBadge(pub.status)}</td>
                      <td className="py-3 px-6 text-gray-500">{new Date(pub.publishedDate).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </Card>
        
        <Card className="lg:col-span-2 p-6">
          {loading ? <div className="flex justify-center items-center h-full"><Spinner /></div> : <AnalyticsChart byYearData={analytics.byYear} byTypeData={analytics.byType} />}
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;