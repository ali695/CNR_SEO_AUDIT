export function HealthTrend({ values }: { values: number[] }) {
  const max = Math.max(...values);
  const min = Math.min(...values);
  return (
    <div className="trend-chart" aria-label="Average health trend">
      {values.map((value, index) => {
        const height = 28 + ((value - min) / Math.max(max - min, 1)) * 72;
        return <div key={`${value}-${index}`} className="trend-column"><div className="trend-bar" style={{ height: `${height}%` }} /><span>{index + 1}</span></div>;
      })}
    </div>
  );
}
