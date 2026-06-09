import Link from 'next/link';
import { ArrowDownRight, ArrowUpRight, ChevronRight } from 'lucide-react';
import type { ProjectSummary } from '@/lib/types';

function badgeClass(status: ProjectSummary['status']) {
  return status === 'Healthy' ? 'badge-green' : status === 'Critical' ? 'badge-red' : 'badge-orange';
}

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  if (!projects.length) return <div className="empty">No projects match this search.</div>;

  return (
    <div className="project-list">
      <div className="project-row project-header"><span>Project</span><span>Health</span><span>Pages</span><span>Status</span><span>Last crawl</span><span /></div>
      {projects.map((project) => {
        const delta = project.score - project.previousScore;
        return (
          <div className="project-row" key={project.id}>
            <div>
              <div className="project-name">{project.name}</div>
              <div className="domain">{project.domain} · {project.platform}</div>
            </div>
            <div className="health-pill">
              <div className="health-mini" style={{ '--score': project.score } as React.CSSProperties}><span>{project.score}</span></div>
              <span className={delta >= 0 ? 'positive' : 'negative'}>{delta >= 0 ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}{Math.abs(delta)}</span>
            </div>
            <div><strong>{project.pages.toLocaleString()}</strong><div className="domain">pages</div></div>
            <div><span className={`badge ${badgeClass(project.status)}`}>{project.status}</span></div>
            <div><strong className="small-strong">{project.lastCrawl}</strong><div className="domain">Next: {project.nextCrawl}</div></div>
            <Link className="icon-button" aria-label={`Open ${project.name}`} href={`/projects/${project.id}`}><ChevronRight size={17} /></Link>
          </div>
        );
      })}
    </div>
  );
}
