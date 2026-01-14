
import React, { useState } from 'react';
import type { Dinosaur, DinoStats, ComparisonResult, Gender, Creature, StatName } from '../types';
import { STAT_NAMES } from '../constants';
import DinoStatsCard from './DinoStatsCard';
import ComparisonResultDisplay from './ComparisonResultDisplay';
import DeleteConfirmationModal from './DeleteConfirmationModal';
import BulkActionsMenu from './BulkActionsMenu';
import SortMenuModal from './SortMenuModal';
import { ChevronLeftIcon, PlusIcon, SettingsIcon, SortIcon, CloseIcon, TrashIcon } from './IconComponents';

interface CreatureDetailViewProps {
    creature: Creature;
    dinos: { males: Dinosaur[], females: Dinosaur[] };
    evaluationResult: { babyStats: DinoStats; comparisonResult: ComparisonResult; bestParentStats: DinoStats; } | null;
    onBack: () => void;
    onDeleteDino: (id: string, gender: Gender, creature: Creature) => void;
    onAddDinoClick: () => void;
    onEditDino: (dino: Dinosaur) => void;
    onBulkDeleteDinos: (dinosToDelete: { id: string; gender: Gender }[], creature: Creature) => void;
}

const CreatureDetailView: React.FC<CreatureDetailViewProps> = ({
    creature,
    dinos,
    evaluationResult,
    onBack,
    onDeleteDino,
    onAddDinoClick,
    onEditDino,
    onBulkDeleteDinos,
}) => {
    const { males, females } = dinos;
    const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState<{ name: string; onConfirm: () => void; type: string; } | null>(null);
    const [selectedDinos, setSelectedDinos] = useState<Set<string>>(new Set());
    const [isBulkActionsMenuOpen, setIsBulkActionsMenuOpen] = useState(false);
    const [isSortModalOpen, setIsSortModalOpen] = useState(false);
    const [sortBy, setSortBy] = useState<StatName | null>(null);
    const [isSelectionModeActive, setIsSelectionModeActive] = useState(false);

    const requestDelete = (name: string, onConfirm: () => void, type: string) => {
        setItemToDelete({ name, onConfirm, type });
        setIsDeleteModalOpen(true);
    };

    const handleConfirmDelete = () => {
        if (itemToDelete) {
            itemToDelete.onConfirm();
        }
        setIsDeleteModalOpen(false);
        setItemToDelete(null);
    };

    const handleSelectDino = (id: string) => {
        setSelectedDinos(prev => {
            const newSet = new Set(prev);
            if (newSet.has(id)) {
                newSet.delete(id);
            } else {
                newSet.add(id);
            }
            return newSet;
        });
    };

    const sortDinos = (dinosToSort: Dinosaur[]): Dinosaur[] => {
        if (!sortBy) return dinosToSort;
        return [...dinosToSort].sort((a, b) => (b.stats[sortBy] || 0) - (a.stats[sortBy] || 0));
    };

    const allDinos = [...males, ...females];
    const sortedMales = sortDinos(males);
    const sortedFemales = sortDinos(females);
    
    const calculateBestStats = (dinosToScan: Dinosaur[]): DinoStats => {
        return STAT_NAMES.reduce((acc, stat) => {
            acc[stat] = Math.max(0, ...dinosToScan.map(d => d.stats[stat] || 0));
            return acc;
        }, {} as DinoStats);
    };
    
    const bestOverallStats = calculateBestStats(allDinos);
    const bestMaleStats = calculateBestStats(males);
    const bestFemaleStats = calculateBestStats(females);

    const breedingRejects = allDinos.filter(dino => {
        return !STAT_NAMES.some(stat => dino.stats[stat] > 0 && dino.stats[stat] === bestOverallStats[stat]);
    });

    const handleSortChange = (newSortBy: StatName | null) => {
        setSortBy(newSortBy);
        setIsSortModalOpen(false);
    };

    const handleStartSelection = () => {
        setIsSelectionModeActive(true);
        setIsBulkActionsMenuOpen(false);
    };
    
    const exitSelectionMode = () => {
        setIsSelectionModeActive(false);
        setSelectedDinos(new Set());
    };

    const confirmDeleteAction = (dinosToDelete: Dinosaur[], confirmationText: string, itemType: string = 'items') => {
        if (dinosToDelete.length > 0) {
            requestDelete(
                confirmationText,
                () => {
                    onBulkDeleteDinos(dinosToDelete.map(d => ({ id: d.id, gender: d.gender })), creature);
                    exitSelectionMode();
                },
                itemType
            );
        }
    };

    const handleDeleteSelected = () => {
        const dinosToDelete = allDinos.filter(d => selectedDinos.has(d.id));
        confirmDeleteAction(dinosToDelete, `${dinosToDelete.length} selected dino${dinosToDelete.length === 1 ? '' : 's'}`);
    };

    const handleDeleteRejects = () => {
        setIsBulkActionsMenuOpen(false);
        confirmDeleteAction(breedingRejects, `${breedingRejects.length} breeding reject${breedingRejects.length === 1 ? '' : 's'}`);
    };

    const handleDeleteAll = () => {
        setIsBulkActionsMenuOpen(false);
        confirmDeleteAction(allDinos, `all ${allDinos.length} dino${allDinos.length === 1 ? '' : 's'}`);
    };
    
    return (
        <div className="relative">
             <header className="sticky top-0 bg-slate-900/80 backdrop-blur-lg z-10 py-4 mb-6 -mx-4 px-4 sm:-mx-6 sm:px-6 border-b border-slate-800">
                <div className="flex justify-between items-center max-w-7xl mx-auto">
                    {isSelectionModeActive ? (
                        <>
                            <button onClick={exitSelectionMode} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors rounded-md p-2 -ml-2">
                                <CloseIcon className="h-6 w-6" />
                                <span className="font-semibold hidden sm:inline">Cancel</span>
                            </button>
                            <h1 className="text-xl font-bold text-cyan-400 absolute left-1/2 -translate-x-1/2 truncate px-2">{`${selectedDinos.size} Selected`}</h1>
                            <button 
                                onClick={handleDeleteSelected}
                                disabled={selectedDinos.size === 0}
                                className="flex items-center gap-2 text-white bg-red-600 hover:bg-red-700 disabled:bg-red-900/50 disabled:text-slate-400 disabled:cursor-not-allowed transition-colors rounded-md py-2 px-3 sm:px-4"
                            >
                                <TrashIcon className="h-5 w-5" />
                                <span className="font-semibold hidden sm:inline">Delete</span>
                            </button>
                        </>
                    ) : (
                        <>
                            <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors rounded-md p-2 -ml-2">
                                <ChevronLeftIcon className="h-6 w-6" />
                                <span className="font-semibold hidden sm:inline">Back</span>
                            </button>
                            <h1 className="text-2xl font-bold text-cyan-400 absolute left-1/2 -translate-x-1/2 truncate px-2">{creature}</h1>
                            <div className="flex items-center gap-2 sm:gap-4">
                                <button
                                    onClick={() => setIsSortModalOpen(true)}
                                    className="flex items-center gap-2 text-slate-400 hover:text-cyan-400 transition-colors"
                                    aria-label="Sort by stat"
                                >
                                    <SortIcon className="h-6 w-6" />
                                </button>
                                <button
                                    onClick={() => setIsBulkActionsMenuOpen(true)}
                                    className="text-slate-400 hover:text-cyan-400 transition-colors"
                                    aria-label="Bulk actions"
                                >
                                    <SettingsIcon className="h-6 w-6" />
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </header>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-24">
                <div>
                    <h3 className="text-2xl font-semibold mb-4 text-blue-400">Males ({males.length})</h3>
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                        {sortedMales.length > 0 ? (
                            sortedMales.map(dino => (
                                <DinoStatsCard 
                                    key={dino.id} 
                                    dino={dino} 
                                    onDelete={(d) => requestDelete(d.name || `Lvl ${d.level} ${d.gender}`, () => onDeleteDino(d.id, d.gender, creature), 'dino')} 
                                    onEdit={onEditDino}
                                    isSelected={selectedDinos.has(dino.id)}
                                    onSelect={handleSelectDino}
                                    isSelectionModeActive={isSelectionModeActive}
                                    sortBy={sortBy}
                                    bestOverallStats={bestOverallStats}
                                    bestMaleStats={bestMaleStats}
                                    bestFemaleStats={bestFemaleStats}
                                />
                            ))
                        ) : (
                            <p className="text-slate-400 italic p-6 text-center bg-slate-800/50 rounded-lg">No males added yet.</p>
                        )}
                    </div>
                </div>
                <div>
                    <h3 className="text-2xl font-semibold mb-4 text-pink-400">Females ({females.length})</h3>
                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                        {sortedFemales.length > 0 ? (
                            sortedFemales.map(dino => (
                                <DinoStatsCard 
                                    key={dino.id} 
                                    dino={dino} 
                                    onDelete={(d) => requestDelete(d.name || `Lvl ${d.level} ${d.gender}`, () => onDeleteDino(d.id, d.gender, creature), 'dino')} 
                                    onEdit={onEditDino}
                                    isSelected={selectedDinos.has(dino.id)}
                                    onSelect={handleSelectDino}
                                    isSelectionModeActive={isSelectionModeActive}
                                    sortBy={sortBy}
                                    bestOverallStats={bestOverallStats}
                                    bestMaleStats={bestMaleStats}
                                    bestFemaleStats={bestFemaleStats}
                                />
                            ))
                        ) : (
                            <p className="text-slate-400 italic p-6 text-center bg-slate-800/50 rounded-lg">No females added yet.</p>
                        )}
                    </div>
                </div>
            </div>

            {evaluationResult && (
                <div className="fixed bottom-0 left-0 right-0 z-20 p-4">
                  <div className="max-w-7xl mx-auto">
                    <ComparisonResultDisplay 
                        babyStats={evaluationResult.babyStats} 
                        comparison={evaluationResult.comparisonResult}
                        bestParentStats={bestOverallStats}
                    />
                  </div>
                </div>
            )}

            {!isSelectionModeActive && (
                <button
                    onClick={onAddDinoClick}
                    className="fixed bottom-6 right-6 bg-gradient-to-br from-cyan-400 to-blue-500 text-white rounded-full p-4 shadow-lg shadow-cyan-500/20 transform hover:scale-110 transition-all duration-200 z-30"
                    aria-label="Add or evaluate dino"
                >
                    <PlusIcon className="h-8 w-8" />
                </button>
            )}

            {itemToDelete && (
                <DeleteConfirmationModal
                    isOpen={isDeleteModalOpen}
                    onClose={() => setIsDeleteModalOpen(false)}
                    onConfirm={handleConfirmDelete}
                    itemName={itemToDelete.name}
                    itemType={itemToDelete.type}
                />
            )}
            <BulkActionsMenu
                isOpen={isBulkActionsMenuOpen}
                onClose={() => setIsBulkActionsMenuOpen(false)}
                onStartSelection={handleStartSelection}
                onDeleteRejects={handleDeleteRejects}
                onDeleteAll={handleDeleteAll}
                counts={{
                    rejects: breedingRejects.length,
                    all: allDinos.length
                }}
            />
            <SortMenuModal
                isOpen={isSortModalOpen}
                onClose={() => setIsSortModalOpen(false)}
                currentSortBy={sortBy}
                onSortChange={handleSortChange}
            />
        </div>
    );
};

export default CreatureDetailView;