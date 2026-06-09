import type { AuditIssue, CrawlHistoryItem, CrawledPage, CrawlProfile, ProjectSummary, ReportItem } from './types';

export const projects: ProjectSummary[] = [
  { id: 'infranova', name: 'InfraNova Solution', domain: 'infranovasolution.de', score: 91, previousScore: 87, pages: 134, critical: 0, warnings: 18, status: 'Healthy', lastCrawl: 'Today, 09:40', nextCrawl: 'Mon, 06:00', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'golden-elements', name: 'Golden Elements', domain: 'goldenelements.de', score: 84, previousScore: 82, pages: 812, critical: 2, warnings: 47, status: 'Needs attention', lastCrawl: 'Yesterday, 22:10', nextCrawl: 'Tomorrow, 02:00', platform: 'Shopify', frequency: 'Weekly' },
  { id: 'flexofon', name: 'Flexofon', domain: 'flexofon.de', score: 78, previousScore: 81, pages: 296, critical: 4, warnings: 63, status: 'Needs attention', lastCrawl: '2 days ago', nextCrawl: 'Wed, 04:00', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'lovaena', name: 'Lovaena Café', domain: 'lovaena.de', score: 96, previousScore: 94, pages: 72, critical: 0, warnings: 7, status: 'Healthy', lastCrawl: '3 days ago', nextCrawl: 'Jul 1, 05:00', platform: 'WordPress', frequency: 'Monthly' },
  { id: 'circumvision', name: 'CircumVision', domain: 'circumvision.de', score: 71, previousScore: 76, pages: 188, critical: 7, warnings: 39, status: 'Critical', lastCrawl: '4 days ago', nextCrawl: 'Tonight, 03:00', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'reused-it', name: 'ReUsed IT', domain: 'reused-it.de', score: 88, previousScore: 85, pages: 244, critical: 1, warnings: 26, status: 'Healthy', lastCrawl: '5 days ago', nextCrawl: 'Fri, 03:30', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'fahrschule-aktiv', name: 'Fahrschule Aktiv', domain: 'fahrschule-aktiv.net', score: 82, previousScore: 80, pages: 96, critical: 1, warnings: 22, status: 'Needs attention', lastCrawl: '6 days ago', nextCrawl: 'Sat, 05:00', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'eundd-tiefbau', name: 'E&D Tiefbau', domain: 'eundd-tiefbau.de', score: 89, previousScore: 89, pages: 118, critical: 0, warnings: 20, status: 'Healthy', lastCrawl: '1 week ago', nextCrawl: 'Jun 15, 04:00', platform: 'WordPress', frequency: 'Monthly' },
  { id: 'hte-elektrotechnik', name: 'HTE Elektrotechnik', domain: 'hte-elektrotechnik.de', score: 86, previousScore: 83, pages: 84, critical: 0, warnings: 16, status: 'Healthy', lastCrawl: '1 week ago', nextCrawl: 'Jun 16, 06:00', platform: 'WordPress', frequency: 'Monthly' },
  { id: 'roots', name: 'ROOTS Against Racism', domain: 'roots-againstracism.com', score: 79, previousScore: 74, pages: 162, critical: 2, warnings: 33, status: 'Needs attention', lastCrawl: '8 days ago', nextCrawl: 'Tomorrow, 05:30', platform: 'WordPress', frequency: 'Weekly' },
  { id: 'beecab', name: 'BeeCab', domain: 'beecab.de', score: 75, previousScore: 72, pages: 58, critical: 3, warnings: 14, status: 'Needs attention', lastCrawl: '9 days ago', nextCrawl: 'Jun 20, 05:00', platform: 'WordPress', frequency: 'Monthly' },
  { id: 'taxi-go', name: 'Taxi Go', domain: 'taxi-go.de', score: 69, previousScore: 68, pages: 64, critical: 5, warnings: 21, status: 'Critical', lastCrawl: '10 days ago', nextCrawl: 'Tonight, 04:30', platform: 'WordPress', frequency: 'Weekly' }
];

export const issues: AuditIssue[] = [
  { id: 'broken-internal', title: 'Internal links return 4xx', category: 'Response codes', severity: 'CRITICAL', state: 'OPEN', affected: 7, change: -2, description: 'Internal links point to pages that return client errors.', recommendation: 'Update or remove the source links and redirect valuable legacy URLs.' },
  { id: 'noindex-indexable', title: 'Important pages contain noindex', category: 'Indexability', severity: 'CRITICAL', state: 'OPEN', affected: 2, change: 2, description: 'Pages with organic or internal-link value are blocked from indexing.', recommendation: 'Confirm intent and remove noindex from pages that should appear in search.' },
  { id: 'duplicate-title', title: 'Duplicate page titles', category: 'Metadata', severity: 'HIGH', state: 'IN_PROGRESS', affected: 18, change: -6, description: 'Multiple indexable pages use the same title element.', recommendation: 'Write unique titles that represent each page and its search intent.' },
  { id: 'canonical-mismatch', title: 'Canonical points to non-indexable URL', category: 'Canonicals', severity: 'HIGH', state: 'OPEN', affected: 5, change: 1, description: 'Declared canonical targets cannot be indexed or do not resolve correctly.', recommendation: 'Point canonical tags to valid, indexable 200 status URLs.' },
  { id: 'missing-meta', title: 'Meta description missing', category: 'Metadata', severity: 'MEDIUM', state: 'OPEN', affected: 26, change: -3, description: 'Indexable pages do not contain a meta description.', recommendation: 'Add useful descriptions to priority commercial and informational pages.' },
  { id: 'deep-pages', title: 'Indexable pages deeper than level 4', category: 'Internal linking', severity: 'MEDIUM', state: 'OPEN', affected: 14, change: 0, description: 'Important pages require too many internal clicks from the homepage.', recommendation: 'Add contextual links and strengthen category and service navigation.' },
  { id: 'missing-alt', title: 'Images missing alt text', category: 'Images', severity: 'LOW', state: 'OPEN', affected: 43, change: -9, description: 'Image elements have no alternative text.', recommendation: 'Add concise contextual alt text where the image communicates meaningful content.' },
  { id: 'large-images', title: 'Images larger than 300 KB', category: 'Performance', severity: 'OPPORTUNITY', state: 'OPEN', affected: 31, change: -4, description: 'Large assets can increase loading time and Core Web Vitals risk.', recommendation: 'Resize, compress and serve modern image formats where appropriate.' }
];

export const activity = [
  { text: 'InfraNova crawl completed with a health score of 91', time: '12 min ago', type: 'good' },
  { text: '2 new indexability issues detected on Golden Elements', time: '1 hr ago', type: 'bad' },
  { text: 'Flexofon resolved 11 metadata warnings', time: 'Yesterday', type: 'good' },
  { text: 'CircumVision weekly crawl failed and was queued again', time: 'Yesterday', type: 'bad' },
  { text: 'ROOTS audit report was generated for the client folder', time: '2 days ago', type: 'good' }
];

export const crawlHistory: CrawlHistoryItem[] = [
  { id: 'crawl-101', projectId: 'infranova', projectName: 'InfraNova Solution', domain: 'infranovasolution.de', status: 'COMPLETED', started: 'Today, 09:40', duration: '4m 21s', pages: 134, score: 91, scoreChange: 4, newIssues: 1, resolvedIssues: 8 },
  { id: 'crawl-102', projectId: 'golden-elements', projectName: 'Golden Elements', domain: 'goldenelements.de', status: 'COMPLETED', started: 'Yesterday, 22:10', duration: '18m 04s', pages: 812, score: 84, scoreChange: 2, newIssues: 4, resolvedIssues: 11 },
  { id: 'crawl-103', projectId: 'flexofon', projectName: 'Flexofon', domain: 'flexofon.de', status: 'COMPLETED', started: 'Jun 7, 04:00', duration: '9m 18s', pages: 296, score: 78, scoreChange: -3, newIssues: 12, resolvedIssues: 3 },
  { id: 'crawl-104', projectId: 'circumvision', projectName: 'CircumVision', domain: 'circumvision.de', status: 'FAILED', started: 'Jun 6, 03:00', duration: '1m 07s', pages: 42, score: 71, scoreChange: -5, newIssues: 0, resolvedIssues: 0 },
  { id: 'crawl-105', projectId: 'reused-it', projectName: 'ReUsed IT', domain: 'reused-it.de', status: 'COMPLETED', started: 'Jun 5, 03:30', duration: '7m 45s', pages: 244, score: 88, scoreChange: 3, newIssues: 2, resolvedIssues: 9 },
  { id: 'crawl-106', projectId: 'roots', projectName: 'ROOTS Against Racism', domain: 'roots-againstracism.com', status: 'QUEUED', started: 'Scheduled tonight', duration: '-', pages: 0, score: 79, scoreChange: 0, newIssues: 0, resolvedIssues: 0 }
];

export const crawledPages: CrawledPage[] = [
  { url: '/', statusCode: 200, indexability: 'Indexable', title: 'Professional IT & Digital Solutions', wordCount: 841, crawlDepth: 0, inlinks: 96, issues: 0 },
  { url: '/leistungen/', statusCode: 200, indexability: 'Indexable', title: 'Our Services', wordCount: 1120, crawlDepth: 1, inlinks: 52, issues: 1 },
  { url: '/glasfaserausbau/', statusCode: 200, indexability: 'Indexable', title: 'Glasfaserausbau für Unternehmen', wordCount: 1624, crawlDepth: 2, inlinks: 31, issues: 0 },
  { url: '/asphaltierung-strassenbau/', statusCode: 200, indexability: 'Indexable', title: 'Asphaltierung & Straßenbau', wordCount: 1388, crawlDepth: 2, inlinks: 24, issues: 2 },
  { url: '/alte-leistung/', statusCode: 404, indexability: 'Non-indexable', title: '', wordCount: 0, crawlDepth: 3, inlinks: 7, issues: 3 },
  { url: '/kontakt/', statusCode: 200, indexability: 'Indexable', title: 'Kontakt', wordCount: 446, crawlDepth: 1, inlinks: 81, issues: 1 }
];

export const crawlProfiles: CrawlProfile[] = [
  { id: 'standard', name: 'Standard WordPress audit', description: 'Balanced crawl for local service websites, blogs and company pages.', rendering: 'Text HTML', maxUrls: 'Unlimited', integrations: ['GSC', 'GA4', 'PageSpeed'], projects: 8 },
  { id: 'shopify', name: 'Shopify ecommerce', description: 'Includes product canonicals, pagination, collections, images and structured data checks.', rendering: 'JavaScript', maxUrls: 'Unlimited', integrations: ['GSC', 'GA4', 'PageSpeed'], projects: 1 },
  { id: 'javascript', name: 'JavaScript application', description: 'Rendered crawl for app-like websites and client-side navigation.', rendering: 'JavaScript', maxUrls: '25,000', integrations: ['PageSpeed'], projects: 2 },
  { id: 'quick', name: 'Quick verification', description: 'Fast post-fix crawl limited to priority pages and error validation.', rendering: 'Text HTML', maxUrls: '2,000', integrations: ['GSC'], projects: 1 }
];

export const reports: ReportItem[] = [
  { id: 'report-1', projectName: 'InfraNova Solution', period: 'June 2026', generated: 'Today, 10:05', score: 91, resolved: 8, outstanding: 18 },
  { id: 'report-2', projectName: 'Golden Elements', period: 'June 2026', generated: 'Yesterday, 22:35', score: 84, resolved: 11, outstanding: 49 },
  { id: 'report-3', projectName: 'Flexofon', period: 'June 2026', generated: 'Jun 7, 04:30', score: 78, resolved: 3, outstanding: 67 },
  { id: 'report-4', projectName: 'Lovaena Café', period: 'May 2026', generated: 'Jun 2, 09:10', score: 96, resolved: 5, outstanding: 7 }
];

export const healthTrend = [74, 77, 76, 80, 82, 84, 86, 85, 87, 89, 88, 84];
