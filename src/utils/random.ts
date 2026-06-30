import { plants, rarityWeights, type Plant, type Rarity } from '../data/plants';

export function getWeightedRandomPlant(): Plant {
  const rarityEntries = Object.entries(rarityWeights) as [Rarity, number][];
  const totalWeight = rarityEntries.reduce((sum, [, weight]) => sum + weight, 0);
  let roll = Math.random() * totalWeight;

  for (const [rarity, weight] of rarityEntries) {
    roll -= weight;

    if (roll <= 0) {
      return getRandomPlantByRarity(rarity);
    }
  }

  return plants[plants.length - 1];
}

export function getRarityWeight(rarity: Rarity) {
  return rarityWeights[rarity];
}

function getRandomPlantByRarity(rarity: Rarity): Plant {
  const matchingPlants = plants.filter((plant) => plant.rarity === rarity);
  const randomIndex = Math.floor(Math.random() * matchingPlants.length);

  return matchingPlants[randomIndex] ?? plants[0];
}
