import { plants, rarityLabels } from '../data/plants';

type PlantDexProps = {
  discovered: string[];
};

export function PlantDex({ discovered }: PlantDexProps) {
  const discoveredSet = new Set(discovered);

  return (
    <section className="panel dex-panel" aria-labelledby="dex-title">
      <div className="section-heading section-heading-row">
        <div>
          <p className="eyebrow">Records</p>
          <h2 id="dex-title">Plant Dex</h2>
        </div>
        <span className="dex-count">{discovered.length} / {plants.length}</span>
      </div>

      <div className="dex-list">
        {plants.map((plant) => {
          const isUnlocked = discoveredSet.has(plant.id);

          return (
            <article className={`dex-card ${isUnlocked ? `rarity-${plant.rarity}` : 'locked'}`} key={plant.id}>
              <span className="dex-emoji" aria-hidden="true">
                {isUnlocked ? plant.emoji : '❔'}
              </span>
              <div className="dex-content">
                <div className="dex-title-line">
                  <h3>{isUnlocked ? plant.name : '???'}</h3>
                  <span>{isUnlocked ? rarityLabels[plant.rarity] : 'Locked'}</span>
                </div>
                {isUnlocked ? (
                  <>
                    <p className="dex-detail">{plant.requiredTaps} taps · {plant.trait}</p>
                    <p>{plant.description}</p>
                    <blockquote>{plant.flavorText}</blockquote>
                  </>
                ) : (
                  <p className="dex-detail">Grow this plant once to reveal its story.</p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
