
import React from 'react';
import { SelectIcon, TrashIcon } from './IconComponents';

interface BulkActionsMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onStartSelection: () => void;
  onDeleteRejects: () => void;
  onDeleteAll: () => void;
  counts: {
    rejects: number;
    all: number;
  };
}

const BulkActionsMenu: React.FC<BulkActionsMenuProps> = ({ isOpen, onClose, onStartSelection, onDeleteRejects, onDeleteAll, counts }) => {
  if (!isOpen) {
    return null;
  }

  const actions = [
    { 
      label: 'Select Dinos...', 
      action: onStartSelection, 
      Icon: SelectIcon, 
      disabled: counts.all === 0,
      count: null,
      color: 'text-cyan-400'
    },
    { 
      label: 'Delete All Breeding Rejects', 
      action: onDeleteRejects, 
      Icon: TrashIcon, 
      disabled: counts.rejects === 0,
      count: counts.rejects,
      color: 'text-red-500'
    },
    { 
      label: 'Delete All Dinos in Category', 
      action: onDeleteAll, 
      Icon: TrashIcon, 
      disabled: counts.all === 0,
      count: counts.all,
      color: 'text-red-500'
    },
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
        <h2 className="text-lg font-bold text-slate-200 text-center mb-4 px-4 flex-shrink-0">Bulk Actions</h2>
        <ul className="space-y-2 overflow-y-auto custom-scrollbar px-4 pb-4">
          {actions.map(({ label, action, Icon, disabled, count, color }) => (
            <li key={label}>
              <button
                onClick={action}
                disabled={disabled}
                className={`w-full text-left flex items-center p-3 rounded-lg text-base transition-colors ${disabled ? 'text-slate-600' : 'text-slate-300 hover:bg-slate-800'}`}
              >
                <Icon className={`h-5 w-5 mr-3 ${disabled ? 'text-slate-600' : color}`} />
                <span>{label}</span>
                {count !== null && <span className="ml-auto text-sm text-slate-400">{count}</span>}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BulkActionsMenu;
