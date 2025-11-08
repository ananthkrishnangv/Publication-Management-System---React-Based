import React, { useState } from 'react';
import { useTranslation } from '../../hooks/useTranslation';
import { PUBLICATION_TYPES } from '../../constants';
import { addPublication } from '../../services/mockApiService';
import { analyzeAbstract } from '../../services/geminiService';
import { Publication } from '../../types';
import Button from '../common/Button';
import Input from '../common/Input';
import Select from '../common/Select';
import Spinner from '../common/Spinner';

interface PublicationFormProps {
  onSuccess: () => void;
}

type FormData = Omit<Publication, 'id' | 'status' | 'submittedBy'>;

const STEPS = [
    { id: 1, title: 'step1'},
    { id: 2, title: 'step2'},
    { id: 3, title: 'step3'},
    { id: 4, title: 'step4'},
];


const PublicationForm: React.FC<PublicationFormProps> = ({ onSuccess }) => {
  const { t } = useTranslation();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    title: '',
    authors: [],
    publicationType: 'Journal',
    publishedDate: '',
    abstract: '',
    journalName: '',
    publisher: '',
    doi: '',
    journalUrl: '',
    references: '',
    filePath: '',
  });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'authors') {
      setFormData(prev => ({ ...prev, authors: value.split(',').map(a => a.trim()) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFileError(null);
    const file = e.target.files?.[0];

    if (file) {
      const allowedTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
      const maxSize = 10 * 1024 * 1024; // 10MB

      if (!allowedTypes.includes(file.type)) {
        setFileError(t('invalidFileTypeError'));
        setSelectedFile(null);
        e.target.value = '';
        return;
      }

      if (file.size > maxSize) {
        setFileError(t('fileTooLargeError'));
        setSelectedFile(null);
        e.target.value = '';
        return;
      }
      
      setSelectedFile(file);
      setFormData(prev => ({ ...prev, filePath: file.name }));
    }
  };
  
  const removeSelectedFile = () => {
    setSelectedFile(null);
    setFormData(prev => ({ ...prev, filePath: '' }));
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };


  const nextStep = () => setStep(s => Math.min(s + 1, 4));
  const prevStep = () => setStep(s => Math.max(s - 1, 1));
  
  const handleAnalyze = async () => {
    if (formData.abstract.length < 50) {
      alert("Please provide a more detailed abstract (at least 50 characters) for analysis.");
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await analyzeAbstract(formData.abstract);
      setFormData(prev => ({...prev, aiSummary: result.summary, aiKeywords: result.keywords}));
    } catch(error) {
       console.error("Analysis failed", error);
    } finally {
      setIsAnalyzing(false);
    }
    nextStep();
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await addPublication(formData);
      onSuccess();
    } catch (error) {
      console.error('Submission failed:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <Input label={t('publicationTitle')} id="title" name="title" value={formData.title} onChange={handleChange} required />
            <Input label={t('authorNames')} id="authors" name="authors" value={formData.authors.join(', ')} onChange={handleChange} required />
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <Select label={t('publicationType')} id="publicationType" name="publicationType" value={formData.publicationType} onChange={handleChange}>
              {PUBLICATION_TYPES.map(type => <option key={type} value={type}>{type}</option>)}
            </Select>
            <Input label={t('publicationDate')} id="publishedDate" name="publishedDate" type="date" value={formData.publishedDate} onChange={handleChange} required />
            <Input label={t('journalConferenceName')} id="journalName" name="journalName" value={formData.journalName || ''} onChange={handleChange} />
            <Input label={t('publisher')} id="publisher" name="publisher" value={formData.publisher || ''} onChange={handleChange} />
            <Input label={t('doi')} id="doi" name="doi" value={formData.doi || ''} onChange={handleChange} />
            <Input label={t('journalUrl')} id="journalUrl" name="journalUrl" value={formData.journalUrl || ''} onChange={handleChange} placeholder="https://example.com/journal-link" />
             <div>
                <label htmlFor="references" className="block text-sm font-medium text-gray-700 mb-1">{t('references')}</label>
                <textarea id="references" name="references" rows={4} value={formData.references || ''} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent sm:text-sm" placeholder="List references, one per line."></textarea>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div>
              <label htmlFor="abstract" className="block text-sm font-medium text-gray-700 mb-1">{t('abstract')}</label>
              <textarea id="abstract" name="abstract" rows={8} value={formData.abstract} onChange={handleChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-2 focus:ring-brand-500 focus:border-transparent sm:text-sm" required></textarea>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">{t('uploadDocument')}</label>
              {selectedFile ? (
                <div className="mt-2 p-3 bg-gray-50 border rounded-md flex items-center justify-between animate-fade-in">
                  <div className="text-sm">
                    <p className="font-medium text-gray-800">{t('fileSelected')}</p>
                    <p className="text-green-600 font-medium">{selectedFile.name}</p>
                  </div>
                  <Button type="button" variant="danger" size="sm" onClick={removeSelectedFile}>{t('removeFile')}</Button>
                </div>
              ) : (
                <label htmlFor="file-upload" className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md cursor-pointer hover:border-brand-500 bg-white hover:bg-gray-50 transition-colors">
                  <div className="space-y-1 text-center">
                    <svg className="mx-auto h-12 w-12 text-gray-400" stroke="currentColor" fill="none" viewBox="0 0 48 48" aria-hidden="true"><path d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    <p className="text-sm text-gray-600">Drag & drop or <span className="font-semibold text-brand-600">click to upload</span></p>
                    <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".pdf,.docx" />
                  </div>
                </label>
              )}
              {fileError && <p className="mt-2 text-sm text-red-600 animate-fade-in">{fileError}</p>}
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-gray-800 border-b pb-2">{t('reviewYourSubmission')}</h3>
            <div className="space-y-3 text-sm">
                <p><strong>{t('title')}:</strong> {formData.title}</p>
                <p><strong>{t('authors')}:</strong> {formData.authors.join(', ')}</p>
                <p><strong>{t('type')}:</strong> {formData.publicationType}</p>
                <p><strong>{t('date')}:</strong> {formData.publishedDate}</p>
                {formData.publisher && <p><strong>{t('publisher')}:</strong> {formData.publisher}</p>}
                {formData.journalUrl && <p><strong>{t('journalUrl')}:</strong> {formData.journalUrl}</p>}
                {formData.filePath && <p><strong>{t('document')}:</strong> {formData.filePath}</p>}
            </div>
            {formData.aiSummary && (
              <div className="mt-4 p-4 bg-brand-50 rounded-lg border border-brand-200">
                <h4 className="font-semibold text-brand-800">{t('aiSummary')}</h4>
                <p className="text-sm text-gray-700 mt-1">{formData.aiSummary}</p>
              </div>
            )}
            {formData.aiKeywords && (
               <div className="mt-2 p-4 bg-gray-50 rounded-lg border">
                <h4 className="font-semibold text-gray-800">{t('aiKeywords')}</h4>
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.aiKeywords.map((kw, i) => <span key={i} className="bg-gray-200 text-gray-800 text-xs font-medium px-2.5 py-0.5 rounded-full">{kw}</span>)}
                </div>
              </div>
            )}
          </div>
        );
      default: return null;
    }
  };

  return (
    <form onSubmit={e => e.preventDefault()}>
      <div className="mb-8">
        <nav aria-label="Progress">
          <ol role="list" className="flex items-center">
            {STEPS.map((s, index) => (
              <li key={s.id} className={`relative ${index !== STEPS.length - 1 ? 'pr-8 sm:pr-20' : ''}`}>
                {s.id < step ? (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-brand-600" />
                    </div>
                    <span className="relative w-8 h-8 flex items-center justify-center bg-brand-600 rounded-full text-white font-bold">✓</span>
                  </>
                ) : s.id === step ? (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <span className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-brand-600 rounded-full">
                      <span className="text-brand-600">{s.id}</span>
                    </span>
                  </>
                ) : (
                  <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                      <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <span className="relative w-8 h-8 flex items-center justify-center bg-white border-2 border-gray-300 rounded-full">
                      <span className="text-gray-500">{s.id}</span>
                    </span>
                  </>
                )}
              </li>
            ))}
          </ol>
        </nav>
      </div>
      
      <div className="min-h-[300px]">
        {renderStepContent()}
      </div>
      
      <div className="mt-8 flex justify-between items-center">
        <div>
            {step > 1 && <Button variant="secondary" onClick={prevStep}>{t('previous')}</Button>}
        </div>
        <div>
            {step < 3 && <Button onClick={nextStep}>{t('next')}</Button>}
            {step === 3 && <Button onClick={handleAnalyze} isLoading={isAnalyzing}>{t('aiAnalysis')}</Button>}
            {step === 4 && <Button onClick={handleSubmit} isLoading={isSubmitting}>{t('submit')}</Button>}
        </div>
      </div>
    </form>
  );
};

export default PublicationForm;