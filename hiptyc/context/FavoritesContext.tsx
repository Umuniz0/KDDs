import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type FavoritesContextValue = {
  favorites: Set<string>;
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  clearFavorites: () => void;
};

const DEFAULT_VALUE: FavoritesContextValue = {
  favorites: new Set<string>(),
  toggleFavorite: () => {},
  isFavorite: () => false,
  clearFavorites: () => {},
};

const FAVORITES_KEY = 'hiptyc:favorites';

const FavoritesContext = createContext<FavoritesContextValue>(DEFAULT_VALUE);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(FAVORITES_KEY);
        if (raw) {
          const arr: string[] = JSON.parse(raw);
          setFavorites(new Set(arr));
        }
      } catch {}
      setHydrated(true);
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const arr = Array.from(favorites);
    AsyncStorage.setItem(FAVORITES_KEY, JSON.stringify(arr)).catch(() => {});
  }, [favorites, hydrated]);

  const toggleFavorite = (id: string) => {
    setFavorites(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  const isFavorite = (id: string) => favorites.has(id);

  const clearFavorites = () => setFavorites(new Set());

  const value = useMemo(() => ({ favorites, toggleFavorite, isFavorite, clearFavorites }), [favorites]);

  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}

export function useFavorites() {
  return useContext(FavoritesContext);
}