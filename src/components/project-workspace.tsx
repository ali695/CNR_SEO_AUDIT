'use client';

import { useMemo, useState } from 'react';
import { Activity, ArrowDownRight, ArrowUpRight, CheckCircle2, Gauge, Link2, Settings2, TableProperties } from 'lucide-react';
import { IssueTable } from '@/components/issue-table';
import { ExportButton } from '@/components/export-button';
import { HealthGauge } from '@/components/health-gauge';
import { RunCrawlButton } from '@/components/run-crawl-button';
import type { AuditIssue, CrawlHistoryItem, CrawledPage, ProjectSummary } from '@/lib/types';

const tabs = [
  { id: 'issues', label: 'Issues', icon: CheckCircle2 },
  { id: 'pages', label: 'Crawled pages', icon: TableProperties },
  { id: 'links', label: 'Internal linking', icon: Link2 },
  { id: 'performance', label: 'Performance', icon: Gauge },
  { id: 'history', label: 'History', icon: Activity },
  { id: 'settings', label: 'Settings', icon: Settings2 }
] as const;

type TabId = (typeof tabs)[number]['id'];

export function ProjectWorkspace({ project, issues, pages, history }: { project: ProjectSummary; issues: AuditIssue[]; pages: CrawledPage[]; history: CrawlHistoryItem[] }) {
  const [activeTab, setActiveTab] = useState<TabId>('issues');
  const delta = project.score - project.previousScore;
  const issueRows = useMemo(() => issues.map((issue) => ({ Issue: issue.title, Severity: issue.severity, Status: issue.state, Affected: issue.affected, Category: issue.category })), [issues]);

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Site audit</div>
          <h1>{project.name}</h1>
          <div className="subtext">{project.domain} · Last crawled {project.lastCrawl} · {project.platform}</div>
        </div>
        <div className="head-actions">
          <ExportButton filename={`${project.id}-issues.csv`} rows={issueRows} label="Export issues" />
          <RunCrawlButton projectId={project.id} url={`https://${project.domain}`} />
        </div>
      </div>

      <div className="project-hero">
        <section className="card hero-info">
          <div className="section-head compact"><div><div className="section-title">Audit summary</div><div className="domain">Weighted technical health based on issue impact</div></div><span className={`score-change ${delta >= 0 ? 'positive' : 'negative'}`}>{delta >= 0 ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}{Math.abs(delta)} since previous crawl</span></div>
          <p className="subtext">The website is technically stable, but indexability and metadata changes need attention before the next reporting cycle.</p>
          <div className="summary-metrics">
            <div><div className="kpi-label">Crawled pages</div><div className="summary-value">{project.pages.toLocaleString()}</div></div>
            <div><div className="kpi-label">Critical issues</div><div className="summary-value danger-text">{project.critical}</div></div>
            <div><div className="kpi-label">Warnings</div><div className="summary-value warning-text">{project.warnings}</div></div>
            <div><div className="kpi-label">Frequency</div><div className="summary-value text-value">{project.frequency}</div></div>
          </div>
          <div className="category-strip">
            <div><span className="category-dot critical" /> Crawlability <strong>9</strong></div>
            <div><span className="category-dot high" /> Metadata <strong>44</strong></div>
            <div><span className="category-dot medium" /> Internal links <strong>18</strong></div>
            <div><span className="category-dot opportunity" /> Performance <strong>31</strong></div>
          </div>
        </section>
        <section className="card health-card"><HealthGauge score={project.score} /><div className="health-context"><strong>{project.status}</strong><span>Previous score: {project.previousScore}</span><span>Next crawl: {project.nextCrawl}</span></div></section>
      </div>

      <section className="card section-card workspace-card">
        <div className="tabbar">
          {tabs.map(({ id, label, icon: Icon }) => <button key={id} className={`tab ${activeTab === id ? 'active' : ''}`} onClick={() => setActiveTab(id)}><Icon size={15} />{label}{id === 'issues' && <span className="badge badge-red">{issues.length}</span>}</button>)}
        </div>

        {activeTab === 'issues' && <><div className="section-head"><div><div className="section-title">Technical issues</div><div className="domain">Prioritised by SEO impact and affected URLs</div></div></div><IssueTable issues={issues} /></>}
        {activeTab === 'pages' && <PagesTable pages={pages} />}
        {activeTab === 'links' && <InternalLinksPanel />}
        {activeTab === 'performance' && <PerformancePanel />}
        {activeTab === 'history' && <HistoryPanel history={history} />}
        {activeTab === 'settings' && <ProjectSettings project={project} />}
      </section>
    </main>
  );
}

function PagesTable({ pages }: { pages: CrawledPage[] }) {
  return <div><div className="section-head"><div><div className="section-title">Crawled pages</div><div className="domain">URL-level crawl, indexability and content data</div></div><ExportButton filename="crawled-pages.csv" rows={pages.map((page) => ({ URL: page.url, Status: page.statusCode, Indexability: page.indexability, Title: page.title, Words: page.wordCount, Depth: page.crawlDepth, Inlinks: page.inlinks, Issues: page.issues }))} /></div><div className="table-wrap"><table><thead><tr><th>URL</th><th>Status</th><th>Indexability</th><th>Title</th><th>Words</th><th>Depth</th><th>Inlinks</th><th>Issues</th></tr></thead><tbody>{pages.map((page) => <tr key={page.url}><td><strong>{page.url}</strong></td><td><span className={`status-code ${page.statusCode >= 400 ? 'bad' : 'good'}`}>{page.statusCode}</span></td><td>{page.indexability}</td><td>{page.title || 'Missing'}</td><td>{page.wordCount}</td><td>{page.crawlDepth}</td><td>{page.inlinks}</td><td><span className={`badge ${page.issues ? 'badge-orange' : 'badge-green'}`}>{page.issues}</span></td></tr>)}</tbody></table></div></div>;
}

function InternalLinksPanel() {
  const cards = [
    ['Orphan candidates', '7', 'URLs found in GSC or GA4 but not linked in the crawl'],
    ['Deep pages', '14', 'Indexable URLs deeper than four clicks'],
    ['Internal redirects', '11', 'Links that should point directly to the final URL'],
    ['Low link score', '23', 'Priority pages with weak internal authority']
  ];
  return <div><div className="section-head"><div><div className="section-title">Internal linking overview</div><div className="domain">Architecture, click depth and internal authority opportunities</div></div></div><div className="feature-grid">{cards.map(([title, value, copy]) => <div className="feature-card" key={title}><div className="feature-value">{value}</div><strong>{title}</strong><p>{copy}</p><button className="text-button">Review URLs</button></div>)}</div></div>;
}

function PerformancePanel() {
  const metrics = [['LCP', '2.4 s', 'Good'], ['INP', '178 ms', 'Good'], ['CLS', '0.13', 'Needs work'], ['Performance', '78', 'Needs work']];
  return <div><div className="section-head"><div><div className="section-title">Performance and Core Web Vitals</div><div className="domain">Sample PageSpeed integration data for priority templates</div></div></div><div className="metric-grid">{metrics.map(([name, value, status]) => <div className="metric-card" key={name}><div className="kpi-label">{name}</div><div className="metric-value">{value}</div><span className={`badge ${status === 'Good' ? 'badge-green' : 'badge-orange'}`}>{status}</span></div>)}</div><div className="callout"><strong>Largest opportunity</strong><span>Compress oversized hero images and reduce unused JavaScript on service templates.</span></div></div>;
}

function HistoryPanel({ history }: { history: CrawlHistoryItem[] }) {
  return <div><div className="section-head"><div><div className="section-title">Crawl history</div><div className="domain">Compare site health and issue movement over time</div></div></div><div className="timeline">{history.map((crawl) => <div className="timeline-item" key={crawl.id}><span className={`timeline-dot ${crawl.status.toLowerCase()}`} /><div><strong>{crawl.started}</strong><div className="domain">{crawl.pages} pages · {crawl.duration}</div></div><div className="timeline-score">{crawl.score}<span className={crawl.scoreChange >= 0 ? 'positive' : 'negative'}>{crawl.scoreChange >= 0 ? '+' : ''}{crawl.scoreChange}</span></div><div className="timeline-changes"><span className="negative">+{crawl.newIssues} new</span><span className="positive">{crawl.resolvedIssues} resolved</span></div></div>)}</div></div>;
}

function ProjectSettings({ project }: { project: ProjectSummary }) {
  const [saved, setSaved] = useState(false);
  return <div><div className="section-head"><div><div className="section-title">Project settings</div><div className="domain">Configure crawl schedule and default profile</div></div></div><div className="settings-grid"><label>Project name<input defaultValue={project.name} /></label><label>Domain<input defaultValue={`https://${project.domain}`} /></label><label>Crawl frequency<select defaultValue={project.frequency}><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label><label>Crawl profile<select defaultValue="Standard WordPress audit"><option>Standard WordPress audit</option><option>Shopify ecommerce</option><option>JavaScript application</option><option>Quick verification</option></select></label></div><button className="btn btn-primary" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 2500); }}>{saved ? 'Saved' : 'Save project settings'}</button></div>;
}
