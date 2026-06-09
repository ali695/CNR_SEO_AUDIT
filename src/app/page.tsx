import Link from 'next/link';
import { AlertTriangle, CheckCircle2, FolderKanban, ShieldCheck } from 'lucide-react';
import { KpiCard } from '@/components/kpi-card';
import { ProjectList } from '@/components/project-list';
import { HealthTrend } from '@/components/health-trend';
import { RunCrawlButton } from '@/components/run-crawl-button';
import { activity, healthTrend, projects } from '@/lib/mock-data';

export default function DashboardPage() {
  const averageHealth = Math.round(projects.reduce((total, project) => total + project.score, 0) / projects.length);
  const criticalIssues = projects.reduce((total, project) => total + project.critical, 0);
  const needsAttention = projects.filter((project) => project.status !== 'Healthy').length;
  const priorityProjects = [...projects].sort((a, b) => a.score - b.score).slice(0, 6);

  return (
    <main className="page">
      <div className="page-head">
        <div>
          <div className="eyebrow">Agency overview</div>
          <h1>Technical SEO command centre</h1>
          <div className="subtext">Monitor site health, crawl changes and priority work across every agency project.</div>
        </div>
        <RunCrawlButton projectId="infranova" url="https://infranovasolution.de" label="Start demo crawl" />
      </div>

      <div className="grid-kpi">
        <KpiCard label="Active projects" value={String(projects.length)} change="All monitored centrally" icon={FolderKanban} />
        <KpiCard label="Average health" value={`${averageHealth}%`} change="+4.8% since last month" icon={ShieldCheck} />
        <KpiCard label="Critical issues" value={String(criticalIssues)} change={`${needsAttention} sites need attention`} icon={AlertTriangle} positive={false} />
        <KpiCard label="Resolved issues" value="127" change="+31 this month" icon={CheckCircle2} />
      </div>

      <div className="dashboard-grid">
        <section className="card section-card">
          <div className="section-head">
            <div>
              <div className="section-title">Projects requiring attention</div>
              <div className="domain">Sorted by technical risk and recent changes</div>
            </div>
            <Link href="/projects" className="section-link">View all projects</Link>
          </div>
          <ProjectList projects={priorityProjects} />
        </section>

        <div className="side-column">
          <section className="card section-card">
            <div className="section-head"><div><div className="section-title">Average health trend</div><div className="domain">Last 12 crawl cycles</div></div><strong className="trend-score">{averageHealth}%</strong></div>
            <HealthTrend values={healthTrend} />
          </section>

          <section className="card section-card">
            <div className="section-head"><div className="section-title">Issue distribution</div></div>
            <div className="issue-bars">
              {[
                ['Crawlability', 76, 31], ['Metadata', 58, 24], ['Internal linking', 44, 18], ['Performance', 38, 15], ['Structured data', 22, 9]
              ].map(([name, width, count]) => (
                <div key={name as string}>
                  <div className="bar-label"><span>{name}</span><strong>{count}</strong></div>
                  <div className="bar-track"><div className="bar-fill" style={{ width: `${width}%` }} /></div>
                </div>
              ))}
            </div>
          </section>

          <section className="card section-card">
            <div className="section-head"><div className="section-title">Recent activity</div></div>
            <div className="activity-list">
              {activity.map((item) => (
                <div className="activity" key={item.text}>
                  <div className={`activity-dot ${item.type === 'bad' ? 'activity-bad' : ''}`} />
                  <div className="activity-copy">{item.text}</div>
                  <div className="activity-time">{item.time}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
