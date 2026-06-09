'use client';

import { Download } from 'lucide-react';

export function ExportButton({ filename, rows, label = 'Export CSV' }: { filename: string; rows: Array<Record<string, string | number>>; label?: string }) {
  function download() {
    if (!rows.length) return;
    const headers = Object.keys(rows[0]);
    const escape = (value: string | number) => `"${String(value).replaceAll('"', '""')}"`;
    const csv = [headers.map(escape).join(','), ...rows.map((row) => headers.map((header) => escape(row[header])).join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.download = filename;
    anchor.click();
    URL.revokeObjectURL(href);
  }

  return <button className="btn btn-secondary" onClick={download}><Download size={16} /> {label}</button>;
}
