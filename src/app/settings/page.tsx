'use client';

import { useState } from 'react';
import { CheckCircle2, Database, KeyRound, Server, ShieldCheck } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export default function SettingsPage() {
  const [saved, setSaved] = useState(false);
  return (
    <main className="page">
      <div className="page-head"><div><div className="eyebrow">System configuration</div><h1>Settings</h1><div className="subtext">Control dashboard branding, crawl defaults and infrastructure connections.</div></div><button className="btn btn-primary" onClick={() => { setSaved(true); window.setTimeout(() => setSaved(false), 2500); }}>{saved ? <><CheckCircle2 size={17} /> Saved</> : 'Save settings'}</button></div>
      <div className="settings-layout">
        <section className="card section-card"><div className="settings-section-title"><ShieldCheck size={20} /><div><strong>Agency workspace</strong><span>General dashboard details</span></div></div><div className="settings-grid"><label>Workspace name<input defaultValue="CNR SEO Audit" /></label><label>Report owner<input defaultValue="Ali Haider" /></label><label>Default language<select defaultValue="English"><option>English</option><option>German</option></select></label><label>Default crawl frequency<select defaultValue="Weekly"><option>Daily</option><option>Weekly</option><option>Monthly</option></select></label></div></section>
        <section className="card section-card"><div className="settings-section-title"><Server size={20} /><div><strong>Infrastructure status</strong><span>Mock and live integration readiness</span></div></div><div className="connection-list"><Connection icon={Database} name="PostgreSQL" status="Not connected in demo" ready={false} /><Connection icon={Server} name="Redis queue" status="Not connected in demo" ready={false} /><Connection icon={KeyRound} name="Screaming Frog worker" status="Configure on licensed machine" ready={false} /><Connection icon={CheckCircle2} name="Mock data" status="Active for Vercel preview" ready /></div></section>
        <section className="card section-card"><div className="settings-section-title"><KeyRound size={20} /><div><strong>Security</strong><span>Environment-based dashboard protection</span></div></div><div className="callout"><strong>Password protection is supported</strong><span>Set DASHBOARD_PASSWORD and DASHBOARD_SECRET in Vercel. Secrets are never stored in Git.</span></div></section>
      </div>
    </main>
  );
}

function Connection({ icon: Icon, name, status, ready }: { icon: LucideIcon; name: string; status: string; ready: boolean }) {
  return <div className="connection-row"><div className="connection-icon"><Icon size={18} /></div><div><strong>{name}</strong><span>{status}</span></div><span className={`badge ${ready ? 'badge-green' : 'badge-orange'}`}>{ready ? 'Ready' : 'Pending'}</span></div>;
}
