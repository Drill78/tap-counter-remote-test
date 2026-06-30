type StatsPanelProps = {
  totalTaps: number;
  totalMatured: number;
  discoveredCount: number;
  plantCount: number;
};

export function StatsPanel({ totalTaps, totalMatured, discoveredCount, plantCount }: StatsPanelProps) {
  return (
    <section className="stats-grid" aria-label="Garden stats">
      <article className="stat-card">
        <span>Total Taps</span>
        <strong>{totalTaps}</strong>
      </article>
      <article className="stat-card">
        <span>Matured</span>
        <strong>{totalMatured}</strong>
      </article>
      <article className="stat-card">
        <span>Discovered</span>
        <strong>{discoveredCount} / {plantCount}</strong>
      </article>
    </section>
  );
}
