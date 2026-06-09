import { FileText, Plus } from 'lucide-react';
import { ExportButton } from '@/components/export-button';
import { DemoActionButton } from '@/components/demo-action-button';
import { reports } from '@/lib/mock-data';

export const metadata = { title: 'Reports' };

export default function ReportsPage() {
  const rows = reports.map((report) => ({ Project: report.projectName, Period: report.period, Generated: report.generated, Health: report.score, Resolved: report.resolved, Outstanding: report.outstanding }));
  return (
    <main className="page">
      <div className="page-head"><div><div className="eyebrow">Client reporting</div><h1>Audit reports</h1><div className="subtext">Generate clear agency reports from crawl history, technical findings and resolved work.</div></div><div className="head-actions"><ExportButton filename="agency-report-index.csv" rows={rows} /><DemoActionButton label="Generate report" successLabel="Report queued" icon="plus" variant="primary" /></div></div>
      <section className="report-hero card"><div><div className="eyebrow">White-label reporting</div><h2>Turn technical crawl data into a client-ready story</h2><p>Reports include health movement, completed fixes, remaining priorities and recommended actions. Branding and PDF automation are prepared for the live data phase.</p></div><FileText size={76} /></section>
      <section className="card section-card"><div className="section-head"><div><div className="section-title">Generated reports</div><div className="domain">Demo report index</div></div></div><div className="report-grid">{reports.map((report) => <article className="report-card" key={report.id}><div className="report-card-head"><div className="report-icon"><FileText size={20} /></div><span className="badge badge-green">Ready</span></div><h3>{report.projectName}</h3><p>{report.period}</p><div className="report-metrics"><div><span>Health</span><strong>{report.score}</strong></div><div><span>Resolved</span><strong>{report.resolved}</strong></div><div><span>Outstanding</span><strong>{report.outstanding}</strong></div></div><DemoActionButton label="Preview report" successLabel="Preview prepared" block /></article>)}</div></section>
    </main>
  );
}
