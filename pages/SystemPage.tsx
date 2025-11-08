
import React, { useState } from 'react';
import { useTranslation } from '../hooks/useTranslation';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { useNotification } from '../hooks/useNotification';
import { getPublications } from '../services/mockApiService';
import { getUsers } from '../services/userService';
import { exportToCsv, exportToJson } from '../utils/export';
import { CSIR_SERC_LOGO_URL } from '../constants';
import Input from '../components/common/Input';
import Modal from '../components/common/Modal';

const SystemPage: React.FC = () => {
  const { t } = useTranslation();
  const showNotification = useNotification();
  const [isExporting, setIsExporting] = useState(false);
  const [isBackingUp, setIsBackingUp] = useState(false);
  
  const [portalName, setPortalName] = useState('CSIR-SERC Publication Management System');
  const [logoUrl, setLogoUrl] = useState(CSIR_SERC_LOGO_URL);
  
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);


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
  
  const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.onloadend = () => {
            setLogoUrl(reader.result as string);
        };
        reader.readAsDataURL(file);
    }
  };

  const handlePortalSettingsSave = () => {
    showNotification('Portal settings saved successfully!', 'success');
  };

  const handleResetAllPasswords = () => {
    // This is a simulated action. In a real app, this would trigger a backend process.
    setIsResetModalOpen(false);
    showNotification(t('resetSuccess'), 'info');
  };


  return (
    <>
    <div className="container mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6">{t('system')}</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-2">{t('portalCustomization')}</h2>
                <p className="text-gray-500 text-sm mb-6">{t('portalCustomizationDesc')}</p>
                <div className="space-y-4">
                    <Input label={t('portalName')} id="portalName" value={portalName} onChange={(e) => setPortalName(e.target.value)} />
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">{t('uploadLogo')}</label>
                        <div className="flex items-center gap-4">
                            <img src={logoUrl} alt="Current logo" className="h-12 bg-gray-100 p-1 rounded-md border" />
                            <input type="file" accept="image/*" onChange={handleLogoChange} className="text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-brand-50 file:text-brand-700 hover:file:bg-brand-100"/>
                        </div>
                    </div>
                </div>
                 <div className="mt-6 text-right">
                    <Button onClick={handlePortalSettingsSave}>{t('saveChanges')}</Button>
                 </div>
              </div>
            </Card>
            <Card>
              <div className="p-6">
                <h2 className="text-xl font-semibold text-gray-700 mb-2">{t('dataManagement')}</h2>
                 <div className="space-y-6 mt-6">
                    <div>
                        <h3 className="font-medium text-gray-800">{t('exportPublicationsCSV')}</h3>
                        <p className="text-sm text-gray-500 mb-3">{t('exportPublicationsCSVDesc')}</p>
                        <Button onClick={handleExport} isLoading={isExporting}>{t('export')}</Button>
                    </div>
                    <div>
                        <h3 className="font-medium text-gray-800">{t('backupSystemData')}</h3>
                        <p className="text-sm text-gray-500 mb-3">{t('backupSystemDataDesc')}</p>
                        <Button onClick={handleBackup} isLoading={isBackingUp} variant="secondary">{t('backup')}</Button>
                    </div>
                </div>
              </div>
            </Card>
             <Card className="border-red-500">
              <div className="p-6">
                <h2 className="text-xl font-semibold text-red-700 mb-2">{t('dangerZone')}</h2>
                 <div className="space-y-6 mt-6">
                    <div>
                        <h3 className="font-medium text-gray-800">{t('resetAllPasswords')}</h3>
                        <p className="text-sm text-gray-500 mb-3">{t('resetAllPasswordsDesc')}</p>
                        <Button onClick={() => setIsResetModalOpen(true)} variant="danger">{t('reset')}</Button>
                    </div>
                </div>
              </div>
            </Card>
        </div>
        <Card>
          <div className="p-6">
            <h2 className="text-xl font-semibold text-gray-700 mb-2">{t('notificationSettings')}</h2>
            <p className="text-gray-500 text-sm mb-6">{t('notificationSettingsDesc')}</p>
            <div className="space-y-6">
                <div>
                    <ToggleSwitch label={t('enableSmtp')} />
                    <Input label="SMTP Host" id="smtp-host" disabled placeholder="smtp.example.com" className="mt-2"/>
                </div>
                 <div>
                    <ToggleSwitch label={t('enableTelegram')} />
                    <Input label="Telegram Bot Token" id="telegram-token" disabled placeholder="123456:ABC-DEF1234ghIkl-zyx57W2v1u123ew11" className="mt-2"/>
                </div>
                <div>
                    <ToggleSwitch label={t('enableWhatsapp')} />
                    <Input label="WhatsApp API Endpoint" id="whatsapp-api" disabled placeholder="https://graph.facebook.com/v18.0/..." className="mt-2"/>
                </div>
                <div>
                    <ToggleSwitch label={t('enableSms')} />
                    <Input label="Twilio Account SID" id="sms-api" disabled placeholder="ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxx" className="mt-2"/>
                </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
    <Modal
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        title={t('confirmAction')}
        footer={
          <div className="flex justify-end gap-x-2">
            <Button variant="secondary" onClick={() => setIsResetModalOpen(false)}>{t('cancel')}</Button>
            <Button variant="danger" onClick={handleResetAllPasswords}>{t('reset')}</Button>
          </div>
        }
      >
        <p>{t('resetPasswordsConfirm')}</p>
      </Modal>
    </>
  );
};

const ToggleSwitch = ({ label }: { label: string }) => (
    <label className="flex items-center justify-between cursor-pointer">
        <span className="font-medium text-gray-700 select-none">{label}</span>
        <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
            <input type="checkbox" name="toggle" className="toggle-checkbox absolute block w-6 h-6 rounded-full bg-white border-4 appearance-none cursor-pointer"/>
            <label htmlFor="toggle" className="toggle-label block overflow-hidden h-6 rounded-full bg-gray-300 cursor-pointer"></label>
        </div>
        <style>{`
            .toggle-checkbox:checked { right: 0; border-color: #4f46e5; }
            .toggle-checkbox:checked + .toggle-label { background-color: #4f46e5; }
        `}</style>
    </label>
);


export default SystemPage;