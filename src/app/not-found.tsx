import Link from 'next/link';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="page centred-page">
      <div className="empty-state card">
        <SearchX size={36} />
        <h1>Page not found</h1>
        <p className="subtext">The requested audit page does not exist or has been moved.</p>
        <Link className="btn btn-primary" href="/">Return to overview</Link>
      </div>
    </main>
  );
}
