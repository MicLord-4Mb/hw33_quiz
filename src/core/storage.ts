import type { User } from './types.ts';
import {CURRENT_USER_ID_KEY, USERS_STORAGE_KEY} from "./constants.ts";

export const saveUsers = (users: User[]): void => {
  try {
    const serialized = JSON.stringify(users);
    localStorage.setItem(USERS_STORAGE_KEY, serialized);
  } catch (error) {
    console.warn('Failed to save users to localStorage:', error);
  }
};

export const loadUsers = (): User[] => {
  try {
    const rawData = localStorage.getItem(USERS_STORAGE_KEY);
    if (!rawData) {
      return [];
    }
    const parsedData = JSON.parse(rawData);
    // TODO: validate parsedData
    if (Array.isArray(parsedData)) {
      return parsedData;
    }
    return [];
  } catch (error) {
    console.warn('Error reading users from localStorage:', error);
    return [];
  }
};

export const saveCurrentUserId = (id: string | null): void => {
  try {
    if (id) {
      localStorage.setItem(CURRENT_USER_ID_KEY, id);
    } else {
      localStorage.removeItem(CURRENT_USER_ID_KEY);
    }
  } catch (error) {
    console.warn('Failed to save current user id to localStorage:', error);
  }
};

export const loadCurrentUserId = (): string | null => {
  try {
    return localStorage.getItem(CURRENT_USER_ID_KEY);
  } catch (error) {
    console.warn('Error reading current user id from localStorage:', error);
    return null;
  }
};
