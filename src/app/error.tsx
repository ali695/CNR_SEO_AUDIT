'use client';

import { AlertTriangle } from 'lucide-react';

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <main className="page centred-page">
      <div className="empty-state card">
        <AlertTriangle size={36} />
        <h1>Something went wrong</h1>
        <p className="subtext">The dashboard could not load this view. Try again before checking the deployment logs.</p>
        <button className="btn btn-primary" onClick={reset}>Try again</button>
      </div>
    </main>
  );
}
