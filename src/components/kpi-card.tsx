import type { LucideIcon } from 'lucide-react';

export function KpiCard({ label, value, change, icon: Icon, positive = true }: { label: string; value: string; change: string; icon: LucideIcon; positive?: boolean }) {
  return (
    <div className="card kpi-card">
      <div>
        <div className="kpi-label">{label}</div>
        <div className="kpi-value">{value}</div>
        <div className={`kpi-change ${positive ? 'positive' : 'negative'}`}>{change}</div>
      </div>
      <div className="icon-box"><Icon size={20} /></div>
    </div>
  );
}
