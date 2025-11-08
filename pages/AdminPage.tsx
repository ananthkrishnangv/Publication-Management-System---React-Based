import React, { useState, useEffect } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getAnalyticsData, getPublications, updatePublicationStatus } from '../services/mockApiService';
import { Publication, PublicationStatus } from '../types';
import DashboardCard from '../components/dashboard/DashboardCard';
import AnalyticsChart from '../components/dashboard/AnalyticsChart';
import Spinner from '../components/common/Spinner';
import PublicationList from '../components/publications/PublicationList';
import PublicationDetails from '../components/publications/PublicationDetails';
import TableSkeleton from '../components/common/TableSkeleton';
import Card from '../components/common/Card';
import { useNotification } from '../hooks/useNotification';

const AdminPage: React.FC = () => {
  const { t } = useTranslation();
  const showNotification = useNotification();
  const [loading, setLoading] = useState(true);
  const [analytics, setAnalytics] = useState<any>(null);
  const [publications, setPublications] = useState<Publication[]>([]);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);

  const fetchAllData = async () => {
    try {
      const [analyticsData, allPublications] = await Promise.all([
        getAnalyticsData(),
        getPublications()
      ]);
      setAnalytics(analyticsData);
      setPublications(allPublications);
    } catch (error) {
      console.error("Failed to fetch admin data", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchAllData();
  }, []);
  
  const handleStatusChange = async (id: string, status: PublicationStatus) => {
    try {
      await updatePublicationStatus(id, status);
      showNotification(`Status updated to ${status}`, 'success');
      // Optimistically update UI before refetching
      setPublications(pubs => pubs.map(p => p.id === id ? {...p, status} : p));
      await fetchAllData(); // Refresh all data to ensure consistency
    } catch (error) {
        showNotification("Failed to update status", 'error');
    }
  };

  return (
    <>
      <div className="container mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t('adminPanel')}</h1>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <DashboardCard icon="total" title={t('totalPublications')} value={loading ? <Spinner size="sm"/> : analytics?.summary.total} />
          <DashboardCard icon="pending" title={t('pendingReview')} value={loading ? <Spinner size="sm"/> : analytics?.summary.pending} />
          <DashboardCard icon="accepted" title={t('accepted')} value={loading ? <Spinner size="sm"/> : analytics?.summary.accepted} />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 mb-8">
          <Card className="xl:col-span-2 p-0">
              <div className='p-6 border-b'>
                 <h2 className="text-xl font-semibold text-gray-700">{t('allPublications')}</h2>
              </div>
              <div className='p-6'>
                {loading ? (
                  <TableSkeleton />
                ) : (
                  <PublicationList 
                    publications={publications} 
                    onStatusChange={handleStatusChange} 
                    isAdmin={true}
                    onView={(p) => setSelectedPublication(p)}
                  />
                )}
              </div>
          </Card>
          <Card className="p-6">
            {loading ? <div className="flex justify-center items-center h-full"><Spinner /></div> : <AnalyticsChart byYearData={analytics.byYear} byTypeData={analytics.byType} />}
          </Card>
        </div>
      </div>
      {selectedPublication && (
        <PublicationDetails 
          publication={selectedPublication} 
          onClose={() => setSelectedPublication(null)} 
        />
      )}
    </>
  );
};

export default AdminPage;
