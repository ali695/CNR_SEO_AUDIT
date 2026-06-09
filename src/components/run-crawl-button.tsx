'use client';

import { Play, LoaderCircle, CheckCircle2, TriangleAlert } from 'lucide-react';
import { useState } from 'react';

export function RunCrawlButton({ projectId, url, label = 'Run crawl' }: { projectId: string; url: string; label?: string }) {
  const [state, setState] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');

  async function run() {
    setState('loading');
    setMessage('');
    try {
      const response = await fetch('/api/crawls', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ projectId, url })
      });
      const body = await response.json();
      if (!response.ok) throw new Error(body.error || 'The crawl could not be queued.');
      setState('success');
      setMessage(body.mode === 'mock' ? 'Demo crawl queued successfully.' : 'Live crawl queued successfully.');
      window.setTimeout(() => setState('idle'), 3500);
    } catch (error) {
      setState('error');
      setMessage(error instanceof Error ? error.message : 'The crawl could not be queued.');
    }
  }

  return (
    <div className="action-with-message">
      <button className="btn btn-primary" onClick={run} disabled={state === 'loading'}>
        {state === 'loading' ? <LoaderCircle className="spin" size={17} /> : state === 'success' ? <CheckCircle2 size={17} /> : <Play size={17} />}
        {state === 'loading' ? 'Queuing...' : state === 'success' ? 'Queued' : label}
      </button>
      {message && <div className={`action-message ${state === 'error' ? 'message-error' : 'message-success'}`}>{state === 'error' && <TriangleAlert size={14} />}{message}</div>}
    </div>
  );
}
