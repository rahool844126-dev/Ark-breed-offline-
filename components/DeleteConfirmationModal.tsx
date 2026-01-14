
import React, { useState, useEffect } from 'react';
import { CloseIcon } from './IconComponents';

interface DeleteConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  itemName: string;
  itemType: string;
}

const DeleteConfirmationModal: React.FC<DeleteConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  itemName,
  itemType,
}) => {
  const [confirmationInput, setConfirmationInput] = useState('');

  useEffect(() => {
    if (isOpen) {
      setConfirmationInput('');
    }
  }, [isOpen]);

  if (!isOpen) {
    return null;
  }

  const isConfirmed = confirmationInput === 'DELETE';

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-start sm:items-center z-50 p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 rounded-2xl p-6 w-full max-w-md shadow-2xl ring-1 ring-slate-800 animate-slide-in my-12 sm:my-0"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-red-500">Confirm Deletion</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-white transition-colors rounded-full p-1"
            aria-label="Close modal"
          >
            <CloseIcon className="h-6 w-6" />
          </button>
        </div>
        <p className="text-slate-400 mb-4">
          This action cannot be undone. This will permanently delete the{' '}
          <strong>{itemName}</strong> {itemType}.
        </p>
        <p className="text-slate-400 mb-4">
          Please type <strong className="text-slate-200">DELETE</strong> to confirm.
        </p>
        <input
          type="text"
          value={confirmationInput}
          onChange={(e) => setConfirmationInput(e.target.value)}
          className="w-full bg-slate-800 border border-slate-700 rounded-lg shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-red-500 transition-colors"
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
            onClick={onConfirm}
            disabled={!isConfirmed}
            className="py-2 px-4 rounded-lg text-white font-bold bg-red-600 hover:bg-red-700 transition-colors disabled:bg-red-900/50 disabled:cursor-not-allowed disabled:text-slate-400"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirmationModal;
