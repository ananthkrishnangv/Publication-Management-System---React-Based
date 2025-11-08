export type Language = 'en' | 'hi';

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Author' | 'Admin';
  status: 'Active' | 'Inactive';
}

export type PublicationStatus = 'Submitted' | 'Under Review' | 'Accepted' | 'Rejected' | 'Revision Required';

export type PublicationType = 'Journal' | 'Conference Paper' | 'Book' | 'Book Chapter' | 'Patent' | 'Report';

export interface Publication {
  id: string;
  title: string;
  authors: string[];
  publicationType: PublicationType;
  publishedDate: string;
  status: PublicationStatus;
  abstract: string;
  doi?: string;
  journalName?: string;
  publisher?: string;
  journalUrl?: string;
  references?: string;
  submittedBy: string;
  filePath?: string;
  aiSummary?: string;
  aiKeywords?: string[];
}

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info';
}