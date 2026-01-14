
import React from 'react';
import type { Dinosaur, StatName, DinoStats } from '../types';
import { STAT_LABELS } from '../constants';
import { MaleIcon, FemaleIcon, TrashIcon, EditIcon, CrownIcon, TrophyIcon } from './IconComponents';

interface DinoStatsCardProps {
  dino: Dinosaur;
  onDelete: (dino: Dinosaur) => void;
  onEdit: (dino: Dinosaur) => void;
  isSelected: boolean;
  onSelect: (id: string) => void;
  isSelectionModeActive: boolean;
  sortBy: StatName | null;
  bestOverallStats: DinoStats;
  bestMaleStats: DinoStats;
  bestFemaleStats: DinoStats;
}

const DinoStatsCard: React.FC<DinoStatsCardProps> = ({ dino, onDelete, onEdit, isSelected, onSelect, isSelectionModeActive, sortBy, bestOverallStats, bestMaleStats, bestFemaleStats }) => {
  const isMale = dino.gender === 'male';
  const accentColor = isMale ? 'cyan' : 'pink';

  return (
    <div className={`bg-slate-800/50 backdrop-blur-sm rounded-xl ring-1 ${isSelected ? `ring-${accentColor}-500` : 'ring-slate-700/50'} relative transition-all duration-300`}>
      <div className="p-4">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3 min-w-0">
            <div className={`grid place-items-center transition-all duration-300 ease-in-out ${isSelectionModeActive ? 'w-5 mr-3' : 'w-0 mr-0'}`}>
                {isSelectionModeActive && (
                <input
                    type="checkbox"
                    checked={isSelected}
                    onChange={() => onSelect(dino.id)}
                    className={`h-5 w-5 rounded bg-slate-900/50 border-slate-600 focus:ring-${accentColor}-500 focus:ring-offset-slate-800 text-${accentColor}-500 accent-${accentColor}-500 cursor-pointer animate-fade-in`}
                    aria-label={`Select ${dino.name || 'Unnamed'}`}
                    />
                )}
            </div>
            <div className="min-w-0">
              <h4 className="font-bold text-lg text-slate-100 truncate">
                {dino.name || 'Unnamed'}
              </h4>
              <div className="flex items-center gap-3 text-xs text-slate-400">
                <span>Lvl {dino.level}</span>
                <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                <span>{dino.mutations || 0}/20 Muts</span>
                <span className="w-1 h-1 bg-slate-600 rounded-full"></span>
                <span className="capitalize flex items-center gap-1">
                  {isMale ? <MaleIcon className={`h-3 w-3 text-${accentColor}-400`} /> : <FemaleIcon className={`h-3 w-3 text-${accentColor}-400`} />}
                  {dino.gender}
                </span>
              </div>
            </div>
          </div>
          <div className="flex items-center flex-shrink-0 ml-2">
              <button
                  onClick={() => onEdit(dino)}
                  className="text-slate-500 hover:text-cyan-400 transition-colors p-1 rounded-full"
                  aria-label="Edit Dino"
              >
                  <EditIcon className="h-5 w-5" />
              </button>
              <button
                  onClick={() => onDelete(dino)}
                  className="text-slate-500 hover:text-red-500 transition-colors p-1 rounded-full"
                  aria-label="Delete Dino"
              >
                  <TrashIcon className="h-5 w-5" />
              </button>
          </div>
        </div>
        <ul className={`grid grid-cols-2 gap-x-4 gap-y-1 text-sm pt-2 border-t border-slate-700/50 transition-all duration-300 ${isSelectionModeActive ? 'mt-3' : 'mt-3'}`}>
          {Object.entries(dino.stats).map(([stat, value]) => {
            const isPercentStat = stat === 'melee' || stat === 'speed';
            const statName = stat as StatName;
            const isSortedBy = sortBy === statName;
            const statValue = Number(value) || 0;

            const isOverallBest = statValue > 0 && statValue >= bestOverallStats[statName];
            
            const bestGenderStat = dino.gender === 'male' ? bestMaleStats[statName] : bestFemaleStats[statName];
            const isGenderBest = !isOverallBest && statValue > 0 && statValue >= bestGenderStat;
            
            return (
              <li key={stat} className={`flex justify-between items-baseline p-1 rounded-md transition-colors ${isSortedBy ? 'bg-cyan-500/10' : ''}`}>
                <span className="flex items-center gap-1.5 text-slate-400 capitalize">
                  {isOverallBest && <TrophyIcon className="h-4 w-4 text-yellow-400" title="Best Overall" />}
                  {isGenderBest && <CrownIcon className={`h-4 w-4 text-${accentColor}-400`} title="Best of Gender" />}
                  {STAT_LABELS[statName]}
                </span>
                <span className={`font-semibold ${isSortedBy ? 'text-cyan-300' : 'text-slate-100'}`}>{value}{isPercentStat && '%'}</span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default DinoStatsCard;