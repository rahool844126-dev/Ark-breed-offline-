
import React, { useState, useEffect } from 'react';
import type { Dinosaur, DinoStats, ComparisonResult, Gender, Creature } from './types';
import { STAT_NAMES, DEFAULT_CREATURE_NAMES } from './constants';
import AddCreatureModal from './components/AddCreatureModal';
import DinoInputModal from './components/DinoInputModal';
import CreatureSelectionGrid from './components/CreatureSelectionGrid';
import CreatureDetailView from './components/CreatureDetailView';
import { ArkLogoIcon } from './components/IconComponents';

const App: React.FC = () => {
  const [creatures, setCreatures] = useState<Creature[]>(() => {
    try {
      const savedCreatures = localStorage.getItem('ark-breeding-creatures');
      const parsed = savedCreatures ? JSON.parse(savedCreatures) : DEFAULT_CREATURE_NAMES;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_CREATURE_NAMES;
    } catch (error) {
      console.error("Failed to parse creatures from localStorage", error);
      return DEFAULT_CREATURE_NAMES;
    }
  });

  const [dinoData, setDinoData] = useState<Record<Creature, { males: Dinosaur[], females: Dinosaur[] }>>(() => {
    try {
      const savedDinos = localStorage.getItem('ark-breeding-data');
      if (savedDinos) {
        return JSON.parse(savedDinos);
      }
    } catch (error) {
       console.error("Failed to parse dino data from localStorage", error);
    }
    return creatures.reduce((acc, creature) => {
      acc[creature] = { males: [], females: [] };
      return acc;
    }, {} as Record<Creature, { males: Dinosaur[], females: Dinosaur[] }>);
  });
  
  const [evaluationData, setEvaluationData] = useState<{ creature: Creature; babyStats: DinoStats; comparisonResult: ComparisonResult; bestParentStats: DinoStats; } | null>(null);
  const [isAddCreatureModalOpen, setIsAddCreatureModalOpen] = useState(false);
  const [isDinoInputModalOpen, setIsDinoInputModalOpen] = useState(false);
  const [selectedCreature, setSelectedCreature] = useState<Creature | null>(null);
  const [dinoToEdit, setDinoToEdit] = useState<Dinosaur | null>(null);
  
  useEffect(() => {
    localStorage.setItem('ark-breeding-creatures', JSON.stringify(creatures));
  }, [creatures]);
  
  useEffect(() => {
    localStorage.setItem('ark-breeding-data', JSON.stringify(dinoData));
  }, [dinoData]);

  const handleAddCreature = (creatureName: string) => {
    if (creatureName && !creatures.includes(creatureName)) {
      const newCreature = creatureName as Creature;
      setCreatures(prev => [...prev, newCreature]);
      setDinoData(prev => ({
        ...prev,
        [newCreature]: { males: [], females: [] }
      }));
    }
    setIsAddCreatureModalOpen(false);
  };

  const handleAddDino = (stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => {
    const newDino: Dinosaur = {
      id: `${gender}-${Date.now()}`,
      gender,
      stats,
      creature,
      name: name || undefined,
      level,
      mutations,
    };
    setDinoData(prev => {
        const key = gender === 'male' ? 'males' : 'females';
        return {
            ...prev,
            [creature]: {
                ...prev[creature],
                [key]: [...(prev[creature]?.[key] || []), newDino]
            }
        };
    });
    setIsDinoInputModalOpen(false);
  };

  const handleUpdateDino = (dinoId: string, stats: DinoStats, gender: Gender, name: string, level: number, mutations: number, creature: Creature) => {
    setDinoData(prev => {
      const key = gender === 'male' ? 'males' : 'females';
      const updatedDinos = prev[creature][key].map(dino =>
        dino.id === dinoId ? { ...dino, stats, name: name || undefined, level, mutations } : dino
      );
      return {
        ...prev,
        [creature]: {
          ...prev[creature],
          [key]: updatedDinos,
        },
      };
    });
    setIsDinoInputModalOpen(false);
    setDinoToEdit(null);
  };

  const handleOpenEditModal = (dino: Dinosaur) => {
    setDinoToEdit(dino);
    setIsDinoInputModalOpen(true);
  };

  const handleCloseDinoInputModal = () => {
    setIsDinoInputModalOpen(false);
    setDinoToEdit(null);
  };

  const handleDeleteDino = (id: string, gender: Gender, creature: Creature) => {
    setDinoData(prev => ({
       ...prev,
       [creature]: {
           ...prev[creature],
           [gender === 'male' ? 'males' : 'females']: prev[creature][gender === 'male' ? 'males' : 'females'].filter(dino => dino.id !== id)
       }
   }));
  };

  const handleBulkDeleteDinos = (dinosToDelete: { id: string; gender: Gender }[], creature: Creature) => {
    setDinoData(prev => {
      const newData = { ...prev };
      const creatureData = { ...(newData[creature] || { males: [], females: [] }) };
      const idsToDelete = new Set(dinosToDelete.map(d => d.id));

      if (creatureData.males) {
        creatureData.males = creatureData.males.filter(dino => !idsToDelete.has(dino.id));
      }
      if (creatureData.females) {
        creatureData.females = creatureData.females.filter(dino => !idsToDelete.has(dino.id));
      }
      
      newData[creature] = creatureData;
      return newData;
    });
  };

  const handleEvaluateBaby = (stats: DinoStats, creature: Creature) => {
    const { males, females } = dinoData[creature] || { males: [], females: [] };
    const allParents = [...(males || []), ...(females || [])];
    const bestParentStats = {} as DinoStats;
    STAT_NAMES.forEach(stat => {
      bestParentStats[stat] = Math.max(0, ...allParents.map(dino => dino.stats[stat] || 0));
    });

    const result = {} as ComparisonResult;
    STAT_NAMES.forEach(stat => {
      const babyStatValue = stats[stat] || 0;
      const bestParentStatValue = bestParentStats[stat] || 0;
      if (babyStatValue > bestParentStatValue) {
        result[stat] = 'better';
      } else if (babyStatValue === bestParentStatValue) {
        result[stat] = 'same';
      } else {
        result[stat] = 'worse';
      }
    });
    setEvaluationData({
        creature,
        babyStats: stats,
        comparisonResult: result,
        bestParentStats
    });
    setIsDinoInputModalOpen(false);
  };

  const handleSelectCreature = (creature: Creature) => {
    setSelectedCreature(creature);
    setEvaluationData(null);
  }

  const handleBackToSelection = () => {
    setSelectedCreature(null);
  }

  return (
    <>
      <div className="min-h-screen font-sans text-slate-200">
          <div className="container mx-auto max-w-7xl p-4 sm:p-6">
            <main className="animate-fade-in">
              {!selectedCreature ? (
                <>
                  <header className="text-center mb-8">
                      <div className="flex items-center justify-center gap-3">
                          <ArkLogoIcon className="h-8 w-8 text-cyan-400" />
                          <h1 className="text-3xl font-bold text-slate-100 tracking-wide">
                              Ark Breeding Projects
                          </h1>
                      </div>
                      <p className="text-slate-400 mt-1">Select a creature to manage its breeding line.</p>
                  </header>
                  <CreatureSelectionGrid 
                    creatures={creatures}
                    onSelectCreature={handleSelectCreature}
                    onAddCreatureClick={() => setIsAddCreatureModalOpen(true)}
                  />
                </>
              ) : (
                <CreatureDetailView 
                  creature={selectedCreature}
                  dinos={dinoData[selectedCreature] || { males: [], females: [] }}
                  evaluationResult={evaluationData?.creature === selectedCreature ? evaluationData : null}
                  onBack={handleBackToSelection}
                  onDeleteDino={handleDeleteDino}
                  onAddDinoClick={() => setIsDinoInputModalOpen(true)}
                  onEditDino={handleOpenEditModal}
                  onBulkDeleteDinos={handleBulkDeleteDinos}
                />
              )}
            </main>
          </div>
      </div>
      <AddCreatureModal 
        isOpen={isAddCreatureModalOpen}
        onClose={() => setIsAddCreatureModalOpen(false)}
        onSave={handleAddCreature}
      />
      {selectedCreature && (
        <DinoInputModal 
          isOpen={isDinoInputModalOpen}
          onClose={handleCloseDinoInputModal}
          creature={selectedCreature}
          onAddDino={handleAddDino}
          onEvaluateBaby={handleEvaluateBaby}
          dinoToEdit={dinoToEdit}
          onUpdateDino={handleUpdateDino}
        />
      )}
    </>
  );
};

export default App;
