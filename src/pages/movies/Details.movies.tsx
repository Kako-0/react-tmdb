import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router';
import {
  getMovieDetails,
  getMovieMainCast,
  type MovieDetailsResponse,
  type MovieMainCastResponse,
} from '../../api/tmdbApi';
import ErrorPage from '../Error';
import { FaUser } from 'react-icons/fa';
import { yearFromDate } from '../../utils/yearFromDate';

const MoviePage: React.FC = () => {
  const { movieId } = useParams<{ movieId: string }>();
  const [movie, setMovie] = useState<MovieDetailsResponse | null>(null);
  const [cast, setCast] = useState<MovieMainCastResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchMovieDetails = async () => {
      try {
        if (movieId) {
          const data = await getMovieDetails(parseInt(movieId));
          setMovie(data);
        }
      } catch (err) {
        console.error('Erro ao carregar filme:', err);
        setError(true);
      } finally {
        setLoading(false);
      }
    };
    fetchMovieDetails();
  }, [movieId]);

  useEffect(() => {
    const fetchCast = async () => {
      try {
        if (movieId) {
          const data = await getMovieMainCast(parseInt(movieId));
          setCast(data);
        }
      } catch (err) {
        console.error('Erro ao carregar elenco:', err);
      }
    };
    fetchCast();
  }, [movieId]);

  if (loading) {
    return <div className="p-6 text-center text-gray-600">Carregando...</div>;
  }

  if (error || !movie) {
    return <ErrorPage />;
  }

  return (
    <main className="bg-slate-100 min-h-screen">
      <div className="container mx-auto p-6 px-12">
        {/* Informações principais do filme */}
        <article className="max-w-sm w-full lg:max-w-full lg:flex">
          <figure className="h-full max-h-80 mr-2">
            <img
              src={`${import.meta.env.VITE_TMDB_IMG_BASE}${movie.poster_path}`}
              alt={`Pôster de ${movie.title}`}
              className="h-full max-h-80 bg-cover rounded lg:rounded-l text-center overflow-hidden"
            />
            <figcaption className="sr-only">{movie.title}</figcaption>
          </figure>

          <div className="rounded-b lg:rounded-b-none lg:rounded-r flex flex-col justify-between leading-normal flex-1 px-4">
            <header className="flex justify-between flex-wrap gap-4 items-center">
              <div>
                <h1 className="text-4xl font-bold">
                  {movie.title}
                  <span className="text-slate-500 text-2xl">
                    {' '}
                    ({yearFromDate(movie.release_date)})
                  </span>
                </h1>
                <p className="flex flex-wrap items-center text-gray-500">
                  <time dateTime={movie.release_date}>
                    {new Date(movie.release_date).toLocaleDateString('pt-BR')}
                  </time>{' '}
                  ({movie.production_countries[0]?.iso_3166_1 || '??'})
                  <span className="mx-2">•</span>
                  <span>{movie.genres.map((g) => g.name).join(', ')}</span>
                  <span className="mx-2">•</span>
                  <span>
                    {Math.floor(movie.runtime / 60)}h {movie.runtime % 60}m
                  </span>
                </p>
              </div>

              <p className="flex gap-4" aria-label="Avaliação do filme">
                <span className="font-semibold text-xl">Avaliação:</span> ⭐ {movie.vote_average} (
                {movie.vote_count} votos)
              </p>
            </header>

            {movie.tagline && (
              <blockquote className="my-4 text-lg italic text-gray-500">
                “{movie.tagline}”
              </blockquote>
            )}

            <section aria-labelledby="sinopse">
              <h2 id="sinopse" className="font-semibold text-xl">
                Sinopse
              </h2>
              <p className="text-justify">{movie.overview}</p>
            </section>

            <section className="flex flex-wrap mt-4" aria-labelledby="equipe">
              <h2 id="equipe" className="sr-only">
                Equipe de Produção
              </h2>
              {cast?.crew.map((member) => (
                <div key={member.id} className="flex flex-col mr-4 mb-4">
                  <span className="font-semibold">{member.name}</span>
                  <span className="text-gray-500">{member.job}</span>
                </div>
              ))}
            </section>

            <section
              className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4"
              aria-labelledby="orcamento"
            >
              <h2 id="orcamento" className="sr-only">
                Informações Financeiras
              </h2>
              <div className="flex flex-col">
                <dt className="font-semibold text-xl">Orçamento</dt>
                <dd>${movie.budget.toLocaleString('en-US')}</dd>
              </div>
              <div className="flex flex-col">
                <dt className="font-semibold text-xl">Bilheteria</dt>
                <dd>${movie.revenue.toLocaleString('en-US')}</dd>
              </div>
            </section>
          </div>
        </article>

        {/* Elenco principal */}
        <section aria-labelledby="elenco">
          <h2 id="elenco" className="mt-10 text-2xl font-semibold">
            🎭 Elenco principal
          </h2>
          <ul className="flex flex-wrap gap-3 mt-2">
            {cast?.cast.map((member) => (
              <li
                key={member.id}
                className="group w-40 bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow d-flex flex-col items-center justify-end"
              >
                {member.profile_path ? (
                  <img
                    src={`${import.meta.env.VITE_TMDB_IMG_BASE}${member.profile_path}`}
                    alt={`Foto de ${member.name}`}
                    className="object-cover w-full min-h-[250px]"
                  />
                ) : (
                  <FaUser
                    className="object-cover w-full min-h-[250px] text-gray-[#3333] p-4 bg-[#dddddd]"
                    aria-hidden="true"
                  />
                )}
                <div className="p-3">
                  <p className="font-medium line-clamp-2 leading-snug">{member.name}</p>
                  <p className="font-small text-slate-500">{member.character}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
};

export default MoviePage;
