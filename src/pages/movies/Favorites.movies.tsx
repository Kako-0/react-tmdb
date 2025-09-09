import { useEffect, useState } from 'react';
import { getFavorites, toggleFavorite, type FavoriteMovie } from '../../utils/favoriteStorage';
import { MovieCard } from '../../components/MovieCard';

export default function FavoritesMovies() {
  const [favorites, setFavorites] = useState<FavoriteMovie[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const favoriteIds = new Set(favorites.map((m) => m.id));

  useEffect(() => {
    setIsLoading(true);
    setFavorites(getFavorites());
    setIsLoading(false);
  }, []);

  return (
    <main className="bg-slate-100 min-h-screen p-6">
      <h1 className="text-xl font-semibold mb-3">Meus Favoritos</h1>
      {favorites.length === 0 && <p>Nenhum favorito ainda.</p>}
      {!isLoading && favorites.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {favorites.map((m) => (
            <div>
              <MovieCard
                key={m.id}
                movie={{
                  id: m.id,
                  title: m.title,
                  release_date: m.release_date,
                  poster_path: m.poster_path,
                }}
                isFavorite={favoriteIds.has(m.id)}
                onToggleFavorite={() => {
                  toggleFavorite(m);
                  const updatedFavorites = getFavorites();
                  setFavorites(updatedFavorites);
                }}
              />
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
