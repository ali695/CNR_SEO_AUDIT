import type { Severity } from './types';

const severityWeights: Record<Severity, number> = {
  CRITICAL: 12,
  HIGH: 6,
  MEDIUM: 3,
  LOW: 1,
  OPPORTUNITY: 0.5
};

export function calculateHealthScore(items: Array<{ severity: Severity; affected: number }>, pagesCrawled: number): number {
  if (pagesCrawled <= 0) return 0;
  const weightedPenalty = items.reduce((total, item) => {
    const normalisedImpact = Math.min(item.affected / pagesCrawled, 1);
    return total + severityWeights[item.severity] * normalisedImpact;
  }, 0);
  return Math.max(0, Math.min(100, Math.round(100 - weightedPenalty * 8)));
}
