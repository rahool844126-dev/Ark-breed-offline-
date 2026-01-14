
import React from 'react';
import type { DinoStats, ComparisonResult, ComparisonStatus } from '../types';
import { STAT_NAMES, STAT_LABELS } from '../constants';
import { ArrowUpIcon, ArrowDownIcon, MinusIcon } from './IconComponents';

interface ComparisonResultDisplayProps {
    babyStats: DinoStats;
    comparison: ComparisonResult;
    bestParentStats: DinoStats;
}

const statusConfig: Record<ComparisonStatus, { color: string, Icon: React.FC<{className?: string}> }> = {
    better: { color: 'text-green-400', Icon: ArrowUpIcon },
    same: { color: 'text-slate-400', Icon: MinusIcon },
    worse: { color: 'text-red-400', Icon: ArrowDownIcon }
};

const ComparisonResultDisplay: React.FC<ComparisonResultDisplayProps> = ({ babyStats, comparison, bestParentStats }) => {
    return (
        <div className="p-4 bg-slate-800/80 backdrop-blur-lg rounded-xl shadow-2xl ring-1 ring-slate-700 animate-slide-in">
            <h2 className="text-xl font-bold mb-4 text-cyan-400 text-center">Baby Evaluation Result</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
                {STAT_NAMES.map(stat => {
                    const status = comparison[stat];
                    const { color, Icon } = statusConfig[status];
                    const isPercentStat = stat === 'melee' || stat === 'speed';
                    
                    return (
                        <div key={stat} className="flex flex-col items-center justify-center p-2 bg-slate-900/50 rounded-md text-center">
                            <div className="flex items-center gap-1">
                                <Icon className={`h-4 w-4 ${color}`} />
                                <span className="font-medium text-slate-300 text-sm capitalize">{STAT_LABELS[stat]}</span>
                            </div>
                            <span className={`font-bold text-lg ${color}`}>{babyStats[stat]}{isPercentStat && '%'}</span>
                            <span className="text-xs text-slate-400">Best: {bestParentStats[stat]}{isPercentStat && '%'}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default ComparisonResultDisplay;
