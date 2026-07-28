import { Modal } from '../common/Modal.tsx';
import { Button } from '../common/Button.tsx';
import {useAuthForm} from "../../../hooks/useAuthForm.ts";

interface AuthModalProps {
  isOpen: boolean;
  onClose?: () => void;
  onSuccess: (isNewUser: boolean) => void;
  canCancel: boolean;
}

export const AuthModal = ({ isOpen, onClose, onSuccess, canCancel }: AuthModalProps) => {
  const {
    userName,
    email,
    error,
    nameInputRef,
    handleToSetUserName,
    handleToSetUserEmail,
    handleSubmit
  } = useAuthForm(isOpen, onSuccess);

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