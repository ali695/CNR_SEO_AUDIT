import { Check, Copy, Plus, Settings2 } from 'lucide-react';
import { crawlProfiles } from '@/lib/mock-data';
import { DemoActionButton } from '@/components/demo-action-button';

export const metadata = { title: 'Crawl Profiles' };

export default function ProfilesPage() {
  return (
    <main className="page">
      <div className="page-head"><div><div className="eyebrow">Crawler configuration</div><h1>Crawl profiles</h1><div className="subtext">Standardise Screaming Frog settings for WordPress, Shopify and JavaScript websites.</div></div><DemoActionButton label="New profile" successLabel="Profile draft created" icon="plus" variant="primary" /></div>
      <div className="profile-grid">{crawlProfiles.map((profile) => <article className="card profile-card" key={profile.id}><div className="profile-card-head"><div className="profile-icon"><Settings2 size={21} /></div><button className="icon-button" aria-label="Duplicate profile"><Copy size={16} /></button></div><h2>{profile.name}</h2><p className="subtext">{profile.description}</p><div className="profile-meta"><div><span>Rendering</span><strong>{profile.rendering}</strong></div><div><span>Maximum URLs</span><strong>{profile.maxUrls}</strong></div><div><span>Projects</span><strong>{profile.projects}</strong></div></div><div className="integration-list">{profile.integrations.map((integration) => <span key={integration}><Check size={13} />{integration}</span>)}</div><DemoActionButton label="Edit profile" successLabel="Editor opened" block /></article>)}</div>
    </main>
  );
}
