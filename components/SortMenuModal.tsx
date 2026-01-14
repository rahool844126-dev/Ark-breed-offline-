
import React from 'react';
import { STAT_NAMES, STAT_LABELS } from '../constants';
import type { StatName } from '../types';
import { CheckIcon } from './IconComponents';

interface SortMenuModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentSortBy: StatName | null;
  onSortChange: (sortBy: StatName | null) => void;
}

const SortMenuModal: React.FC<SortMenuModalProps> = ({ isOpen, onClose, currentSortBy, onSortChange }) => {
  if (!isOpen) {
    return null;
  }

  const sortOptions: { label: string, value: StatName | null }[] = [
    { label: 'Default', value: null },
    ...STAT_NAMES.map(stat => ({ label: STAT_LABELS[stat], value: stat })),
  ];

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-end z-50"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-t-2xl pt-4 w-full max-w-md shadow-2xl ring-1 ring-slate-800 animate-slide-in flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1.5 bg-slate-700 rounded-full mx-auto mb-4 flex-shrink-0"></div>
        <h2 className="text-lg font-bold text-slate-200 text-center mb-4 px-4 flex-shrink-0">Sort Dinos By</h2>
        <ul className="space-y-2 overflow-y-auto custom-scrollbar px-4 pb-4">
          {sortOptions.map(option => {
            const isActive = currentSortBy === option.value;
            return (
              <li key={option.label}>
                <button
                  onClick={() => onSortChange(option.value)}
                  className={`w-full text-left flex justify-between items-center p-3 rounded-lg text-base transition-colors ${isActive ? 'bg-cyan-500/20 text-cyan-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'}`}
                >
                  <span>{option.label}</span>
                  {isActive && <CheckIcon className="h-5 w-5 text-cyan-400" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
};

export default SortMenuModal;
