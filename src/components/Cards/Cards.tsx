"use client";

import { useState } from "react";
import { Hallbutton, type HallFilter } from "./Hallbutton";
import { Search } from "@/components/Cards/Search";
import { MovieCard } from "./MovieCard";

type CardsProps = {
  movies: Movie[];
};

export const Cards = ({ movies }: CardsProps) => {
  const [query, setQuery] = useState("");
  const [selectedHall, setSelectedHall] = useState<HallFilter>("ALL");

  const filteredMovies = movies.filter((movie) => {
    const matchesHall = selectedHall === "ALL" || movie.hall === selectedHall;
    const matchesQuery = movie.title.toLowerCase().includes(query.toLowerCase());
    return matchesHall && matchesQuery;
  });

  return (
    <div>
      <Search query={query} onQueryChange={setQuery} totalCount={filteredMovies.length} />
      <Hallbutton selectedHall={selectedHall} onSelectHall={setSelectedHall} />
      <div className="border mt-4.5 w-full"></div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 mt-8">
        {filteredMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};
