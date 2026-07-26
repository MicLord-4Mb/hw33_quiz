import React from 'react';
import { Modal } from '../common/Modal.tsx';
import { useUser } from '../../../context/UserContext.tsx';
import { Button } from '../common/Button.tsx';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { deleteCurrentUser, clearUserStats, currentUser } = useUser();

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this user? This cannot be undone.')) {
      deleteCurrentUser();
      onClose();
    }
  };

  const handleClearStats = () => {
    if (window.confirm('Are you sure you want to clear your statistics?')) {
      clearUserStats();
      onClose();
    }
  };

  if (!currentUser) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings">
      <div className="flex flex-col gap-lg py-sm">
        <div className="flex flex-col gap-xs">
          <p className="text-body-md text-on-surface-variant mb-xs">
            Logged in as <span className="font-bold text-on-surface">{currentUser.userName}</span> ({currentUser.email})
          </p>
        </div>

        <div className="flex flex-col gap-base">
          <Button variant="secondary" onClick={handleClearStats} className="w-full justify-center">
            <span className="material-symbols-outlined mr-xs">restart_alt</span>
            Clear Statistics
          </Button>

          <button
            onClick={handleDelete}
            className="flex items-center justify-center w-full bg-error-container text-on-error-container hover:bg-error hover:text-on-error px-md py-sm rounded-full font-medium transition-colors"
          >
            <span className="material-symbols-outlined mr-xs">delete</span>
            Delete Current User
          </button>
        </div>
      </div>
    </Modal>
  );
};
