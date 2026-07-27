import {useState, useEffect, useRef, type ChangeEvent, type SyntheticEvent} from 'react';
import { Modal } from '../common/Modal.tsx';
import { useUser } from '../../../context/useUser.ts';
import { Button } from '../common/Button.tsx';

interface AuthModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onSuccess: (isNewUser: boolean) => void;
  canCancel: boolean;
}

export const AuthModal = ({ isOpen, onClose, onSuccess, canCancel }: AuthModalProps) => {
  const { login, users } = useUser();
  const [userName, setUserName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);
  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        nameInputRef.current?.focus();
      }, 100);
      setUserName('');
      setEmail('');
      setError(null);
    }
  }, [isOpen]);

  const handleToSetUserName = (event: ChangeEvent<HTMLInputElement>) => {
    setUserName(event.target.value.trim());
  }

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!/^[a-zA-Z0-9]+$/.test(userName)) {
      setError('Name must contain only letters and numbers.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const existingUser = users.find((u) => u.email === email);
      const isNewUser = !existingUser;

      login(userName, email);
      onSuccess(isNewUser);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authorization error';
      setError(message);
    }
  };

  const handleToSetUserEmail = (e: ChangeEvent<HTMLInputElement> ) => {
    setEmail(e.target.value.trim().toLowerCase())
  }

  return (
    <Modal
      isOpen={isOpen}
      title="User Authorization"
      hideCloseButton={!canCancel}
      onClose={canCancel ? onClose : undefined}
    >
      <form onSubmit={handleSubmit} className="flex flex-col gap-md">
        {error && (
          <div className="bg-error-container text-on-error-container p-sm rounded-md text-body-md border border-error/20">
            {error}
          </div>
        )}

        <div className="flex flex-col gap-xs">
          <label htmlFor="userName" className="text-label-md font-medium text-on-surface">Name / Nickname</label>
          <input
            ref={nameInputRef}
            id="userName"
            type="text"
            value={userName}
            onChange={handleToSetUserName}
            className="px-md py-sm bg-surface-container rounded-md border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface"
            placeholder="e.g. Player1"
            autoComplete="nickname"
            required
          />
        </div>

        <div className="flex flex-col gap-xs">
          <label htmlFor="email" className="text-label-md font-medium text-on-surface">Email</label>
          <input
            id="email"
            type="email"
            value={email}
            onChange={handleToSetUserEmail}
            className="px-md py-sm bg-surface-container rounded-md border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all text-on-surface"
            placeholder="e.g. player@example.com"
            autoComplete="email"
            required
          />
        </div>

        <div className="flex justify-end gap-sm mt-base">
          <Button variant="primary" type="submit">
            Login / Start
          </Button>
          {canCancel && (
            <Button variant="secondary" onClick={onClose} type="button">
              Cancel
            </Button>
          )}
        </div>
      </form>
    </Modal>
  );
};
