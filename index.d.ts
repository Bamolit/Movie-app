type Hall = {
  rows: number;
  columns: number;
  removed: string[];
  vipRows: string[];
  aislesAfter: number[];
};
type Movie = {
  [x: string]: any;
  time: ReactNode;
  index: Key | null | undefined;
  genre: any;
  hall: string;
  backdrop_path: string;
  id: number;
  original_title: string;
  overview: string;
  poster_path: string;
  genre_ids: number[];
  release_date: string;
  title: string;
  vote_average: number;
};
type ScreenMovies = {
  hall: string;
  time: string;
};
