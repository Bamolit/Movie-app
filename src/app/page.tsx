import { Poster } from "@/components/Poster/Poster";
import { getNowPlayingMovies, requestMovieData } from "@/lib/tmdb";
import { Cards } from "@/components/Cards/Cards";

const Home = async () => {
  const movies = await getNowPlayingMovies();

  return (
    <div className="h-screen w-full m-auto  flex flex-col items-center">
      <Poster movies={movies[0]} />
      <div className="w-full max-w-320 mt-6 ">
        <Cards movies={movies} />`
      </div>
    </div>
  );
};
export default Home;
