import { hallIds, SHOWTIMES } from "@/constants/halls";
import { cache } from "react";
export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });
    const result = await response.json();
    return result;
  } catch (error) {
    throw error;
  }
};
const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length) % SHOWTIMES.length],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");
  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});
interface CastMember {
  name: string;
}

interface VideoItem {
  key: string;
  site: string;
  type: string;
  official?: boolean;
}

interface MovieDetailApiResponse {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date?: string;
  runtime?: number;
  credits?: {
    cast?: CastMember[];
  };
  videos?: {
    results?: VideoItem[];
  };
}

export const requestMovieDetail = async (path: string) => {
  const apiKey = process.env.TMDB_API_KEY;
  if (!apiKey) {
    throw new Error("TMDB_API_KEY is not configured");
  }

  const separator = path.includes("?") ? "&" : "?";
  const url = `https://api.themoviedb.org/3/movie/${path}${separator}api_key=${apiKey}&append_to_response=videos,credits`;

  const response = await fetch(url, { next: { revalidate: 3600 } });
  if (!response.ok) {
    throw new Error(`Failed to fetch movie detail: ${response.status}`);
  }

  const result = (await response.json()) as MovieDetailApiResponse;

  const casts = (result.credits?.cast ?? [])
    .slice(0, 3)
    .map((cast) => cast.name)
    .join(" · ");

  const trailer = result.videos?.results?.find((video) => video.site === "YouTube" && video.type === "Trailer") ?? null;

  return {
    id: result.id,
    title: result.title,
    overview: result.overview,
    posterPath: result.poster_path,
    backdropPath: result.backdrop_path,
    releaseDate: result.release_date,
    runtime: result.runtime,
    casts,
    trailerKey: trailer?.key ?? null,
  };
};
