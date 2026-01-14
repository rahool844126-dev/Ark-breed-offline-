
export type Creature = string; // Allow any string for custom creatures

export type Gender = 'male' | 'female';

export type StatName = 'health' | 'stamina' | 'oxygen' | 'food' | 'weight' | 'melee' | 'speed';

export type DinoStats = Record<StatName, number>;

export interface Dinosaur {
  id: string;
  gender: Gender;
  stats: DinoStats;
  creature: Creature;
  name?: string;
  level: number;
  mutations: number;
}

export type ComparisonStatus = 'better' | 'same' | 'worse';

export type ComparisonResult = Record<StatName, ComparisonStatus>;
