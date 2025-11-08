import React from 'react';
import { Publication } from '../../types';
import { useTranslation } from '../../hooks/useTranslation';
import Modal from '../common/Modal';
import Button from '../common/Button';

interface PublicationDetailsProps {
  publication: Publication;
  onClose: () => void;
}

const DetailItem: React.FC<{label: string, value: React.ReactNode}> = ({label, value}) => (
    <div>
        <dt className="text-sm font-medium text-gray-500">{label}</dt>
        <dd className="mt-1 text-sm text-gray-900 break-words">{value}</dd>
    </div>
);

const PublicationDetails: React.FC<PublicationDetailsProps> = ({ publication, onClose }) => {
  const { t } = useTranslation();

  return (
    <Modal
      isOpen={!!publication}
      onClose={onClose}
      title={t('publicationDetails')}
      footer={<Button variant="secondary" onClick={onClose}>{t('close')}</Button>}
    >
      <div className="space-y-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-800">{publication.title}</h3>
          <p className="text-sm text-gray-500 mt-1">{publication.authors.join(', ')}</p>
        </div>
        <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 text-sm">
          <DetailItem label={t('id')} value={<span className="font-mono">{publication.id}</span>} />
          <DetailItem label={t('status')} value={<span className="font-semibold">{publication.status}</span>} />
          <DetailItem label={t('type')} value={publication.publicationType} />
          <DetailItem label={t('date')} value={new Date(publication.publishedDate).toLocaleDateString()} />
           {publication.journalName && <DetailItem label={t('journalConferenceName')} value={publication.journalName} />}
           {publication.publisher && <DetailItem label={t('publisher')} value={publication.publisher} />}
           {publication.doi && <DetailItem label={t('doi')} value={publication.doi} />}
           {publication.journalUrl && <DetailItem label={t('journalUrl')} value={<a href={publication.journalUrl} target="_blank" rel="noopener noreferrer" className="text-brand-600 hover:underline">{publication.journalUrl}</a>} />}
           {publication.filePath && (
            <DetailItem 
              label={t('document')} 
              value={
                <a href="#" onClick={(e) => e.preventDefault()} className="text-brand-600 hover:underline flex items-center gap-1.5 cursor-pointer">
                  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4 flex-shrink-0"><path fillRule="evenodd" d="M15.75 2.75a.75.75 0 00-1.5 0V4h- proyectos.5a.75.75 0 000 1.5h.5v1.25a.75.75 0 001.5 0V5.5h.5a.75.75 0 000-1.5h-.5V2.75z" clipRule="evenodd" /><path d="M4 4.5A2.5 2.5 0 016.5 2H10v3.5a.5.5 0 00.5.5h3.5V15.5A2.5 2.5 0 0111.5 18h-5A2.5 2.5 0 014 15.5v-11z" /></svg>
                  {publication.filePath}
                </a>
              } 
            />
           )}
        </dl>
        
        <div className="sm:col-span-2">
          <h4 className="font-semibold text-gray-800 text-sm mb-1">{t('abstract')}</h4>
          <p className="text-gray-600 text-sm bg-gray-50 p-3 rounded-md border">{publication.abstract}</p>
        </div>
        {publication.references && (
            <div className="sm:col-span-2">
                <h4 className="font-semibold text-gray-800 text-sm mb-1">{t('references')}</h4>
                <pre className="text-gray-600 text-sm bg-gray-50 p-3 rounded-md border whitespace-pre-wrap font-sans">{publication.references}</pre>
            </div>
        )}
        {publication.aiSummary && (
            <div className="p-4 bg-brand-50 rounded-lg border border-brand-200">
              <h4 className="font-semibold text-brand-800 text-sm">{t('aiSummary')}</h4>
              <p className="text-sm text-gray-700 mt-1">{publication.aiSummary}</p>
            </div>
          )}
          {publication.aiKeywords && (
              <div className="p-4 bg-gray-50 rounded-lg border">
              <h4 className="font-semibold text-gray-800 text-sm">{t('aiKeywords')}</h4>
              <div className="flex flex-wrap gap-2 mt-2">
                {publication.aiKeywords.map((kw, i) => <span key={i} className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{kw}</span>)}
              </div>
            </div>
          )}
      </div>
    </Modal>
  );
};

export default PublicationDetails;