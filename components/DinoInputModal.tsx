
import React from 'react';
import type { DinoStats, Gender, Creature, Dinosaur } from '../types';
import DinoInputForm from './DinoInputForm';
import { CloseIcon } from './IconComponents';

interface DinoInputModalProps {
  isOpen: boolean;
  onClose: () => void;
  creature: Creature;
  dinoToEdit?: Dinosaur | null;
  onAddDino: (stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => void;
  onUpdateDino: (dinoId: string, stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => void;
  onEvaluateBaby: (stats: DinoStats, creature: Creature) => void;
}

const DinoInputModal: React.FC<DinoInputModalProps> = ({ isOpen, onClose, creature, dinoToEdit, onAddDino, onUpdateDino, onEvaluateBaby }) => {
  if (!isOpen) {
    return null;
  }

  const isEditMode = !!dinoToEdit;
  const title = isEditMode
    ? `Edit ${dinoToEdit.name || `Lvl ${dinoToEdit.level} ${dinoToEdit.gender}`}`
    : `Add / Evaluate ${creature}`;

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-start sm:items-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 rounded-2xl p-6 w-full max-w-lg shadow-2xl ring-1 ring-slate-800 animate-slide-in my-12 sm:my-0"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold text-cyan-400 truncate pr-4">{title}</h2>
            <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors rounded-full p-1" aria-label="Close modal">
                <CloseIcon className="h-6 w-6" />
            </button>
        </div>
        <DinoInputForm 
            creature={creature}
            dinoToEdit={dinoToEdit}
            onAddDino={onAddDino}
            onUpdateDino={onUpdateDino}
            onEvaluateBaby={onEvaluateBaby}
        />
      </div>
    </div>
  );
};

export default DinoInputModal;
