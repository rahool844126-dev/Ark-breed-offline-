
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './IconComponents';

interface AddCreatureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void;
}

const AddCreatureModal: React.FC<AddCreatureModalProps> = ({ isOpen, onClose, onSave }) => {
  const [name, setName] = useState('');

  useEffect(() => {
    if (isOpen) {
      setName('');
    }
  }, [isOpen]);
  
  const handleSave = () => {
    if (name.trim()) {
      onSave(name.trim());
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div 
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-start sm:items-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-slate-900 rounded-2xl p-6 w-full max-w-md shadow-2xl ring-1 ring-slate-800 animate-slide-in my-12 sm:my-0"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-cyan-400">Add New Creature</h2>
          <button onClick={onClose} className="text-slate-500 hover:text-white transition-colors rounded-full p-1" aria-label="Close modal">
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="text-slate-400 mb-4">Enter the name of the new creature you want to track.</p>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors"
          placeholder="e.g., Argentavis"
          autoFocus
        />
        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="py-2 px-4 rounded-lg text-slate-300 bg-slate-700/50 hover:bg-slate-700 transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="py-2 px-4 rounded-lg text-slate-900 font-bold bg-cyan-400 hover:bg-cyan-300 transition-colors"
          >
            Save Creature
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddCreatureModal;
