import React, { useEffect, useRef } from 'react';

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  title?: string;
  hideCloseButton?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
  hideCloseButton = false
}) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && onClose) {
        onClose();
      }
    };

    // AI idea (forgot about hte keyboard)
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      // Prevent body scrolling when modal is open
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div 
        ref={modalRef}
        className="bg-surface rounded-xl shadow-lg border border-outline-variant/20 max-w-[730px] w-full 	max-h-[90vh] overflow-y-auto overflow-x-hidden animate-in fade-in zoom-in-95 duration-200"
      >
        {title && (
          <div className="flex justify-between items-center p-base border-b border-outline-variant/20 bg-surface-container-lowest">
            <h2 className="text-title-lg font-semibold text-on-surface">{title}</h2>
            {!hideCloseButton && onClose && (
              <button 
                onClick={onClose}
                className="material-symbols-outlined text-on-surface-variant hover:bg-surface-container-low p-2 rounded-full transition-colors"
              >
                close
              </button>
            )}
          </div>
        )}
        <div className="p-lg">
          {children}
        </div>
      </div>
    </div>
  );
};
