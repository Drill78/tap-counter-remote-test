import { useEffect, useMemo, useState } from 'react';
import { CurrentPlant } from './components/CurrentPlant';
import { Garden } from './components/Garden';
import { PlantDex } from './components/PlantDex';
import { StatsPanel } from './components/StatsPanel';
import { getPlantById, plants } from './data/plants';
import { getWeightedRandomPlant } from './utils/random';
import { loadSave, saveGame, type GardenSave } from './utils/storage';
import './styles.css';

const growthMessages = [
  'A seed is listening for your footsteps.',
  'Something small is peeking through the soil.',
  'Leaves are stretching into the light.',
  'The garden is holding its breath.',
];

function getStage(progress: number, plantEmoji: string) {
  if (progress >= 100) {
    return { name: 'Bloom / Mature', visual: plantEmoji };
  }

  if (progress >= 66) {
    return { name: 'Bud / Young', visual: '🌿' };
  }

  if (progress >= 33) {
    return { name: 'Sprout', visual: '🌱' };
  }

  return { name: 'Seed', visual: '🌰' };
}

function getMessage(progress: number, isMature: boolean) {
  if (isMature) {
    return 'It matured and joined your garden.';
  }

  if (progress >= 75) {
    return growthMessages[3];
  }

  if (progress >= 50) {
    return growthMessages[2];
  }

  if (progress >= 25) {
    return growthMessages[1];
  }

  return growthMessages[0];
}

export default function App() {
  const [save, setSave] = useState<GardenSave>(loadSave);
  const [justTapped, setJustTapped] = useState(false);
  const currentPlant = getPlantById(save.currentPlantId);
  const progress = Math.min((save.currentTaps / currentPlant.requiredTaps) * 100, 100);
  const isMature = save.currentTaps >= currentPlant.requiredTaps;
  const stage = getStage(progress, currentPlant.emoji);
  const message = save.lastMessage || getMessage(progress, isMature);

  const discoveredCount = useMemo(() => new Set(save.discovered).size, [save.discovered]);

  useEffect(() => {
    saveGame(save);
  }, [save]);

  function chooseNextSeed() {
    const nextPlant = getWeightedRandomPlant();

    setSave((current) => ({
      ...current,
      currentPlantId: nextPlant.id,
      currentTaps: 0,
      lastMessage: 'A new seed has settled into the soil.',
    }));
  }

  function handleTap() {
    if (isMature) {
      return;
    }

    setJustTapped(true);
    window.setTimeout(() => setJustTapped(false), 160);

    setSave((current) => {
      const plant = getPlantById(current.currentPlantId);
      const nextTaps = Math.min(current.currentTaps + 1, plant.requiredTaps);
      const maturedNow = nextTaps >= plant.requiredTaps;
      const nextDiscovered = maturedNow
        ? Array.from(new Set([...current.discovered, plant.id]))
        : current.discovered;

      return {
        ...current,
        currentTaps: nextTaps,
        garden: maturedNow
          ? {
              ...current.garden,
              [plant.id]: (current.garden[plant.id] ?? 0) + 1,
            }
          : current.garden,
        discovered: nextDiscovered,
        totalTaps: current.totalTaps + 1,
        totalMatured: maturedNow ? current.totalMatured + 1 : current.totalMatured,
        lastMessage: getMessage((nextTaps / plant.requiredTaps) * 100, maturedNow),
      };
    });
  }

  return (
    <main className="app-shell">
      <header className="hero">
        <p className="eyebrow">Tiny click garden</p>
        <h1>Seed Tap Garden</h1>
        <p>Tap the seed. Grow a tiny world.</p>
      </header>

      <StatsPanel
        totalTaps={save.totalTaps}
        totalMatured={save.totalMatured}
        discoveredCount={discoveredCount}
        plantCount={plants.length}
      />

      <CurrentPlant
        plant={currentPlant}
        taps={save.currentTaps}
        progress={progress}
        stage={stage}
        message={message}
        justTapped={justTapped}
        onTap={handleTap}
        onNextSeed={chooseNextSeed}
      />

      <Garden garden={save.garden} />
      <PlantDex discovered={save.discovered} />
    </main>
  );
}
