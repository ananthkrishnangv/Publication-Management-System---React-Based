import React, { useState, useMemo } from 'react';
import { Publication, PublicationStatus, PublicationType } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import { PUBLICATION_TYPES } from '../../constants';
import Input from '../common/Input';
import Button from '../common/Button';

interface PublicationListProps {
  publications: Publication[];
  onStatusChange: (id: string, status: PublicationStatus) => void;
  isAdmin: boolean;
  onView: (publication: Publication) => void;
}

const STATUS_OPTIONS: PublicationStatus[] = ['Submitted', 'Under Review', 'Accepted', 'Rejected', 'Revision Required'];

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

const PublicationList: React.FC<PublicationListProps> = ({ publications, onStatusChange, isAdmin, onView }) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<PublicationStatus | 'all'>('all');
  const [typeFilter, setTypeFilter] = useState<PublicationType | 'all'>('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const filteredPublications = useMemo(() => {
    return publications
      .filter(p => statusFilter === 'all' || p.status === statusFilter)
      .filter(p => typeFilter === 'all' || p.publicationType === typeFilter)
      .filter(p => {
        if (!searchTerm) return true;
        const term = searchTerm.toLowerCase();
        return p.title.toLowerCase().includes(term) ||
               p.authors.join(', ').toLowerCase().includes(term) ||
               p.id.toLowerCase().includes(term) ||
               p.abstract.toLowerCase().includes(term);
      });
  }, [publications, searchTerm, statusFilter, typeFilter]);
  
  const paginatedPublications = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredPublications.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredPublications, currentPage]);

  const totalPages = Math.ceil(filteredPublications.length / itemsPerPage);

  const handleClearFilters = () => {
    setSearchTerm('');
    setStatusFilter('all');
    setTypeFilter('all');
    setCurrentPage(1);
  };
  
  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end mb-6">
        <div className="md:col-span-2 lg:col-span-2">
            <Input label={t('search')} id="search" placeholder={t('searchPlaceholder')} value={searchTerm} onChange={e => { setSearchTerm(e.target.value); setCurrentPage(1); }} />
        </div>
        <div>
            <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 mb-1">{t('filterByStatus')}</label>
            <select id="statusFilter" value={statusFilter} onChange={e => { setStatusFilter(e.target.value as any); setCurrentPage(1); }} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent sm:text-sm rounded-md">
                <option value="all">All Statuses</option>
                {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
        </div>
        <div>
             <Button variant="secondary" onClick={handleClearFilters} className="w-full">
                {t('clearFilters')}
            </Button>
        </div>
      </div>
      
      <div className="overflow-x-auto border rounded-lg">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('id')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('title')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('authors')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('status')}</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">{t('actions')}</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedPublications.map(p => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 font-mono">{p.id}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 max-w-xs truncate">{p.title}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 max-w-xs truncate">{p.authors.join(', ')}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  {getStatusBadge(p.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center space-x-4">
                    <button onClick={() => onView(p)} className="text-brand-600 hover:text-brand-900 font-semibold">{t('view')}</button>
                    {isAdmin && (
                      <select value={p.status} onChange={e => onStatusChange(p.id, e.target.value as PublicationStatus)} className="text-sm rounded-md border-gray-300 focus:ring-brand-500 focus:border-brand-500 py-1">
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    )}
                  </div>
                </td>
              </tr>
            ))}
             {paginatedPublications.length === 0 && (
                <tr>
                    <td colSpan={5} className="text-center py-10 text-gray-500">No publications found.</td>
                </tr>
            )}
          </tbody>
        </table>
      </div>
      
      {totalPages > 1 && (
        <div className="py-4 flex items-center justify-between">
            <p className="text-sm text-gray-700">
            Page <span className="font-medium">{currentPage}</span> of <span className="font-medium">{totalPages}</span>
            </p>
            <div className="flex-1 flex justify-end space-x-2">
            <Button size="sm" variant="secondary" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage === 1}>Previous</Button>
            <Button size="sm" variant="secondary" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage === totalPages}>Next</Button>
            </div>
        </div>
      )}
    </div>
  );
};

export default PublicationList;