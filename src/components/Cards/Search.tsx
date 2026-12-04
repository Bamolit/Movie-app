"use client";

import { Search as SearchIcon } from "lucide-react";

type SearchProps = {
  query?: string;
  onQueryChange?: (value: string) => void;
  totalCount?: number;
};

export const Search = ({ query = "", onQueryChange, totalCount = 20 }: SearchProps) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
      <div className="flex items-baseline gap-2">
        <div className="text-3xl font-Geist">Now showing</div>
        <span className="text-sm text-[#737373]">{totalCount} movies</span>
      </div>

      <div className="relative w-full sm:w-72">
        <SearchIcon className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange?.(e.target.value)}
          placeholder="Find your next movie…"
          className="w-full h-11 rounded-full bg-white/5 border border-[#525252] pl-10 pr-3 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
        />
      </div>
    </div>
  );
};
