const STORAGE_KEY = 'football_live_favorites';

export function getFavorites(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function isFavorite(teamName: string): boolean {
  return getFavorites().includes(teamName);
}

export function toggleFavorite(teamName: string): boolean {
  const favorites = getFavorites();
  const index = favorites.indexOf(teamName);
  if (index > -1) {
    favorites.splice(index, 1);
  } else {
    favorites.push(teamName);
  }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  return index === -1;
}

export function addFavorite(teamName: string): void {
  const favorites = getFavorites();
  if (!favorites.includes(teamName)) {
    favorites.push(teamName);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }
}

export function removeFavorite(teamName: string): void {
  const favorites = getFavorites().filter(t => t !== teamName);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
}
