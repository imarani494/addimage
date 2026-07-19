import AsyncStorage from '@react-native-async-storage/async-storage';
import { User } from '../types';
import { STORAGE_KEYS } from '../utils/constants';

export const getItem = async <T>(key: string): Promise<T | null> => {
  try {
    const json = await AsyncStorage.getItem(key);
    return json ? (JSON.parse(json) as T) : null;
  } catch {
    return null;
  }
};

export const setItem = async <T>(key: string, value: T): Promise<void> => {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch {}
};

export const removeItem = async (key: string): Promise<void> => {
  try {
    await AsyncStorage.removeItem(key);
  } catch {}
};

export const getUsers = async (): Promise<User[]> => {
  return (await getItem<User[]>(STORAGE_KEYS.USERS)) ?? [];
};

export const saveUser = async (user: User): Promise<void> => {
  const users = await getUsers();
  const idx = users.findIndex(u => u.id === user.id);
  if (idx >= 0) {
    users[idx] = user;
  } else {
    users.push(user);
  }
  await setItem(STORAGE_KEYS.USERS, users);
};

export const getUserByEmail = async (email: string): Promise<User | null> => {
  const users = await getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase()) ?? null;
};

export const getUserById = async (id: string): Promise<User | null> => {
  const users = await getUsers();
  return users.find(u => u.id === id) ?? null;
};

export const saveCurrentUserId = async (id: string): Promise<void> => {
  await setItem(STORAGE_KEYS.CURRENT_USER_ID, id);
};

export const getCurrentUserId = async (): Promise<string | null> => {
  return getItem<string>(STORAGE_KEYS.CURRENT_USER_ID);
};

export const clearCurrentUserId = async (): Promise<void> => {
  await removeItem(STORAGE_KEYS.CURRENT_USER_ID);
};

export const getFavorites = async (userId: string): Promise<string[]> => {
  const key = `${STORAGE_KEYS.FAVORITES}_${userId}`;
  return (await getItem<string[]>(key)) ?? [];
};

export const saveFavorites = async (
  userId: string,
  favorites: string[],
): Promise<void> => {
  const key = `${STORAGE_KEYS.FAVORITES}_${userId}`;
  await setItem(key, favorites);
};
