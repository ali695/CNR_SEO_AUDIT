export type Severity = 'CRITICAL' | 'HIGH' | 'MEDIUM' | 'LOW' | 'OPPORTUNITY';
export type IssueState = 'OPEN' | 'IN_PROGRESS' | 'FIXED' | 'IGNORED';
export type CrawlStatus = 'COMPLETED' | 'RUNNING' | 'QUEUED' | 'FAILED';

export interface ProjectSummary {
  id: string;
  name: string;
  domain: string;
  score: number;
  previousScore: number;
  pages: number;
  critical: number;
  warnings: number;
  status: 'Healthy' | 'Needs attention' | 'Critical';
  lastCrawl: string;
  nextCrawl: string;
  platform: string;
  frequency: 'Daily' | 'Weekly' | 'Monthly';
}

export interface AuditIssue {
  id: string;
  title: string;
  category: string;
  severity: Severity;
  state: IssueState;
  affected: number;
  change: number;
  description: string;
  recommendation: string;
}

export interface CrawlHistoryItem {
  id: string;
  projectId: string;
  projectName: string;
  domain: string;
  status: CrawlStatus;
  started: string;
  duration: string;
  pages: number;
  score: number;
  scoreChange: number;
  newIssues: number;
  resolvedIssues: number;
}

export interface CrawledPage {
  url: string;
  statusCode: number;
  indexability: string;
  title: string;
  wordCount: number;
  crawlDepth: number;
  inlinks: number;
  issues: number;
}

export interface CrawlProfile {
  id: string;
  name: string;
  description: string;
  rendering: 'Text HTML' | 'JavaScript';
  maxUrls: string;
  integrations: string[];
  projects: number;
}

export interface ReportItem {
  id: string;
  projectName: string;
  period: string;
  generated: string;
  score: number;
  resolved: number;
  outstanding: number;
}
