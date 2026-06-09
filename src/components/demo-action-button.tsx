'use client';

import { CheckCircle2, Plus, RefreshCcw } from 'lucide-react';
import { useState } from 'react';

const icons = { plus: Plus, refresh: RefreshCcw } as const;

export function DemoActionButton({ label, successLabel = 'Demo action completed', icon, variant = 'secondary', block = false }: { label: string; successLabel?: string; icon?: keyof typeof icons; variant?: 'primary' | 'secondary'; block?: boolean }) {
  const [done, setDone] = useState(false);
  const Icon = icon ? icons[icon] : null;
  function click() {
    setDone(true);
    window.setTimeout(() => setDone(false), 2200);
  }
  return <button className={`btn btn-${variant} ${block ? 'btn-block' : ''}`} onClick={click}>{done ? <CheckCircle2 size={16} /> : Icon ? <Icon size={16} /> : null}{done ? successLabel : label}</button>;
}
