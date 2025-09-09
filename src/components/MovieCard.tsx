import { Link } from 'react-router';
import { yearFromDate } from '../utils/yearFromDate';
import { FaRegStar, FaStar } from 'react-icons/fa';

type MovieCardProps = {
  movie: {
    id: number;
    title: string;
    release_date: string;
    poster_path?: string;
  };
  isFavorite: boolean;
  onToggleFavorite: () => void;
};

export const MovieCard = ({ movie, isFavorite, onToggleFavorite }: MovieCardProps) => {
  const poster = movie.poster_path
    ? `${import.meta.env.VITE_TMDB_IMG_BASE}${movie.poster_path}`
    : null;
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <div className="relative">
        {poster ? (
          <img src={poster} alt={movie.title} className="w-full aspect-[2/3] object-cover" />
        ) : (
          <div className="w-full aspect-[2/3] bg-slate-100 flex items-center justify-center text-slate-400 text-sm">
            Sem pôster
          </div>
        )}
        <button
          onClick={onToggleFavorite}
          className={`absolute top-2 right-2 rounded-full p-2 text-xl shadow-sm border bg-white border-slate-200 hover:text-amber-300 cursor-pointer transition-colors `}
          title={isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
        >
          {isFavorite ? (
            <FaStar className="text-amber-300 cursor-pointer hover:text-amber-500" />
          ) : (
            <FaRegStar />
          )}
        </button>
      </div>
      <div className="p-3">
        <div className="text-sm text-slate-500">{yearFromDate(movie.release_date)}</div>
        <div className="font-medium line-clamp-2 leading-snug min-h-[2.75rem]">{movie.title}</div>
        <div className="flex justify-between gap-2">
          <Link to={`/movie/${movie.id}`} className="btn w-fit text-sm">
            Detalhes
          </Link>
          <button onClick={onToggleFavorite} className="btn btn--secondary w-fit text-sm">
            {isFavorite ? 'Remover' : 'Favoritar'}
          </button>
        </div>
      </div>
    </div>
  );
};
