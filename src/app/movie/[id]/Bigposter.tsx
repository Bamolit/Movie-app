import { getGenreNames } from "@/constants/genres";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { ArrowLeft, Calendar, Clock5, Star } from "lucide-react";
import Link from "next/link";

type BigposterProps = {
  movie: {
    title: string;
    hall?: string | number | null;
    vote_average?: number | string | null;
    time?: string | number | null;
    genre_ids?: number[] | null;
    overview?: string | null;
    backdrop_path?: string | null;
    poster_path?: string | null;
  };
  casts?: string | null;
  trailerKey?: string | null;
};

export const Bigposter = ({ movie, casts, trailerKey }: BigposterProps) => {
  const backdropUrl = movie.backdrop_path ? `https://image.tmdb.org/t/p/original${movie.backdrop_path}` : undefined;
  const posterUrl = movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : undefined;

  return (
    <div className="w-full min-h-120 md:h-115 mx-auto bg-cover bg-center" style={{ backgroundImage: backdropUrl ? `url(${backdropUrl})` : undefined }}>
      <div className="py-5 px-4 sm:px-8 md:px-28">
        <Link href="/" className="text-[#9F9FA9] hover:text-white text-sm flex gap-1 items-center transition-colors w-fit">
          <ArrowLeft size={14} /> Back to movies
        </Link>

        <div className="flex flex-col md:flex-row gap-4 md:gap-8">
          <div className="w-36 h-54 md:w-44 md:h-66 bg-cover bg-center mt-6 md:mt-25 rounded-xl shrink-0" style={{ backgroundImage: posterUrl ? `url(${posterUrl})` : undefined }} />

          <div className="flex flex-col mt-2 md:mt-13 max-w-2xl">
            <div className="bg-black border border-white rounded-sm text-[10px] py-1 px-1 text-white w-fit">HALL {movie.hall}</div>
            <div className="text-white text-3xl sm:text-5xl md:text-4xl font-bold mt-2">{movie.title}</div>
            <div className="flex mt-2 text-white text-sm md:text-base font-semibold">
              <div className="flex flex-wrap gap-4">
                <span className="flex gap-1 text-sm items-center font-semibold">
                  <Star size={14} className="fill-white shrink-0" /> {movie.vote_average}
                </span>
                <span className="flex gap-1 text-sm items-center font-semibold">
                  <Clock5 size={14} />
                  {movie.time}
                </span>
                <span className="flex gap-1 text-sm">{movie.genre_ids ? getGenreNames(movie.genre_ids).join(" · ") : null}</span>
              </div>
            </div>
            <div className="text-white text-sm sm:text-base md:text-lg mt-3 font-semibold">{movie.overview}</div>

            <div className="text-white text-xs uppercase tracking-wider mt-3 flex items-center font-semibold">
              Starring : <span className="text-white/70 font-semibold ml-1">{casts}</span>
            </div>

            {trailerKey ? (
              <Popover>
                <PopoverTrigger
                  render={
                    <button type="button" className="mt-2 flex items-center justify-center gap-1 rounded-md border border-[#525252] w-32 h-8 text-xs text-white cursor-pointer bg-black">
                      <Calendar className="h-4" /> Watch trailer
                    </button>
                  }
                />
                <PopoverContent className="flex justify-center item-center">
                  <div className="w-200 max-w-[90vw]">
                    <iframe
                      className="aspect-video w-full rounded-lg"
                      src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(trailerKey)}?autoplay=1&mute=1`}
                      title={`${movie.title} trailer`}
                      allow="autoplay; encrypted-media; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                </PopoverContent>
              </Popover>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};
