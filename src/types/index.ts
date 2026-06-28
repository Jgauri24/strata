export type EnrichmentStatus = 'pending' | 'success' | 'failed' | 'skipped';

export interface FundingRound {
  amount: string;
  date: string;
  stage: string;
  investors: string[];
}

export interface NewsItem {
  title: string;
  date: string;
  url: string;
  source: string;
}

export interface HiringSignal {
  role: string;
  department: string;
  datePosted: string;
}

export interface ScoreBreakdown {
  companyFit: number;
  intentSignals: number;
  timing: number;
}

export interface Lead {
  id: string;
  
  // Core
  firstName: string;
  lastName: string;
  email?: string;
  phone?: string;
  
  // Professional
  jobTitle?: string;
  seniority?: string; // 'C-Level' | 'VP' | 'Director' | 'Manager' | 'IC'
  linkedinUrl?: string;
  twitterUrl?: string;
  
  // Company
  company: string;
  companyDomain?: string;
  companySize?: string;
  industry?: string;
  location?: string;
  
  // Enrichment
  companyFunding?: FundingRound[];
  recentNews?: NewsItem[];
  hiringSignals?: HiringSignal[];
  techStack?: string[];
  
  // AI
  leadScore?: number;
  scoreBreakdown?: ScoreBreakdown;
  aiOutreach?: string;
  outreachTone?: string;
  
  // Meta
  tags?: string[];
  status?: 'new' | 'contacted' | 'replied' | 'qualified' | 'disqualified';
  sequenceId?: string;
  sequenceStep?: number;
  enrichmentStatus?: Record<string, EnrichmentStatus>;
  
  createdAt: string;
  updatedAt: string;
}

export interface ColumnDefinition {
  id: keyof Lead | string;
  header: string;
  type: 'text' | 'email' | 'url' | 'number' | 'badge' | 'ai' | 'enrichment';
  width: number;
  visible: boolean;
  pinned?: 'left' | 'right';
}
