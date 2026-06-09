'use client';

import { Bell, LogOut, Menu, Search } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';

export function Topbar({ onMenu }: { onMenu: () => void }) {
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);

  async function logout() {
    const response = await fetch('/api/auth/logout', { method: 'POST' });
    const body = await response.json().catch(() => ({ protected: true }));
    router.push(body.protected ? '/login' : '/');
    router.refresh();
  }

  return (
    <header className="topbar">
      <div className="topbar-left">
        <button className="icon-button mobile-only" aria-label="Open menu" onClick={onMenu}><Menu size={18} /></button>
        <div>
          <div className="topbar-title">Technical SEO operations</div>
          <div className="topbar-subtitle">Internal agency workspace</div>
        </div>
      </div>
      <div className="topbar-actions">
        {searchOpen && <input className="top-search" placeholder="Search projects or issues" autoFocus />}
        <button className="icon-button" aria-label="Search" onClick={() => setSearchOpen((value) => !value)}><Search size={17} /></button>
        <button className="icon-button notification-button" aria-label="Notifications"><Bell size={17} /><span /></button>
        <div className="avatar">AH</div>
        <button className="icon-button" aria-label="Sign out" onClick={logout}><LogOut size={17} /></button>
      </div>
    </header>
  );
}
