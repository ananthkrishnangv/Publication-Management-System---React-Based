import { Publication, PublicationStatus, PublicationType } from '../types';

let mockPublications: Publication[] = [
  {
    id: 'SERC-2023-001',
    title: 'Structural Analysis of High-Rise Buildings under Seismic Loads',
    authors: ['A. Sharma', 'B. Gupta'],
    publicationType: 'Journal',
    publishedDate: '2023-10-15',
    status: 'Accepted',
    abstract: 'This paper presents a comprehensive study on the seismic performance of reinforced concrete high-rise buildings. Various structural models are analyzed using non-linear time-history analysis.',
    doi: '10.1016/j.engstruct.2023.115021',
    journalName: 'Engineering Structures',
    publisher: 'Elsevier',
    journalUrl: 'https://www.sciencedirect.com/journal/engineering-structures',
    references: `1. Chopra, A. K. (2012). Dynamics of Structures: Theory and Applications to Earthquake Engineering. Prentice Hall.\n2. FEMA P-58, (2012). Seismic Performance Assessment of Buildings. Federal Emergency Management Agency.`,
    submittedBy: 'Dr. R. Kumar',
    aiSummary: "The study evaluates the seismic performance of tall concrete buildings through non-linear time-history analysis, concluding that specific design modifications can significantly improve safety and resilience.",
    aiKeywords: ['Seismic Analysis', 'High-Rise Buildings', 'Structural Engineering', 'Reinforced Concrete'],
    filePath: 'SERC-2023-001_Seismic_Loads.pdf',
  },
  {
    id: 'SERC-2023-002',
    title: 'Advanced Composite Materials in Bridge Construction',
    authors: ['C. Reddy', 'D. Patel'],
    publicationType: 'Conference Paper',
    publishedDate: '2023-08-22',
    status: 'Accepted',
    abstract: 'This paper explores the application of fiber-reinforced polymer (FRP) composites in modern bridge construction, highlighting benefits in durability and maintenance.',
    journalName: 'International Conference on Civil Engineering',
    publisher: 'IEEE',
    submittedBy: 'Dr. C. Reddy',
    aiSummary: "This research investigates the use of fiber-reinforced polymer (FRP) composites for bridge construction, identifying key advantages in material longevity and reduced upkeep requirements.",
    aiKeywords: ['FRP Composites', 'Bridge Construction', 'Civil Engineering', 'Material Science'],
    filePath: 'SERC-2023-002_Composite_Materials.docx',
  },
  {
    id: 'SERC-2024-001',
    title: 'Fatigue Life Assessment of Steel Structures',
    authors: ['E. Singh'],
    publicationType: 'Journal',
    publishedDate: '2024-01-05',
    status: 'Under Review',
    abstract: 'A new methodology for assessing the fatigue life of welded steel connections is proposed, incorporating machine learning techniques for predictive analysis.',
    journalName: 'Journal of Structural Integrity',
    publisher: 'Springer',
    submittedBy: 'Dr. E. Singh',
  },
    {
    id: 'SERC-2024-003',
    title: 'AI in Structural Health Monitoring',
    authors: ['G. Iyer'],
    publicationType: 'Conference Paper',
    publishedDate: '2024-05-20',
    status: 'Rejected',
    abstract: 'This paper was rejected due to methodological concerns regarding the dataset used for training the AI models.',
    journalName: 'AI and Structures Conference',
    submittedBy: 'Dr. G. Iyer',
  },
  {
    id: 'SERC-2024-002',
    title: 'A Guide to Modern Structural Engineering',
    authors: ['F. Khan', 'G. Iyer'],
    publicationType: 'Book',
    publishedDate: '2024-03-10',
    status: 'Submitted',
    abstract: 'This book covers fundamental and advanced topics in structural engineering, serving as a comprehensive guide for students and professionals.',
    publisher: 'CSIR Publications',
    submittedBy: 'Dr. R. Kumar',
  },
  {
    id: 'SERC-2022-005',
    title: 'Sustainable Concrete Technology',
    authors: ['H. Verma'],
    publicationType: 'Journal',
    publishedDate: '2022-11-30',
    status: 'Accepted',
    abstract: 'An investigation into the use of recycled materials in concrete to promote sustainability in the construction industry.',
    doi: '10.1016/j.conbuildmat.2022.129345',
    journalName: 'Construction and Building Materials',
    publisher: 'Elsevier',
    journalUrl: 'https://www.sciencedirect.com/journal/construction-and-building-materials',
    submittedBy: 'Dr. A. Sharma',
    aiSummary: "This work examines incorporating recycled materials into concrete, aiming to enhance sustainability within the construction sector. The findings show promising results for green building practices.",
    aiKeywords: ['Sustainable Concrete', 'Recycled Materials', 'Green Construction'],
    filePath: 'SERC-2022-005_Sustainable_Concrete.pdf',
  }
];

export const getPublications = async (): Promise<Publication[]> => {
  return new Promise(resolve => setTimeout(() => resolve([...mockPublications]), 500));
};

export const addPublication = async (publication: Omit<Publication, 'id' | 'status' | 'submittedBy'>): Promise<Publication> => {
  return new Promise(resolve => {
    setTimeout(() => {
      const newId = `SERC-${new Date().getFullYear()}-${String(mockPublications.length + 1).padStart(3, '0')}`;
      const newPublication: Publication = {
        ...publication,
        id: newId,
        status: 'Submitted',
        publishedDate: new Date().toISOString().split('T')[0], // Set current date on submission
        submittedBy: 'Dr. R. Kumar', // Assuming a logged-in user
      };
      mockPublications.unshift(newPublication);
      resolve(newPublication);
    }, 1000);
  });
};

export const updatePublicationStatus = async (id: string, status: PublicationStatus): Promise<Publication> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const index = mockPublications.findIndex(p => p.id === id);
            if (index !== -1) {
                mockPublications[index].status = status;
                resolve(mockPublications[index]);
            } else {
                reject(new Error('Publication not found'));
            }
        }, 500);
    });
};

export const getAnalyticsData = async () => {
  return new Promise(resolve => {
    setTimeout(() => {
      const total = mockPublications.length;
      const pending = mockPublications.filter(p => p.status === 'Under Review' || p.status === 'Submitted').length;
      const accepted = mockPublications.filter(p => p.status === 'Accepted').length;
      const rejected = mockPublications.filter(p => p.status === 'Rejected').length;
      
      const byYear = mockPublications.reduce((acc, p) => {
        const year = new Date(p.publishedDate).getFullYear();
        acc[year] = (acc[year] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);
      
      const byType = mockPublications.reduce((acc, p) => {
        acc[p.publicationType] = (acc[p.publicationType] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const byStatus = mockPublications.reduce((acc, p) => {
        acc[p.status] = (acc[p.status] || 0) + 1;
        return acc;
      }, {} as Record<string, number>);

      const submissionTrend = Array.from({length: 12}, (_, i) => {
        const d = new Date();
        d.setMonth(d.getMonth() - i);
        return {
          name: d.toLocaleString('default', { month: 'short', year: '2-digit' }),
          submissions: 0,
        };
      }).reverse();

      mockPublications.forEach(p => {
        const subDate = new Date(p.publishedDate);
        const monthYear = subDate.toLocaleString('default', { month: 'short', year: '2-digit' });
        const trendData = submissionTrend.find(t => t.name === monthYear);
        if (trendData) {
          trendData.submissions++;
        }
      });

      resolve({
        summary: { total, pending, accepted, rejected },
        byYear: Object.entries(byYear).map(([year, count]) => ({ name: year, publications: count })).sort((a,b) => a.name.localeCompare(b.name)),
        byType: Object.entries(byType).map(([type, count]) => ({ name: type, value: count })),
        byStatus: Object.entries(byStatus).map(([status, count]) => ({ name: status, value: count})),
        submissionTrend,
      });
    }, 300);
  });
};