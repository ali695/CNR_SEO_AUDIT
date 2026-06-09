'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Plus, Search, X } from 'lucide-react';
import type { ProjectSummary } from '@/lib/types';
import { ProjectList } from '@/components/project-list';

const STORAGE_KEY = 'cnr-seo-projects-v1';

export function ProjectsClient({ initialProjects }: { initialProjects: ProjectSummary[] }) {
  const [projects, setProjects] = useState(initialProjects);
  const [hydrated, setHydrated] = useState(false);
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as ProjectSummary[];
        if (Array.isArray(parsed) && parsed.length > 0) setProjects(parsed);
      }
    } catch {
      // Ignore invalid browser storage and keep the seeded project list.
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  }, [hydrated, projects]);

  const visible = useMemo(() => {
    const value = query.trim().toLowerCase();
    if (!value) return projects;
    return projects.filter((project) => `${project.name} ${project.domain} ${project.platform}`.toLowerCase().includes(value));
  }, [projects, query]);

  function addProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const domain = String(data.get('domain') || '').trim().replace(/^https?:\/\//, '').replace(/\/$/, '');
    if (!name || !domain) return;
    const id = domain.replace(/[^a-z0-9]+/gi, '-').toLowerCase();
    setProjects((current) => [{ id, name, domain, score: 0, previousScore: 0, pages: 0, critical: 0, warnings: 0, status: 'Needs attention', lastCrawl: 'Never', nextCrawl: 'Not scheduled', platform: String(data.get('platform') || 'WordPress'), frequency: 'Monthly' }, ...current]);
    setOpen(false);
    event.currentTarget.reset();
  }

  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">Project management</div>
          <h1>All agency websites</h1>
          <div className="subtext">Control crawl profiles, schedules, audit history and project health from one workspace.</div>
        </div>
        <button className="btn btn-primary" onClick={() => setOpen(true)}><Plus size={17} /> Add project</button>
      </div>
      <section className="card section-card">
        <div className="toolbar">
          <div className="search-field"><Search size={16} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search project, domain or platform" /></div>
          <div className="toolbar-meta">{visible.length} of {projects.length} projects</div>
        </div>
        <ProjectList projects={visible} />
      </section>

      {open && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setOpen(false)}>
          <section className="modal" role="dialog" aria-modal="true" aria-labelledby="add-project-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-head"><div><div className="eyebrow">New audit project</div><h2 id="add-project-title">Add website</h2></div><button className="icon-button" onClick={() => setOpen(false)}><X size={18} /></button></div>
            <form className="form-grid" onSubmit={addProject}>
              <label>Project name<input name="name" required placeholder="Example Company" /></label>
              <label>Domain<input name="domain" required placeholder="example.com" /></label>
              <label>Platform<select name="platform"><option>WordPress</option><option>Shopify</option><option>Next.js</option><option>Other</option></select></label>
              <div className="modal-actions"><button type="button" className="btn btn-secondary" onClick={() => setOpen(false)}>Cancel</button><button className="btn btn-primary">Add project</button></div>
            </form>
            <div className="demo-note">Projects added here are saved in this browser. The crawl worker and shared storage can be connected later without changing the dashboard interface.</div>
          </section>
        </div>
      )}
    </>
  );
}
