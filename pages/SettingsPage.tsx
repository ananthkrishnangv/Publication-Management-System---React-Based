
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useNotification } from '../hooks/useNotification';
import { getPublications } from '../services/mockApiService';
import { getUsers } from '../services/userService';
import { exportToCsv, exportToJson } from '../utils/export';

const SystemPage: React.FC = () => {
  const { t } = useTranslation();
  const showNotification = useNotification();
  const [isExporting, setIsExporting] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
        const publications = await getPublications();
        exportToCsv(publications, 'publications_export.csv');
        showNotification(t('exportSuccess'), 'success');
    } catch (error) {
        showNotification('Export failed.', 'error');
    } finally {
        setIsExporting(false);
    }
  };
  
  const handleBackup = async () => {
    setIsBackingUp(true);
    try {
        const [publications, users] = await Promise.all([getPublications(), getUsers()]);
        const backupData = {
            publications,
            users,
            backupDate: new Date().toISOString()
        };
        exportToJson(backupData, 'system_backup.json');
        showNotification(t('backupSuccess'), 'success');
    } catch (error) {
        showNotification('Backup failed.', 'error');
    } finally {
        setIsBackingUp(false);
    }
  };

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">{t('system')}</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('dataManagement')}</h2>
            <div className="space-y-4">
                <div>
                    <h3 className="font-medium text-gray-800">{t('exportPublicationsCSV')}</h3>
                    <p className="text-sm text-gray-500 mb-2">Export a CSV file of all publication records for reporting and analysis.</p>
                    <Button onClick={handleExport} isLoading={isExporting}>{t('export')}</Button>
                </div>
                <div>
                    <h3 className="font-medium text-gray-800">{t('backupSystemData')}</h3>
                    <p className="text-sm text-gray-500 mb-2">Create a full backup of all system data, including publications and users, in JSON format.</p>
                    <Button onClick={handleBackup} isLoading={isBackingUp} variant="secondary">{t('backup')}</Button>
                </div>
            </div>
          </div>
        </Card>
         <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-4">{t('notificationSettings')}</h2>
            <p className="text-gray-500 text-sm mb-4">Configure system-wide notifications. (UI simulation only)</p>
            <div className="space-y-4">
                <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <span className="font-medium text-gray-700">{t('enableSmtp')}</span>
                    <input type="checkbox" className="toggle-checkbox" />
                </label>
                 <label className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border">
                    <span className="font-medium text-gray-700">{t('enableTelegram')}</span>
                    <input type="checkbox" className="toggle-checkbox" />
                </label>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SystemPage;

// Simple toggle switch styling can be handled with Tailwind plugins or custom CSS.
// For this example, a simple checkbox is used. Add a `tailwind.config.js` for plugins if needed.
