import { getPlantById, rarityLabels } from '../data/plants';

type GardenProps = {
  garden: Record<string, number>;
};

export function Garden({ garden }: GardenProps) {
  const entries = Object.entries(garden).filter(([, count]) => count > 0);

  return (
    <section className="panel garden-panel" aria-labelledby="garden-title">
      <div className="section-heading">
        <p className="eyebrow">Collection</p>
        <h2 id="garden-title">My Garden</h2>
      </div>

      {entries.length === 0 ? (
        <p className="empty-state">No plants yet. Wake the first seed and this garden will start to breathe.</p>
      ) : (
        <div className="garden-grid">
          {entries.map(([plantId, count]) => {
            const plant = getPlantById(plantId);

            return (
              <article className={`garden-card rarity-${plant.rarity}`} key={plant.id}>
                <span className="garden-emoji" aria-hidden="true">
                  {plant.emoji}
                </span>
                <div>
                  <h3>{plant.name}</h3>
                  <p>{rarityLabels[plant.rarity]}</p>
                </div>
                <strong>x{count}</strong>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
