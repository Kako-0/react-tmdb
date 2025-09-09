import axios from 'axios';

export type SearchMoviesResponse = {
  page: number;
  results: {
    adult: boolean;
    backdrop_path?: string | undefined;
    genre_ids: number[];
    id: number;
    original_language: string;
    original_title: string;
    overview: string;
    popularity: number;
    poster_path?: string | undefined;
    release_date: string;
    title: string;
    video: boolean;
    vote_average: number;
    vote_count: number;
  }[];
  total_pages: number;
  total_results: number;
};

export type MovieDetailsResponse = {
  id: number;
  title: string;
  overview: string;
  poster_path: string;
  backdrop_path: string;
  release_date: string;
  runtime: number;
  budget: number;
  revenue: number;
  vote_average: number;
  vote_count: number;
  homepage: string;
  tagline: string;
  genres: { id: number; name: string }[];
  production_companies: {
    id: number;
    name: string;
    logo_path: string | null;
    origin_country: string;
  }[];
  production_countries: { iso_3166_1: string; name: string }[];
  spoken_languages: { english_name: string; iso_639_1: string; name: string }[];
  belongs_to_collection?: {
    id: number;
    name: string;
    poster_path: string | null;
    backdrop_path: string | null;
  };
};

export type MovieMainCastResponse = {
  cast: CastMember[];
  crew: CrewMember[];
};

export type CastMember = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  cast_id: number;
  character: string;
  credit_id: string;
  order: number;
};

export type CrewMember = {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  credit_id: string;
  department: string;
  job: string;
};

const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  timeout: 10000,
});

export async function searchMovies(query: string, page = 1): Promise<SearchMoviesResponse> {
  try {
    const response = await tmdb.get('/search/movie', {
      params: {
        query,
        page,
        language: 'pt-BR',
      },
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar filmes:', error);
    throw error;
  }
}

export async function getMovieDetails(id: number): Promise<MovieDetailsResponse> {
  try {
    const response = await tmdb.get<MovieDetailsResponse>(`/movie/${id}`, {
      params: {
        language: 'pt-BR',
      },
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
      },
    });
    return response.data;
  } catch (error) {
    console.error('Erro ao buscar detalhes do filme:', error);
    throw error;
  }
}

export async function getMovieMainCast(movieId: number): Promise<MovieMainCastResponse> {
  try {
    const response = await tmdb.get(`/movie/${movieId}/credits`, {
      params: {
        language: 'pt-BR',
      },
      headers: {
        Accept: 'application/json',
        Authorization: `Bearer ${import.meta.env.VITE_API_KEY}`,
      },
    });
    const { cast, crew }: { cast: CastMember[]; crew: CrewMember[] } = response.data;

    const mainCrewJobs = [
      'Director',
      'Screenplay',
      'Producer',
      'Editor',
      'Original Music Composer',
    ];
    const mainCrew = crew.filter((member) => mainCrewJobs.includes(member.job));

    return { cast: cast.slice(0, 6), crew: mainCrew };
  } catch (error) {
    console.error('Erro ao buscar elenco do filme:', error);
    throw error;
  }
}
