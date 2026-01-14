
import type { StatName, Creature } from './types';

export const STAT_NAMES: StatName[] = ['health', 'stamina', 'oxygen', 'food', 'weight', 'melee', 'speed'];

export const STAT_LABELS: Record<StatName, string> = {
  health: 'Health',
  stamina: 'Stamina',
  oxygen: 'Oxygen',
  food: 'Food',
  weight: 'Weight',
  melee: 'Melee',
  speed: 'Speed'
};

export const DEFAULT_CREATURE_NAMES: Creature[] = ['Megatherium', 'Rex', 'Daeodon', 'Yutyrannus', 'Therizinosaurus'];
