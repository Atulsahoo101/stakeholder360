export interface Stakeholder {
  id: string;
  name: string;
  title: string;
  designation?: string; // Same as title but can be different
  designationSeniority?: string; // e.g., "VP", "Director", "Manager"
  company: string;
  department?: string;
  location: string;
  email: string;
  phone?: string;
  linkedinUrl: string;
  photoUrl: string;
  bio?: string;
  projects: string[];
  interests: string[];
  reportsTo?: string;
  reportingManagerTitle?: string;
  directReports: string[];
  lastContact?: Date;
  nextFollowUp?: Date;
  relationship: string;
  tags: string[];
  // Account Information
  accountName: string;
  clientName?: string;
  subsidiaryVertical: string;
  workingGroup: string;
  businessUnit: string;
  businessGroup?: string;
  businessSegment?: string;
  businessFunctions?: string;
  serviceLine: string;
  
  // Lead & Engagement
  leadPriority?: string;
  mathcoLinkedInConnects?: string[];
  mutualConnections?: string[];
  introductionPath?: string; // Single value like "Direct Outreach", "Secondary Connection", etc.
  pursuedInPast?: boolean;
  backgroundContext?: string;
  
  // Lead Status & Tracking
  whoWillReachOut?: string;
  leverForReachout?: string[];
  leadStatus?: string;
  
  // Contractors - company names with counts
  contractorCompanies?: ContractorCompany[];
}

export interface ContractorCompany {
  name: string;
  count: number;
}

export interface OutreachActivity {
  id: string;
  stakeholderId: string;
  date: Date;
  type: 'email' | 'call' | 'meeting' | 'linkedin';
  subject?: string;
  outcome: 'positive' | 'neutral' | 'negative' | 'no-response';
  notes: string;
  performedBy: string;
  activityType: string;   // <-- FIXED (UI expects this)

}

export interface CaseStudy {
  id: string;
  title: string;
  industry: string;
  summary: string;
  outcomes: string[];
  stakeholderId: string;
  description: string;   // <-- FIXED (UI expects this)

}