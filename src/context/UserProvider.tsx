import { useState } from 'react';
import type { ReactNode } from 'react';
import type { User, UserContextState, QuizStats } from '../core/types.ts';
import { loadUsers, saveUsers, loadCurrentUserId, saveCurrentUserId } from '../core/storage.ts';
import { DEFAULT_QUIZ_STATS } from '../core/constants.ts';
import { UserContext } from './UserContext.ts';

interface UserProviderProps {
  children: ReactNode;
}

//TODO: useMemo for value and useCallback for functions

export const UserProvider = ({ children }:UserProviderProps) => {
  const [users, setUsers] = useState<User[]>(() => loadUsers());
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const currentId = loadCurrentUserId();
    if (currentId) {
      const loadedUsers = loadUsers();
      return loadedUsers.find(u => u.id === currentId) || null;
    }
    return null;
  });

  const login = (userName: string, email: string) => {
    const generateId = () => {
      return typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : Math.random().toString(36).substring(2, 15);
    };

    const existingEmailUser = users.find(u => u.email === email);

    if (existingEmailUser) {
      if (existingEmailUser.userName !== userName) {
        throw new Error('Authorization error: Name does not match the registered email.');
      }
      setCurrentUser(existingEmailUser);
      saveCurrentUserId(existingEmailUser.id);
    } else {
      const newUser: User = {
        id: generateId(),
        userName,
        email,
        gameStats: { ...DEFAULT_QUIZ_STATS }
      };
      setUsers(prevUsers => {
        const updated = [...prevUsers, newUser];
        saveUsers(updated);
        return updated;
      });
      setCurrentUser(newUser);
      saveCurrentUserId(newUser.id);
    }
  };

  const logout = () => {
    setCurrentUser(null);
    saveCurrentUserId(null);
  };

  const deleteCurrentUser = () => {
    if (!currentUser) return;

    setUsers(prevUsers => {
      const updated = prevUsers.filter(u => u.id !== currentUser.id);
      saveUsers(updated);
      return updated;
    });
    setCurrentUser(null);
    saveCurrentUserId(null);
  };

  const updateUserStats = (newStats: QuizStats) => {
    if (!currentUser) return;
    setCurrentUser(prev => (prev ? { ...prev, gameStats: newStats } : null));

    setUsers(prevUsers => {
      const updated = prevUsers.map(u => (u.id === currentUser.id ? { ...u, gameStats: newStats } : u));
      saveUsers(updated);
      return updated;
    });
  };

  const clearUserStats = () => {
    if (!currentUser) return;
    updateUserStats({ ...DEFAULT_QUIZ_STATS });
  };

  const value: UserContextState = {
    currentUser,
    users,
    login,
    logout,
    deleteCurrentUser,
    updateUserStats,
    clearUserStats
  };

  return (
    <UserContext.Provider value={value}>
      {children}
    </UserContext.Provider>
  );
}
