import Link from 'next/link';
import { Clock3, RefreshCcw } from 'lucide-react';
import { DemoActionButton } from '@/components/demo-action-button';
import { crawlHistory } from '@/lib/mock-data';

export const metadata = { title: 'Crawl History' };

export default function HistoryPage() {
  return (
    <main className="page">
      <div className="page-head"><div><div className="eyebrow">Audit history</div><h1>Crawl activity</h1><div className="subtext">Review completed, failed and scheduled crawls across all websites.</div></div><DemoActionButton label="Refresh status" successLabel="Status refreshed" icon="refresh" /></div>
      <div className="grid-kpi compact-kpis">
        <div className="card mini-stat"><span>Completed this month</span><strong>37</strong></div>
        <div className="card mini-stat"><span>Average duration</span><strong>8m 42s</strong></div>
        <div className="card mini-stat"><span>Scheduled next 24h</span><strong>5</strong></div>
        <div className="card mini-stat"><span>Failed crawls</span><strong>1</strong></div>
      </div>
      <section className="card section-card">
        <div className="section-head"><div><div className="section-title">All crawl runs</div><div className="domain">Latest activity first</div></div><Clock3 size={20} className="muted-icon" /></div>
        <div className="table-wrap"><table><thead><tr><th>Project</th><th>Status</th><th>Started</th><th>Duration</th><th>Pages</th><th>Health</th><th>New</th><th>Resolved</th><th /></tr></thead><tbody>{crawlHistory.map((crawl) => <tr key={crawl.id}><td><strong>{crawl.projectName}</strong><div className="domain">{crawl.domain}</div></td><td><span className={`badge ${crawl.status === 'COMPLETED' ? 'badge-green' : crawl.status === 'FAILED' ? 'badge-red' : 'badge-blue'}`}>{crawl.status}</span></td><td>{crawl.started}</td><td>{crawl.duration}</td><td>{crawl.pages || '-'}</td><td><strong>{crawl.score}</strong> <span className={crawl.scoreChange >= 0 ? 'positive' : 'negative'}>{crawl.scoreChange >= 0 ? '+' : ''}{crawl.scoreChange}</span></td><td className="negative">+{crawl.newIssues}</td><td className="positive">{crawl.resolvedIssues}</td><td><Link className="text-button" href={`/projects/${crawl.projectId}`}>Open</Link></td></tr>)}</tbody></table></div>
      </section>
    </main>
  );
}
