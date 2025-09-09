const FAVORITES_MOVIES = 'favoriteMoviesREACTTMDB';

export type FavoriteMovie = {
  id: number;
  title: string;
  release_date: string;
  poster_path?: string;
};

export function getFavorites(): FavoriteMovie[] {
  const stored = localStorage.getItem(FAVORITES_MOVIES);
  return stored ? JSON.parse(stored) : [];
}

export function toggleFavorite(movie: FavoriteMovie) {
  const favorites = getFavorites();
  const exists = favorites.some((f) => f.id === movie.id);

  if (exists) {
    localStorage.setItem(
      FAVORITES_MOVIES,
      JSON.stringify(favorites.filter((f) => f.id !== movie.id))
    );
    alert(`❌ Removido dos favoritos: ${movie.title}`);
  } else {
    localStorage.setItem(FAVORITES_MOVIES, JSON.stringify([...favorites, movie]));
    alert(`⭐ Adicionado aos favoritos: ${movie.title}`);
  }
}
