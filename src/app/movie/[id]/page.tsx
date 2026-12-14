import { getNowPlayingMovies, requestMovieDetail } from "@/lib/tmdb";
import { Bigposter } from "./Bigposter";
import { Secondsection } from "./Secondsection";
import { notFound } from "next/navigation";

export const instant = false;

const page = async ({ params }: { params: Promise<{ id: string }> }) => {
  const { id } = await params;
  const movies = await getNowPlayingMovies();
  const movie = movies.find((item) => String(item.id) === id);

  if (!movie) {
    notFound();
  }

  const { casts, trailerKey } = await requestMovieDetail(id);

  return (
    <div className="mb-10 w-full overflow-x-clip">
      <Bigposter movie={movie} casts={casts} trailerKey={trailerKey} />

      <div className="px-4 sm:px-8 md:px-28 mt-6">
        <Secondsection hall={String(movie.hall ?? "")} movieTitle={movie.title} movieId={movie.id} posterPath={movie.poster_path} />
      </div>
    </div>
  );
};

export default page;
