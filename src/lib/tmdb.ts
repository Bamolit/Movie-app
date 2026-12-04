import { hallIds, SHOWTIMES } from "@/constants/halls";
import { cache } from "react";
export const requestMovieData = async <T>(path: string): Promise<T> => {
  try {
    const apiKey = process.env.TMDB_API_KEY;
    const response = await fetch(`https://api.themoviedb.org/3/movie/${path}?api_key=${apiKey}`, { next: { revalidate: 3600 } });
    const result = await response.json();
    return result;
  } catch (error) {
    console.log(error);
    throw error;
  }
};

const getSlot = (index: number) => ({
  hall: hallIds[index % hallIds.length],
  time: SHOWTIMES[Math.floor(index / hallIds.length)],
});

export const getNowPlayingMovies = cache(async () => {
  const movies = await requestMovieData<{ results: Movie[] }>("now_playing");
  return movies.results.map((movie, index) => ({ ...movie, ...getSlot(index) }));
});
