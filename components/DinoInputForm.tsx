
import React, { useState, useEffect } from 'react';
import type { DinoStats, Gender, Creature, StatName, Dinosaur } from '../types';
import { STAT_NAMES, STAT_LABELS } from '../constants';

interface DinoInputFormProps {
  creature: Creature;
  dinoToEdit?: Dinosaur | null;
  onAddDino: (stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => void;
  onUpdateDino: (dinoId: string, stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => void;
  onEvaluateBaby: (stats: DinoStats, creature: Creature) => void;
}

const initialFormValues: Record<StatName, string> = {
  health: '', stamina: '', oxygen: '', food: '', weight: '', melee: '', speed: '',
};

const DinoInputForm: React.FC<DinoInputFormProps> = ({ creature, dinoToEdit, onAddDino, onUpdateDino, onEvaluateBaby }) => {
  const [formValues, setFormValues] = useState(initialFormValues);
  const [name, setName] = useState('');
  const [level, setLevel] = useState('');
  const [mutations, setMutations] = useState('');

  const isEditMode = !!dinoToEdit;

  useEffect(() => {
    if (isEditMode) {
      setName(dinoToEdit.name || '');
      setLevel(String(dinoToEdit.level));
      setMutations(String(dinoToEdit.mutations || 0));
      const statsAsStrings = STAT_NAMES.reduce((acc, stat) => {
        acc[stat] = String(dinoToEdit.stats[stat] || '');
        return acc;
      }, {} as Record<StatName, string>);
      setFormValues(statsAsStrings);
    } else {
        setName('');
        setLevel('');
        setMutations('0');
        setFormValues(initialFormValues);
    }
  }, [dinoToEdit, isEditMode]);

  const handleStatChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormValues(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (type: 'male' | 'female' | 'baby' | 'update') => {
    const numericStats = STAT_NAMES.reduce((acc, stat) => {
        acc[stat] = Number(formValues[stat]) || 0;
        return acc;
    }, {} as DinoStats);

    if (STAT_NAMES.some(stat => numericStats[stat] < 0)) {
        alert("Stats cannot be negative.");
        return;
    }
    
    if (STAT_NAMES.every(stat => numericStats[stat] === 0) && type !== 'male' && type !== 'female' && type !== 'update') {
        alert("Please enter at least one stat to evaluate a baby.");
        return;
    }

    if (type === 'male' || type === 'female' || type === 'update') {
      const dinoLevel = Number(level);
      const dinoMutations = Number(mutations) || 0;
      if (!level || dinoLevel < 1) {
        alert("Please enter a valid level (1 or higher).");
        return;
      }
      if (dinoMutations < 0 || dinoMutations > 20) {
        alert("Mutations must be between 0 and 20.");
        return;
      }
      if (type === 'update' && dinoToEdit) {
        onUpdateDino(dinoToEdit.id, numericStats, dinoToEdit.gender, name, dinoLevel, dinoMutations, creature);
      } else if (type === 'male' || type === 'female') {
        onAddDino(numericStats, type, name, dinoLevel, dinoMutations, creature);
      }
    } else { // baby
      onEvaluateBaby(numericStats, creature);
    }
  };

  const commonInputClass = "mt-1 block w-full bg-slate-800 border border-slate-700 rounded-lg shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 sm:text-sm transition-colors";

  return (
    <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label htmlFor={`dinoName-${creature}`} className="block text-sm font-medium text-slate-400">
            Name {isEditMode ? '' : '(Optional)'}
          </label>
          <input
            type="text"
            id={`dinoName-${creature}`}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className={commonInputClass}
            placeholder="e.g. Blue"
            autoFocus
          />
        </div>
        <div>
            <label htmlFor={`dinoLevel-${creature}`} className="block text-sm font-medium text-slate-400">
                Level {isEditMode ? '' : '(Required)'}
            </label>
            <input
                type="number"
                id={`dinoLevel-${creature}`}
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className={commonInputClass}
                placeholder="e.g. 150"
                min="1"
            />
        </div>
        <div>
            <label htmlFor={`dinoMutations-${creature}`} className="block text-sm font-medium text-slate-400">
                Mutations
            </label>
            <input
                type="number"
                id={`dinoMutations-${creature}`}
                value={mutations}
                onChange={(e) => setMutations(e.target.value)}
                className={commonInputClass}
                placeholder="0-20"
                min="0"
                max="20"
            />
        </div>
      </div>
      <div className="grid grid-cols-2 gap-x-4 gap-y-3 pt-2 border-t border-slate-800">
        {STAT_NAMES.map(stat => {
            const isPercentStat = stat === 'melee' || stat === 'speed';
            return (
                <div key={stat}>
                    <label htmlFor={`${stat}-${creature}`} className="block text-sm font-medium text-slate-400 capitalize">
                    {STAT_LABELS[stat]}
                    </label>
                    <div className="relative mt-1">
                        <input
                            type="number"
                            id={`${stat}-${creature}`}
                            name={stat}
                            value={formValues[stat]}
                            onChange={handleStatChange}
                            className={`${commonInputClass} ${isPercentStat ? 'pr-8' : ''}`}
                            placeholder="--"
                            min="0"
                        />
                        {isPercentStat && (
                            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center pr-3">
                                <span className="text-slate-400 sm:text-sm">%</span>
                            </div>
                        )}
                    </div>
                </div>
            )
        })}
      </div>
      <div className="pt-3">
        {isEditMode ? (
             <button
                type="button"
                onClick={() => handleSubmit('update')}
                className="w-full justify-center py-3 px-4 shadow-sm text-sm font-bold rounded-lg text-slate-900 bg-cyan-400 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-900 transition-colors"
             >
                Save Changes
            </button>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                type="button"
                onClick={() => handleSubmit('male')}
                className="w-full justify-center py-3 px-4 shadow-sm text-sm font-medium rounded-lg text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 focus:ring-offset-slate-900 transition-colors"
                >
                Add Male
                </button>
                <button
                type="button"
                onClick={() => handleSubmit('female')}
                className="w-full justify-center py-3 px-4 shadow-sm text-sm font-medium rounded-lg text-white bg-pink-600 hover:bg-pink-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-pink-500 focus:ring-offset-slate-900 transition-colors"
                >
                Add Female
                </button>
                <button
                type="button"
                onClick={() => handleSubmit('baby')}
                className="w-full justify-center py-3 px-4 shadow-sm text-sm font-bold rounded-lg text-slate-900 bg-cyan-400 hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 focus:ring-offset-slate-900 transition-colors"
                >
                Evaluate Baby
                </button>
            </div>
        )}
      </div>
    </form>
  );
};

export default DinoInputForm;
