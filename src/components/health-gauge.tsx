export function HealthGauge({ score }: { score: number }) {
  return (
    <div className="health-gauge" style={{ '--score': score } as React.CSSProperties}>
      <div className="health-number"><strong>{score}</strong><span>Site health</span></div>
    </div>
  );
}
