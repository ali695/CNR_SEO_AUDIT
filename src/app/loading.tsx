export default function Loading() {
  return (
    <main className="page">
      <div className="skeleton skeleton-title" />
      <div className="grid-kpi">
        {Array.from({ length: 4 }).map((_, index) => <div className="card skeleton-card" key={index} />)}
      </div>
      <div className="card skeleton-panel" />
    </main>
  );
}
