import { getWeightedRandomPlant } from './random';

const STORAGE_KEY = 'seed-tap-garden-save';

export type GardenSave = {
  currentPlantId: string;
  currentTaps: number;
  garden: Record<string, number>;
  discovered: string[];
  totalTaps: number;
  totalMatured: number;
  lastMessage: string;
};

export function createFreshSave(): GardenSave {
  const starterPlant = getWeightedRandomPlant();

  return {
    currentPlantId: starterPlant.id,
    currentTaps: 0,
    garden: {},
    discovered: [],
    totalTaps: 0,
    totalMatured: 0,
    lastMessage: 'A seed is listening for your footsteps.',
  };
}

export function loadSave(): GardenSave {
  const saved = window.localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return createFreshSave();
  }

  try {
    const parsed = JSON.parse(saved) as Partial<GardenSave>;
    const fresh = createFreshSave();

    return {
      currentPlantId: typeof parsed.currentPlantId === 'string' ? parsed.currentPlantId : fresh.currentPlantId,
      currentTaps: typeof parsed.currentTaps === 'number' ? parsed.currentTaps : 0,
      garden: parsed.garden && typeof parsed.garden === 'object' ? parsed.garden : {},
      discovered: Array.isArray(parsed.discovered) ? parsed.discovered.filter((id) => typeof id === 'string') : [],
      totalTaps: typeof parsed.totalTaps === 'number' ? parsed.totalTaps : 0,
      totalMatured: typeof parsed.totalMatured === 'number' ? parsed.totalMatured : 0,
      lastMessage: typeof parsed.lastMessage === 'string' ? parsed.lastMessage : fresh.lastMessage,
    };
  } catch {
    return createFreshSave();
  }
}

export function saveGame(save: GardenSave) {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
}
