import { createContext, useContext, useEffect, useState, useMemo, useCallback } from 'react';

const FavoritesContext = createContext(null);
const STORAGE_KEY = 'orbit:favorites';

function readStoredFavorites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    // Corrupt or inaccessible storage shouldn't crash the app.
    return [];
  }
}

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(readStoredFavorites);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  const isFavorite = useCallback(
    (login) => favorites.some((user) => user.login === login),
    [favorites]
  );

  const toggleFavorite = useCallback((user) => {
    setFavorites((prev) => {
      const exists = prev.some((u) => u.login === user.login);
      if (exists) return prev.filter((u) => u.login !== user.login);
      return [...prev, user];
    });
  }, []);

  const value = useMemo(
    () => ({ favorites, isFavorite, toggleFavorite }),
    [favorites, isFavorite, toggleFavorite]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error('useFavorites must be used within FavoritesProvider');
  return ctx;
}
