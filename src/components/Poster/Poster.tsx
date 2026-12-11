import { Minus, Star, ArrowRight, Armchair, CalendarDays } from "lucide-react";
import { Button } from "../ui/button";
import { getGenreNames } from "@/constants/genres";
import Link from "next/link";

type PosterProps = {
  movies: Movie;
};

export const Poster = ({ movies }: PosterProps) => {
  return (
    <div
      style={{
        backgroundImage: `linear-gradient(to right, rgb(10 10 10), rgb(23 23 23 / 0.7), transparent), url(https://image.tmdb.org/t/p/original${movies.backdrop_path})`,
      }}
      className="w-full max-w-320 min-h-[460px] lg:min-h-[540px] rounded-xl overflow-hidden mt-6 bg-cover bg-center pt-6 pb-14 sm:pb-16 lg:pb-24 px-6 md:px-12 lg:px-16 flex flex-col justify-between text-white font-sans"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-2 mt-2 lg:mt-6">
          <Minus className="text-red-500 shrink-0" />
          <span className="text-xs sm:text-sm tracking-wide">FEATURED SCREENING</span>
        </div>

        <div className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mt-3 lg:mt-4 w-full max-w-full lg:w-120 break-words">{movies.title}</div>

        <div className="flex items-center gap-2 mt-3">
          <Star className="w-4 h-4 sm:w-5 sm:h-5 fill-white shrink-0" />
          <div className="text-sm sm:text-base font-medium">{movies.vote_average.toFixed(1)}</div>
          <div className="text-xs sm:text-sm text-neutral-300">{getGenreNames(movies.genre_ids).join(" · ")}</div>
        </div>

        <div className="text-xs sm:text-sm text-neutral-200 mt-3 lg:mt-4 w-full max-w-full md:max-w-xl lg:w-120 line-clamp-3 sm:line-clamp-4">{movies.overview}</div>
      </div>

      <div className="flex flex-row items-center gap-2 sm:gap-3 mt-6 lg:mt-8">
        <Link
          href={`/movie/${movies.id}`}
          className="h-11 sm:h-12 bg-red-900 px-3 sm:px-6 text-xs sm:text-sm cursor-pointer hover:bg-red-950 flex text-white items-center justify-center gap-1.5 sm:gap-2 rounded-xl"
        >
          <Armchair className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">Get tickets</span>
          <ArrowRight className="w-4 h-4 shrink-0" />
        </Link>

        <Button className="text-white h-11 sm:h-12 border border-white/20 bg-white/5 px-3 sm:px-4 text-xs sm:text-sm hover:bg-white/10 hover:text-white flex items-center justify-center gap-1.5 sm:gap-2">
          <CalendarDays className="w-4 h-4 shrink-0" />
          <span className="whitespace-nowrap">Browse lineup</span>
        </Button>
      </div>
    </div>
  );
};
