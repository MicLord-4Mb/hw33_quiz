import React, { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';
import type { User, UserContextState, QuizStats } from '../core/types.ts';
import { loadUsers, saveUsers, loadCurrentUserId, saveCurrentUserId } from '../core/storage.ts';
import { DEFAULT_QUIZ_STATS } from '../core/constants.ts';

const UserContext = createContext<UserContextState | undefined>(undefined);

/*
 * Logic of User Context:
 * - Save all users in LocalStorage
 * - Save current user in LocalStorage
 * - Save game stats in LocalStorage
 * 
 * Logic of authorization:
 * - Login:
 *    - If user exists: login
 *    - If user does not exist: create user and login
 * - Logout: clear current user
 * - Delete user: delete user and clear current user
 * - Update user stats: update user stats
 * - Reset user stats: reset user stats
 * - Clear stats: clear user stats
 * 
 * Logic of identity verification:
 * - Email + name must match
 * - If email is the same, name must be the same (True)
 * - If name is the same, email must be the same (False)
*/

export const UserProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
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
    setCurrentUser(prev => prev ? { ...prev, gameStats: newStats } : null);

    setUsers(prevUsers => {
      const updated = prevUsers.map(u => u.id === currentUser.id ? { ...u, gameStats: newStats } : u);
      saveUsers(updated);
      return updated;
    });
  };

  const resetUserStats = () => {
    if (!currentUser) return;
    updateUserStats({ ...DEFAULT_QUIZ_STATS });
  };

  const clearStats = () => {
    if (!currentUser) return;
    updateUserStats({ ...DEFAULT_QUIZ_STATS });
  }

  const value: UserContextState = {
    currentUser,
    users,
    login,
    logout,
    deleteCurrentUser,
    updateUserStats,
    resetUserStats,
    clearStats
  };

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = (): UserContextState => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
