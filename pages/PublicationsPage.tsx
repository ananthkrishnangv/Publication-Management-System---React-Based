import React, { useState, useEffect, useContext } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import { getPublications, updatePublicationStatus } from '../services/mockApiService';
import { Publication, PublicationStatus } from '../types';
import TableSkeleton from '../components/common/TableSkeleton';
import PublicationList from '../components/publications/PublicationList';
import PublicationDetails from '../components/publications/PublicationDetails';
import { AppContext } from '../context/AppContext';
import Card from '../components/common/Card';
import { useNotification } from '../hooks/useNotification';

const PublicationsPage: React.FC = () => {
  const { t } = useTranslation();
  const { user } = useContext(AppContext)!;
  const showNotification = useNotification();
  const [publications, setPublications] = useState<Publication[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPublication, setSelectedPublication] = useState<Publication | null>(null);

  const isAdmin = user?.role === 'Admin';

  const fetchData = async () => {
    setLoading(true);
    try {
      const allPublications = await getPublications();
      if (isAdmin) {
        setPublications(allPublications);
      } else {
        // Authors only see their own publications
        setPublications(allPublications.filter(p => p.submittedBy === user?.name));
      }
    } catch (error) {
      console.error("Failed to fetch publications", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const handleStatusChange = async (id: string, status: PublicationStatus) => {
    if (!isAdmin) return;
    try {
      await updatePublicationStatus(id, status);
      showNotification(`Status updated to ${status}`, 'success');
      fetchData(); // Refresh list after status change
    } catch (error) {
      showNotification("Failed to update status", "error");
    }
  };

  return (
    <>
      <div className="container mx-auto">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t('allPublications')}</h1>
        
        <Card className="p-4 sm:p-6">
          {loading ? (
            <TableSkeleton />
          ) : (
            <PublicationList 
              publications={publications} 
              onStatusChange={handleStatusChange} 
              isAdmin={isAdmin}
              onView={(p) => setSelectedPublication(p)}
            />
          )}
        </Card>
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

export default PublicationsPage;
