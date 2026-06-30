import type { Plant } from '../data/plants';
import { rarityLabels } from '../data/plants';

type GrowthStage = {
  name: string;
  visual: string;
};

type CurrentPlantProps = {
  plant: Plant;
  taps: number;
  progress: number;
  stage: GrowthStage;
  message: string;
  justTapped: boolean;
  onTap: () => void;
  onNextSeed: () => void;
};

export function CurrentPlant({
  plant,
  taps,
  progress,
  stage,
  message,
  justTapped,
  onTap,
  onNextSeed,
}: CurrentPlantProps) {
  const isMature = taps >= plant.requiredTaps;

  return (
    <section className={`current-plant panel ${plant.visualClass}`} aria-label="Current plant">
      <div className="plant-stage">
        <span className="rarity-pill">{rarityLabels[plant.rarity]}</span>
        <div className={`plant-visual ${justTapped ? 'plant-bump' : ''}`} aria-hidden="true">
          <span className="soil" />
          <span className="plant-symbol">{stage.visual}</span>
        </div>
      </div>

      <div className="plant-copy">
        <p className="eyebrow">{stage.name}</p>
        <h2>{plant.name}</h2>
        <p>{message}</p>
      </div>

      <div className="progress-wrap" aria-label={`Growth progress ${taps} of ${plant.requiredTaps}`}>
        <div className="progress-meta">
          <span>{taps} / {plant.requiredTaps} taps</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="progress-track">
          <span className="progress-fill" style={{ width: `${progress}%` }} />
        </div>
      </div>

      {isMature ? (
        <button className="primary-button" type="button" onClick={onNextSeed}>
          Plant Next Seed
        </button>
      ) : (
        <button className="primary-button" type="button" onClick={onTap}>
          Tap to Grow
        </button>
      )}
    </section>
  );
}
