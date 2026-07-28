import {useUser} from "../context/useUser.ts";
import {type ChangeEvent, type SyntheticEvent, useEffect, useRef, useState} from "react";

export const useAuthForm = (isOpen: boolean, onSuccess: (isNewUser: boolean) => void) => {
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
    setUserName(event.target.value);
  };

  const handleToSetUserEmail = (event: ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleSubmit = (e: SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    // Нормализация данных
    const normalizedUserName = userName.trim();
    const normalizedEmail = email.trim().toLowerCase();

    // Обновляем стейт нормализованными данными
    setUserName(normalizedUserName);
    setEmail(normalizedEmail);

    // Валидация
    if (!/^[a-zA-Z0-9]+$/.test(normalizedUserName)) {
      setError('Name must contain only letters and numbers.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    try {
      const existingUser = users.find((u) => u.email === normalizedEmail);
      const isNewUser = !existingUser;

      login(normalizedUserName, normalizedEmail);
      onSuccess(isNewUser);
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Authorization error';
      setError(message);
    }
  };

  return {
    userName,
    email,
    error,
    nameInputRef,
    handleToSetUserName,
    handleToSetUserEmail,
    handleSubmit
  };
};
