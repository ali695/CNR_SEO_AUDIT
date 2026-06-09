'use client';

import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { AuditIssue, Severity } from '@/lib/types';

const severityLabels: Record<Severity, string> = {
  CRITICAL: 'Critical', HIGH: 'High', MEDIUM: 'Medium', LOW: 'Low', OPPORTUNITY: 'Opportunity'
};

export function IssueTable({ issues }: { issues: AuditIssue[] }) {
  const [query, setQuery] = useState('');
  const [severity, setSeverity] = useState('ALL');
  const [state, setState] = useState('ALL');
  const [expanded, setExpanded] = useState<string | null>(null);

  const filtered = useMemo(() => issues.filter((issue) => {
    const q = query.trim().toLowerCase();
    const matchesText = !q || `${issue.title} ${issue.category} ${issue.description} ${issue.recommendation}`.toLowerCase().includes(q);
    const matchesSeverity = severity === 'ALL' || issue.severity === severity;
    const matchesState = state === 'ALL' || issue.state === state;
    return matchesText && matchesSeverity && matchesState;
  }), [issues, query, severity, state]);

  return (
    <>
      <div className="filters">
        <input className="input" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search issues, categories or recommendations" />
        <select className="select" value={severity} onChange={(event) => setSeverity(event.target.value)}>
          <option value="ALL">All severities</option>
          <option value="CRITICAL">Critical</option><option value="HIGH">High</option><option value="MEDIUM">Medium</option><option value="LOW">Low</option><option value="OPPORTUNITY">Opportunity</option>
        </select>
        <select className="select" value={state} onChange={(event) => setState(event.target.value)}>
          <option value="ALL">All states</option>
          <option value="OPEN">Open</option><option value="IN_PROGRESS">In progress</option><option value="FIXED">Fixed</option><option value="IGNORED">Ignored</option>
        </select>
      </div>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Issue</th><th>Severity</th><th>Affected</th><th>Change</th><th>Status</th><th>Category</th><th /></tr></thead>
          <tbody>
            {filtered.map((issue) => (
              <tr key={issue.id}>
                <td>
                  <div className="issue-title">{issue.title}</div>
                  <div className="issue-desc">{issue.description}</div>
                  {expanded === issue.id && <div className="issue-fix"><strong>Recommended fix</strong><span>{issue.recommendation}</span></div>}
                </td>
                <td><span className={`severity-dot dot-${issue.severity.toLowerCase()}`} />{severityLabels[issue.severity]}</td>
                <td><strong>{issue.affected}</strong> URLs</td>
                <td className={issue.change <= 0 ? 'positive' : 'negative'}>{issue.change > 0 ? `+${issue.change}` : issue.change}</td>
                <td><span className={`badge ${issue.state === 'FIXED' ? 'badge-green' : issue.state === 'IN_PROGRESS' ? 'badge-blue' : 'badge-orange'}`}>{issue.state.replace('_', ' ')}</span></td>
                <td>{issue.category}</td>
                <td><button className="text-button issue-toggle" onClick={() => setExpanded(expanded === issue.id ? null : issue.id)}>{expanded === issue.id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}{expanded === issue.id ? 'Close' : 'Fix'}</button></td>
              </tr>
            ))}
          </tbody>
        </table>
        {!filtered.length && <div className="empty">No issues match these filters.</div>}
      </div>
    </>
  );
}
