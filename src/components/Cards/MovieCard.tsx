import { getGenreNames } from "@/constants/genres";
import { Clock5, Star } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
type MovieProps = {
  movie: Movie;
};

export const MovieCard = ({ movie }: MovieProps) => {
  return (
    <Link
      href={`/movie/${movie.id}`}
      className="w-full min-w-0 overflow-hidden rounded-xl border border-[#D6D3D1] dark:border-neutral-800 flex flex-col cursor-pointer group bg-white dark:bg-neutral-950"
    >
      <div className="relative w-full aspect-[2/3] overflow-hidden bg-neutral-200 dark:bg-neutral-800">
        {movie.poster_path ? (
          <Image
            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
            alt={movie.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : null}

        <div className="absolute inset-2.5 sm:inset-3 flex flex-col justify-between items-start pointer-events-none">
          <div className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-black/75 backdrop-blur-sm text-white text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase whitespace-nowrap">
            HALL {movie.hall}
          </div>

          <div className="px-2 py-0.5 sm:px-2.5 sm:py-1 rounded-full bg-black/75 backdrop-blur-sm text-white text-[11px] sm:text-xs font-medium flex items-center gap-1 whitespace-nowrap">
            <Star className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-white text-white shrink-0" />
            <span>{movie.vote_average.toFixed(1)}</span>
          </div>
        </div>
      </div>

      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between min-w-0">
        <div className="min-w-0">
          <div className="text-sm sm:text-base font-Geist font-semibold ">{movie.title}</div>
          <div className="text-[11px] sm:text-xs text-[#737373] mt-1 ">{getGenreNames(movie.genre_ids).join(" · ")}</div>
        </div>

        <div className="text-[#737373] text-[11px] sm:text-xs mt-2.5 sm:mt-3 flex gap-1.5 items-center min-w-0">
          <Clock5 size={12} className="shrink-0" />
          <span className="truncate">Daily: {movie.time}</span>
        </div>
      </div>
    </Link>
  );
};
