'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { LockKeyhole, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setLoading(true);
    setError('');

    const next = new URLSearchParams(window.location.search).get('next') || '/';
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ password, next })
    });

    if (!response.ok) {
      const body = await response.json().catch(() => ({ error: 'Login failed.' }));
      setError(body.error || 'Login failed.');
      setLoading(false);
      return;
    }

    const body = await response.json().catch(() => ({ next: '/' }));
    router.replace(typeof body.next === 'string' ? body.next : '/');
    router.refresh();
  }

  return (
    <main className="login-page">
      <section className="login-card">
        <div className="login-icon"><ShieldCheck size={28} /></div>
        <div className="eyebrow">Protected workspace</div>
        <h1>CNR SEO Audit</h1>
        <p className="subtext">Sign in to access your agency audit dashboard, crawl history and client reports.</p>
        <form onSubmit={submit} className="login-form">
          <label htmlFor="password">Dashboard password</label>
          <div className="password-field">
            <LockKeyhole size={17} />
            <input id="password" type="password" value={password} onChange={(event) => setPassword(event.target.value)} autoFocus required />
          </div>
          {error && <div className="form-error">{error}</div>}
          <button className="btn btn-primary btn-block" disabled={loading}>{loading ? 'Signing in...' : 'Sign in'}</button>
        </form>
      </section>
    </main>
  );
}
