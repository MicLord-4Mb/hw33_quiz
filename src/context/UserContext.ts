import { createContext } from 'react';
import type { UserContextState } from '../core/types.ts';

export const UserContext = createContext<UserContextState | undefined>(undefined);

