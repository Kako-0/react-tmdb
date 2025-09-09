import { useEffect, useState, type FormEvent } from 'react';
import { MovieCard } from '../components/MovieCard';
import { Pagination } from '../components/Pagination';
import { searchMovies, type SearchMoviesResponse } from '../api/tmdbApi';
import { Link, useSearchParams } from 'react-router';
import { getFavorites, toggleFavorite } from '../utils/favoriteStorage';

export default function Home() {
  const [searchParams, setSearchParams] = useSearchParams();

  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<SearchMoviesResponse['results']>([]);
  const [totalPages, setTotalPages] = useState(1);
  const [favorites, setFavorites] = useState(getFavorites());
  const favoriteIds = new Set(favorites.map((m) => m.id));

  const query = searchParams.get('query') || '';
  const page = parseInt(searchParams.get('page') || '1');

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const query = (formData.get('query') as string).trim();

    if (!query) return;
    setSearchParams({ query, page: '1' });
  }

  function setPage(newPage: number) {
    setSearchParams({ query, page: newPage.toString() });
  }

  useEffect(() => {
    async function fetchData() {
      const query = searchParams.get('query') || '';
      const page = parseInt(searchParams.get('page') || '1');

      if (!query) return;

      const input = document.getElementById('query') as HTMLInputElement;
      if (input) {
        input.value = query;
      }

      try {
        setIsLoading(true);
        setError(null);
        setResults([]);

        const data = await searchMovies(query, page);

        setResults(data.results || []);
        setTotalPages(data.total_pages || 1);
      } catch (error) {
        console.error('Erro ao buscar filmes:', error);
        setError('Erro ao buscar filmes');
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-slate-300 text-slate-900">
      <header className="sticky top-0 z-10 backdrop-blur bg-white/75 border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <h1 className="text-2xl font-bold tracking-tight">🎬 React TMDB</h1>

          <div className="flex flex-col md:flex-row gap-2 w-full md:w-auto">
            <form onSubmit={handleSubmit} className="flex-1 flex gap-2">
              <label htmlFor="query" className="sr-only">
                Busque por título
              </label>
              <input
                type="text"
                name="query"
                id="query"
                placeholder="Busque por título"
                className="w-full rounded-2xl border border-slate-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-slate-400"
              />
              <button className="btn" type="submit">
                Buscar
              </button>
              {query && (
                <button
                  className="btn btn--secondary"
                  type="reset"
                  onClick={() => {
                    setResults([]);
                    setError(null);
                    setTotalPages(1);
                    setPage(1);
                    setSearchParams({});
                  }}
                >
                  Limpar
                </button>
              )}
            </form>
          </div>

          <Link to="/favorites" className="btn btn--secondary">
            Ver favoritos
          </Link>
        </div>
      </header>
      <main className="max-w-6xl mx-auto px-4 py-6">
        {/* Estado de erro geral */}
        {error && (
          <div className="mb-4 rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {/* Loading */}
        {isLoading && <div className="py-12 text-center text-slate-600">Carregando…</div>}

        {/* Resultados */}
        {!isLoading && results.length > 0 && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {results.map((m) => {
                const movie = {
                  id: m.id,
                  title: m.title,
                  release_date: m.release_date,
                  poster_path: m.poster_path,
                };

                return (
                  <MovieCard
                    key={m.id}
                    movie={movie}
                    isFavorite={favoriteIds.has(m.id)}
                    onToggleFavorite={() => {
                      toggleFavorite(movie);
                      setFavorites(getFavorites());
                    }}
                  />
                );
              })}
            </div>

            {/* Paginação */}
            <Pagination page={page} totalPages={totalPages} onPageChange={setPage} />
          </>
        )}

        {!isLoading && results.length === 0 && !error && query ? (
          <div className="text-center py-16 text-slate-600">
            <p className="">
              Nenhum resultado encontrado para <span className="font-semibold">{query}</span>.
            </p>
            <p>Tente outro título ou verifique se digitou corretamente.</p>
          </div>
        ) : (
          <div className="text-center py-16 text-slate-600">
            <p className="">Busque por filmes usando o campo acima.</p>
          </div>
        )}
      </main>
    </div>
  );
}
