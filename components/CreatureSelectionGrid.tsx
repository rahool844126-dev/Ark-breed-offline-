
import React from 'react';
import type { Creature } from '../types';
import { PlusIcon, CreatureIcon } from './IconComponents';

interface CreatureSelectionGridProps {
    creatures: Creature[];
    onSelectCreature: (creature: Creature) => void;
    onAddCreatureClick: () => void;
}

const CreatureSelectionGrid: React.FC<CreatureSelectionGridProps> = ({ creatures, onSelectCreature, onAddCreatureClick }) => {
    return (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {creatures.map(creature => (
                <button
                    key={creature}
                    onClick={() => onSelectCreature(creature)}
                    className="group relative flex flex-col items-center justify-center p-6 bg-slate-800/50 backdrop-blur-sm rounded-xl shadow-lg ring-1 ring-slate-700/50 hover:ring-cyan-400/50 transition-all duration-300 text-center transform hover:-translate-y-1"
                >
                    <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-cyan-400/0 to-cyan-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl"></div>
                    <CreatureIcon className="h-10 w-10 text-slate-500 group-hover:text-cyan-400 transition-colors mb-3"/>
                    <h2 className="text-lg font-bold text-slate-200 truncate">{creature}</h2>
                </button>
            ))}
            <button
                onClick={onAddCreatureClick}
                className="group flex flex-col items-center justify-center p-6 bg-transparent rounded-xl border-2 border-dashed border-slate-700 hover:border-cyan-500 hover:bg-slate-800/50 transition-all duration-300 transform hover:-translate-y-1"
                aria-label="Add new creature"
            >
                <PlusIcon className="h-10 w-10 text-slate-500 group-hover:text-cyan-400 transition-colors" />
                <p className="mt-2 font-semibold text-slate-400">Add Creature</p>
            </button>
        </div>
    );
};

export default CreatureSelectionGrid;