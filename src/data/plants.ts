export type Rarity = 'common' | 'rare' | 'epic' | 'legendary' | 'mythic';

export type Plant = {
  id: string;
  name: string;
  emoji: string;
  rarity: Rarity;
  requiredTaps: number;
  description: string;
  trait: string;
  visualClass: string;
  flavorText: string;
};

export const rarityLabels: Record<Rarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic',
  legendary: 'Legendary',
  mythic: 'Mythic',
};

export const rarityWeights: Record<Rarity, number> = {
  common: 55,
  rare: 25,
  epic: 13,
  legendary: 6,
  mythic: 1,
};

export const plants: Plant[] = [
  {
    id: 'tiny-daisy',
    name: 'Tiny Daisy',
    emoji: '🌼',
    rarity: 'common',
    requiredTaps: 10,
    description: 'A bright little flower that opens quickly for patient hands.',
    trait: 'Smiles in warm light',
    visualClass: 'theme-daisy',
    flavorText: 'It insists every garden should begin with a small hello.',
  },
  {
    id: 'moonflower',
    name: 'Moonflower',
    emoji: '🌙',
    rarity: 'common',
    requiredTaps: 15,
    description: 'A pale blossom that feels calm even before sunset.',
    trait: 'Glows softly at night',
    visualClass: 'theme-moon',
    flavorText: 'It keeps one petal awake to watch the sky.',
  },
  {
    id: 'mushroom-umbrella',
    name: 'Mushroom Umbrella',
    emoji: '🍄',
    rarity: 'common',
    requiredTaps: 18,
    description: 'A cheerful cap that makes rainy soil feel cozy.',
    trait: 'Shelters tiny sprouts',
    visualClass: 'theme-mushroom',
    flavorText: 'Perfectly sized for imaginary picnics.',
  },
  {
    id: 'quiet-cactus',
    name: 'Quiet Cactus',
    emoji: '🌵',
    rarity: 'common',
    requiredTaps: 22,
    description: 'A sturdy desert friend with more patience than drama.',
    trait: 'Likes solitude',
    visualClass: 'theme-cactus',
    flavorText: 'It says very little, but means all of it.',
  },
  {
    id: 'cherry-tree',
    name: 'Cherry Tree',
    emoji: '🌸',
    rarity: 'rare',
    requiredTaps: 30,
    description: 'A tender tree that scatters petals when it is happy.',
    trait: 'Fills the air with petals',
    visualClass: 'theme-cherry',
    flavorText: 'Every bloom feels like a tiny celebration.',
  },
  {
    id: 'blueberry-bush',
    name: 'Blueberry Bush',
    emoji: '🫐',
    rarity: 'rare',
    requiredTaps: 28,
    description: 'A sweet bush with glossy leaves and quiet generosity.',
    trait: 'Shares snacks with visitors',
    visualClass: 'theme-blueberry',
    flavorText: 'It keeps count of berries better than anyone else.',
  },
  {
    id: 'glowgrass',
    name: 'Glowgrass',
    emoji: '✨',
    rarity: 'rare',
    requiredTaps: 35,
    description: 'Fine grass blades that sparkle after careful tending.',
    trait: 'Leaves a trail of light',
    visualClass: 'theme-glowgrass',
    flavorText: 'Step softly; the ground is dreaming.',
  },
  {
    id: 'crystal-flower',
    name: 'Crystal Flower',
    emoji: '💎',
    rarity: 'epic',
    requiredTaps: 40,
    description: 'A faceted flower that catches color from every angle.',
    trait: 'Rings like glass in the breeze',
    visualClass: 'theme-crystal',
    flavorText: 'Nobody knows if it grew or politely assembled itself.',
  },
  {
    id: 'cloud-tree',
    name: 'Cloud Tree',
    emoji: '☁️',
    rarity: 'epic',
    requiredTaps: 45,
    description: 'A floating tree with branches full of soft weather.',
    trait: 'Drifts when praised',
    visualClass: 'theme-cloud',
    flavorText: 'Its shade is mostly a suggestion.',
  },
  {
    id: 'ancient-giant',
    name: 'Ancient Giant',
    emoji: '🌳',
    rarity: 'legendary',
    requiredTaps: 50,
    description: 'A deep-rooted elder that remembers forgotten rain.',
    trait: 'Hums old forest songs',
    visualClass: 'theme-ancient',
    flavorText: 'It was already wise before your first tap.',
  },
  {
    id: 'stardust-vine',
    name: 'Stardust Vine',
    emoji: '🌌',
    rarity: 'legendary',
    requiredTaps: 55,
    description: 'A climbing vine dusted with tiny points of night.',
    trait: 'Attracts stars',
    visualClass: 'theme-stardust',
    flavorText: 'It climbs toward constellations only it can see.',
  },
  {
    id: 'worldtree-sapling',
    name: 'Worldtree Sapling',
    emoji: '🌍',
    rarity: 'mythic',
    requiredTaps: 70,
    description: 'A mythic sprout carrying the promise of a whole tiny world.',
    trait: 'Dreams in continents',
    visualClass: 'theme-worldtree',
    flavorText: 'Handle gently. It may be holding tomorrow together.',
  },
];

export function getPlantById(id: string) {
  return plants.find((plant) => plant.id === id) ?? plants[0];
}
