import React, { useEffect } from 'react';
import { Modal } from '../common/Modal.tsx';

interface WelcomeModalProps {
  isOpen: boolean;
  userName: string;
  isNewUser: boolean;
  onClose: () => void;
}

export const WelcomeModal: React.FC<WelcomeModalProps> = ({ isOpen, userName, isNewUser, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000); // 3 seconds display
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <Modal isOpen={isOpen} hideCloseButton={true}>
      <div className="flex flex-col items-center justify-center p-xl gap-md text-center">
        <span className="material-symbols-outlined text-primary text-[64px] animate-bounce">
          waving_hand
        </span>
        <h2 className="text-headline-sm font-bold text-on-surface">
          {isNewUser ? `Welcome, ${userName}!` : `Welcome back, ${userName}!`}
        </h2>
        <p className="text-body-lg text-on-surface-variant">
          Get ready to guess the cities.
        </p>
      </div>
    </Modal>
  );
};
