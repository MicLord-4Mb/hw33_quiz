import { useContext } from 'react';
import { UserContext } from '../context/UserContext.ts';
import type { UserContextState } from '../core/types.ts';

export const useUser = (): UserContextState => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
}
