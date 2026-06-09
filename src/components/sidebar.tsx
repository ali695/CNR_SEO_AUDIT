'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { BarChart3, FolderKanban, Gauge, History, Settings, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';

const workspaceLinks = [
  { href: '/', label: 'Overview', icon: Gauge },
  { href: '/projects', label: 'Projects', icon: FolderKanban },
  { href: '/history', label: 'Crawl history', icon: History },
  { href: '/reports', label: 'Reports', icon: BarChart3 }
];

const systemLinks = [
  { href: '/profiles', label: 'Crawl profiles', icon: SlidersHorizontal },
  { href: '/settings', label: 'Settings', icon: Settings }
];

function isActive(pathname: string, href: string) {
  return href === '/' ? pathname === '/' : pathname.startsWith(href);
}

export function Sidebar({ mobileOpen, onClose }: { mobileOpen: boolean; onClose: () => void }) {
  const pathname = usePathname();

  return (
    <>
      {mobileOpen && <button className="sidebar-overlay" aria-label="Close navigation" onClick={onClose} />}
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <button className="sidebar-close mobile-only" onClick={onClose} aria-label="Close menu"><X size={18} /></button>
        <div className="brand">
          <div className="brand-mark"><ShieldCheck size={21} /></div>
          <div>
            <div className="brand-title">CNR SEO Audit</div>
            <div className="brand-subtitle">Agency control centre</div>
          </div>
        </div>

        <div className="nav-section">Workspace</div>
        <nav>
          {workspaceLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} onClick={onClose} className={`nav-link ${isActive(pathname, href) ? 'active' : ''}`} href={href}>
              <Icon size={17} /> {label}
            </Link>
          ))}
        </nav>

        <div className="nav-section">System</div>
        <nav>
          {systemLinks.map(({ href, label, icon: Icon }) => (
            <Link key={href} onClick={onClose} className={`nav-link ${isActive(pathname, href) ? 'active' : ''}`} href={href}>
              <Icon size={17} /> {label}
            </Link>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <div className="worker-card">
            <div className="worker-title"><span className="status-dot" /> Crawl worker</div>
            <div className="worker-copy">Demo mode is ready. Connect Redis and your licensed Screaming Frog machine for live crawls.</div>
          </div>
        </div>
      </aside>
    </>
  );
}
